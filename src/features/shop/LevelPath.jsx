import { useLayoutEffect, useRef } from 'react';
import Avatar, { MyAvatar } from '../../components/Avatar';
import Gem from '../../components/Gem';
import Icon from '../../components/Icon';
import { Banner } from './art';
import { REWARDS } from './catalog';
import { Medal } from '../medals/Medal';
import { calm } from '../medals/toss';
import { Glide, INTRO } from './glide';
import { useAuth } from '../../contexts/AuthContext';
import { useWallet } from '../../contexts/WalletContext';
import { levelInfo } from '../../lib/level';
import { playSound } from '../../utils/audio';

export function Prize({ reward, size = 64, off = false }) {
  const { profile } = useAuth();
  const { item } = reward;
  if (!item) return <Gem size={size * 0.62} />;
  if (item.kind === 'badge') return <Medal id={item.id} size={size} off={off} />;
  if (item.kind === 'frame') return <Avatar avatarKey={profile?.avatar_key} avatarBg={profile?.avatar_bg} frame={item.id} size={size} />;
  return <span className="banner-view is-mini"><Banner id={item.id} /></span>;
}
const KIND = { badge: 'Medalla', frame: 'Marco', banner: 'Banner' };
export const prizeName = ({ item, gems }) => (item ? `${KIND[item.kind]} ${item.name}${gems ? ` y ${gems} gemas` : ''}` : `${gems} gemas`);

const STEPS = [{ level: 1 }, ...REWARDS];
// Cuánto sube cada escalón: los premios grandes suben más, y no todos igual, para que parezca una escalera de verdad
const RISES = STEPS.map((r, i) => (i ? (r.item ? 50 : 42) + ((i * 7) % 3) * 4 : 0));
const TONES = ['#58cc02', '#1cb0f6', '#a560f0', '#ff9600', '#ff5fa2', '#00b8a9', '#f2b600'];

