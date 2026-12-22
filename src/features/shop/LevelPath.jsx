import { useEffect, useLayoutEffect, useRef } from 'react';
import Avatar, { MyAvatar } from '../../components/Avatar';
import Gem from '../../components/Gem';
import Icon from '../../components/Icon';
import { Banner } from './art';
import { REWARDS } from './catalog';
import { Medal } from '../medals/Medal';
import { calm } from '../medals/toss';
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
const TONES = ['#58cc02', '#1cb0f6', '#a560f0', '#ff9600', '#ff5fa2', '#00b8a9', '#f2b600'];

// Camino de niveles: un podio que sube. Al deslizar, el escalón del centro crece y toma color
// (la posición va en --pos y el resto lo calcula el CSS). Cada nivel trae una recompensa.
export default function LevelPath({ sound }) {
  const wallet = useWallet();
  const info = levelInfo(wallet.totalXp);
  const track = useRef(null);
  const drag = useRef(null);
  const ready = REWARDS.filter((r) => r.level <= info.level && !wallet.levels.includes(r.level));
  const here = Math.min(info.level, STEPS.length);
  const focus = (ready[0]?.level || here) - 1;

  const stepWidth = () => track.current.children[1].offsetLeft - track.current.children[0].offsetLeft;
  const sync = () => { const box = track.current; if (box) box.style.setProperty('--pos', (box.scrollLeft / stepWidth()).toFixed(3)); };
  const slide = (to, smooth = true) => track.current?.scrollTo({ left: to * stepWidth(), behavior: smooth && !calm() ? 'smooth' : 'instant' });

  // Al aparecer en pantalla, sube unos escalones hasta el tuyo.
  useLayoutEffect(() => { slide(calm() ? focus : Math.max(0, focus - 4), false); sync(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);
  useEffect(() => {
    if (calm()) return undefined;
    let timer = 0;
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); timer = setTimeout(() => slide(focus), 420); } }, { threshold: 0.4 });
    seen.observe(track.current);
    return () => { seen.disconnect(); clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Con el mouse también se arrastra (en el celular ya lo hace el propio navegador).
  function down(e) { if (e.pointerType === 'mouse' && !e.button) drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }; }
  function move(e) {
    const d = drag.current; if (!d) return;
    if (!d.moved && Math.abs(e.clientX - d.x) > 5) { d.moved = true; track.current.setPointerCapture(e.pointerId); track.current.classList.add('is-dragging'); }
    if (d.moved) track.current.scrollLeft = d.left - (e.clientX - d.x);
  }
  function up() {
    const d = drag.current; drag.current = null;
    if (!d?.moved) return;
    const goal = Math.round(track.current.scrollLeft / stepWidth());
    slide(goal);
    setTimeout(() => track.current?.classList.remove('is-dragging'), 420);
  }
  const nudge = (n) => { playSound('tap', sound); slide(Math.round(track.current.scrollLeft / stepWidth()) + n); };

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
      <button type="button" className="medals-tool podium-arrow" onClick={() => nudge(-1)} aria-label="Nivel anterior"><Icon name="chevronLeft" size={24} /></button>
      <ol className="podium-track" ref={track} tabIndex={0} aria-label="Recompensas por nivel" onScroll={sync} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {STEPS.map((r, i) => {
          const taken = r.level === 1 || wallet.levels.includes(r.level);
          const open = r.level <= info.level;
          const me = r.level === here;
          return <li key={r.level} className={taken ? 'is-taken' : open ? 'is-open' : 'is-locked'} style={{ '--i': i, '--tone': r.item?.tone || TONES[i % TONES.length] }} aria-current={me ? 'step' : undefined}>
            <div className="podium-step">
              <div className="podium-top">{me && taken ? <MyAvatar size={wallet.equip.frame ? 84 : 92} bare /> : r.level === 1 ? <Icon name="star" size={46} /> : <Prize reward={r} size={82} off={!open} />}</div>
              <div className="podium-bar">
                {me && <em>Tú</em>}
                <strong>{r.level}</strong>
                <b>{r.level === 1 ? 'Inicio' : r.item ? r.item.name : `${r.gems} gemas`}</b>
                {taken ? <span><Icon name="check" size={16} /> {r.level === 1 ? 'Listo' : r.item?.kind === 'badge' ? 'Tuya' : r.item ? 'Tuyo' : 'Tuyas'}</span>
                  : open ? <button type="button" className="btn btn-sm btn-gold" onClick={() => { playSound('complete', sound); wallet.claimLevels([r]); }}>Reclamar</button>
                    : <span><Icon name="lock" size={15} /> {r.item ? KIND[r.item.kind] : 'Gemas'}</span>}
              </div>
            </div>
          </li>;
        })}
      </ol>
      <button type="button" className="medals-tool podium-arrow is-next" onClick={() => nudge(1)} aria-label="Nivel siguiente"><Icon name="chevronRight" size={24} /></button>
    </div>
  </section>;
}