// Camino de niveles: un podio que sube. Al deslizar, el escalón del centro crece y toma color (el movimiento está en glide.js).
// Cada nivel trae una recompensa.
export default function LevelPath({ sound }) {
  const wallet = useWallet();
  const info = levelInfo(wallet.totalXp);
  const track = useRef(null);
  const drag = useRef(null);
  const ready = REWARDS.filter((r) => r.level <= info.level && !wallet.levels.includes(r.level));
  const here = Math.min(info.level, STEPS.length);
  const focus = (ready[0]?.level || here) - 1;

  const glide = useRef(null);
  // Al aparecer en pantalla, sube unos escalones hasta el tuyo.
  useLayoutEffect(() => {
    const box = track.current;
    const g = new Glide(box, RISES, calm() ? focus : Math.max(0, focus - 4), calm());
    glide.current = g;
    if (import.meta.env.DEV) box.glide = g; // para las pruebas
    let timer = 0;
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); timer = setTimeout(() => { if (!g.held && !g.used) g.to(focus, INTRO); }, 420); } }, { threshold: 0.4 });
    seen.observe(box);
    // La rueda de lado (o el trackpad) mueve el podio; la vertical sigue moviendo la página
    const wheel = (e) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); g.used = true; g.wheel(e.deltaX); };
    box.addEventListener('wheel', wheel, { passive: false });
    return () => { box.removeEventListener('wheel', wheel); seen.disconnect(); clearTimeout(timer); g.dispose(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Dedo o mouse: hacia los lados mueve el podio; hacia arriba y abajo, la página (touch-action en el CSS).
  function down(e) {
    if (e.button || drag.current) return;
    const g = glide.current;
    g.used = true;
    drag.current = { id: e.pointerId, x: e.clientX, moved: false };
    // Tocarlo mientras se mueve lo detiene ahí mismo
    if (g.frame && !g.held && Math.abs(g.pos - g.goal) > 0.08) { g.grab(e.clientX); drag.current.caught = true; }
  }
  function move(e) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x) < 5) return;
      d.moved = true;
      track.current.setPointerCapture(e.pointerId);
      glide.current.grab(e.clientX); // desde aquí, para no dar un tironcito al empezar
      return;
    }
    glide.current.drag(e.clientX);
  }
  function up(e) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (d.moved || d.caught) { glide.current.release(); if (d.moved) dragged.current = performance.now(); return; }
    // Un toque en un escalón de al lado lo trae al centro
    const li = e.type === 'pointerup' && !e.target.closest('button') && e.target.closest('li');
    if (li) go([...track.current.children].indexOf(li));
  }
  const dragged = useRef(0);
  const go = (i) => { glide.current.used = true; if (i !== glide.current.goal) { playSound('tap', sound); glide.current.to(i); } };
  const nudge = (n) => go(Math.min(STEPS.length - 1, Math.max(0, Math.round(glide.current.goal) + n)));
  function key(e) {
    const to = { ArrowLeft: -1, ArrowRight: 1, PageUp: -5, PageDown: 5, Home: -999, End: 999 }[e.key];
    if (!to || e.target !== track.current) return;
    e.preventDefault();
    nudge(to);
  }

  return <section className="card level-path">
    <div className="level-path-head">
      <span className="level-shield"><b>{info.level}</b></span>
      <div>
        <h3>Nivel {info.level}</h3>
        <div className={`progress ${info.pct ? '' : 'is-empty'}`}><i style={{ width: `${info.pct}%` }} /></div>
        <small>Faltan {info.missing.toLocaleString('es')} XP para el nivel {info.level + 1}</small>
      </div>
      {ready.length > 1 && <button type="button" className="btn btn-gold btn-sm" onClick={() => { playSound('complete', sound); wallet.claimLevels(ready); }}>Reclamar {ready.length}</button>}
    </div>
    <div className="podium">
      <i className="podium-clouds" /><i className="podium-hills" />
      <button type="button" className="medals-tool podium-arrow" onClick={() => nudge(-1)} aria-label="Nivel anterior"><Icon name="chevronLeft" size={24} /></button>
      <ol className="podium-track" ref={track} tabIndex={0} aria-label="Recompensas por nivel" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}
        onClickCapture={(e) => { if (performance.now() - dragged.current < 60) { e.preventDefault(); e.stopPropagation(); } }}
        onFocus={(e) => { const li = e.target.closest('li'); if (li && e.target.matches(':focus-visible')) go([...track.current.children].indexOf(li)); }}>
        {STEPS.map((r, i) => {
          const taken = r.level === 1 || wallet.levels.includes(r.level);
          const open = r.level <= info.level;
          const me = r.level === here;
          return <li key={r.level} className={taken ? 'is-taken' : open ? 'is-open' : 'is-locked'} style={{ '--tone': r.item?.tone || TONES[i % TONES.length] }} aria-current={me ? 'step' : undefined}>
            <div className="podium-step">
              <div className="podium-top">{me && taken ? <MyAvatar size={wallet.equip.frame ? 86 : 94} bare /> : r.level === 1 ? <Icon name="star" size={50} /> : <Prize reward={r} size={88} off={!open} />}</div>
              <div className="podium-bar">
                <i className="podium-glow" />
                {me && <em>Tú</em>}
                <strong>{r.level}<span className="podium-num" aria-hidden="true">{r.level}</span></strong>
                <b>{r.level === 1 ? 'Inicio' : r.item ? r.item.name : `${r.gems} gemas`}</b>
                {taken ? <span><Icon name="check" size={16} /> {r.level === 1 ? 'Listo' : r.item?.kind === 'badge' ? 'Tuya' : r.item ? 'Tuyo' : 'Tuyas'}</span>
                  : open ? <button type="button" className="btn btn-sm btn-gold" onClick={() => { playSound('complete', sound); wallet.claimLevels([r]); }}>Reclamar</button>
                    : <span><Icon name="lock" size={15} /> {r.item ? KIND[r.item.kind] : 'Gemas'}</span>}
              </div>
            </div>
          </li>;
        })}
      </ol>
      <i className="podium-mist" />
      <button type="button" className="medals-tool podium-arrow is-next" onClick={() => nudge(1)} aria-label="Nivel siguiente"><Icon name="chevronRight" size={24} /></button>
    </div>
  </section>;
}
