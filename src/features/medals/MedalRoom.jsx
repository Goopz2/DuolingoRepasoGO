import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../../components/Icon';
import { MyAvatar } from '../../components/Avatar';
import { useWallet } from '../../contexts/WalletContext';
import { useBackClose } from '../../hooks/useBackClose';
import { levelInfo } from '../../lib/level';
import { playSound } from '../../utils/audio';
import { BADGES, rewardAt } from '../shop/catalog';
import { Medal } from './Medal';
import { calm, tossMedal } from './toss';
import { medalState } from './state';

const N = BADGES.length;
const LAYOUTS = ['ring', 'free', 'arc'];
const NEXT_NAME = { ring: 'Ver todas regadas', free: 'Ver en arco', arc: 'Ver en rueda' };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const mod = (x) => ((x % N) + N) % N;
// Distancia corta entre una medalla y la que está al centro, dando la vuelta.
const near = (i, pos) => { const d = mod(i - pos); return d > N / 2 ? d - N : d; };
const ease = (t) => { const u = clamp(t, 0, 1) - 1; return 1 + 2.1 * u * u * u + 1.1 * u * u; }; // llega, se pasa un poquito y vuelve

// Vista regada: racimo apretado, medido en medallas. En pantallas altas, tres columnas encajadas; en anchas, tres filas.
const TALL = { spots: [[-0.91, -1.8], [0.91, -1.74], [0, -1.06], [-0.92, -0.38], [0.92, -0.3], [0, 0.36], [-0.9, 1.05], [0.9, 1.12], [0, 1.78]], w: 2.94, h: 4.7, fill: 0.79 };
const WIDE = { spots: [[-1.24, -0.93], [-0.22, -0.98], [0.8, -0.92], [-0.8, 0.02], [0.22, -0.03], [1.24, 0.03], [-1.24, 0.94], [-0.22, 0.98], [0.8, 0.95]], w: 3.6, h: 3, fill: 0.88 };
// Con el dedo encima: la más cercana se infla, las demás se encogen y se hacen a un lado sin montarse.
function spread(s) {
  const { w, h, size, touch } = s;
  const map = w / h > 0.82 ? WIDE : TALL;
  const one = Math.min(w / map.w, h / map.h); // lo que mide una medalla en reposo
  const rest = one / (size * map.fill);
  const all = map.spots.slice(0, N).map(([fx, fy]) => ({ x: fx * one, y: fy * one, scale: rest, k: 0 }));
  if (!touch) return all;
  all.forEach((m) => {
    m.k = Math.exp(-((Math.hypot(m.x - touch.x, m.y - touch.y) / (one * 0.72)) ** 2));
    m.scale = rest * (0.61 + 0.92 * m.k);
    m.r = m.scale * size * 0.47;
    m.weight = 0.12 + m.k * 3;
    m.x += (touch.x - m.x) * 0.16 * m.k; m.y += (touch.y - m.y) * 0.16 * m.k;
  });
  for (let round = 0; round < 8; round += 1) {
    for (let i = 0; i < N; i += 1) for (let j = i + 1; j < N; j += 1) {
      const p = all[i]; const q = all[j];
      const dx = q.x - p.x; const dy = q.y - p.y; const dist = Math.hypot(dx, dy) || 1;
      const over = p.r + q.r + 2 - dist;
      if (over > 0) {
        const mine = q.weight / (p.weight + q.weight);
        p.x -= (dx / dist) * over * mine; p.y -= (dy / dist) * over * mine;
        q.x += (dx / dist) * over * (1 - mine); q.y += (dy / dist) * over * (1 - mine);
      }
    }
    all.forEach((m) => { m.x = clamp(m.x, m.r - w / 2, w / 2 - m.r); m.y = clamp(m.y, m.r - h / 2, h / 2 - m.r); });
  }
  return all;
}

// Dónde va cada medalla según la vista.
function place(layout, i, s) {
  const { w, h, pos } = s;
  if (layout === 'free') {
    const { x, y, scale } = s.spots[i];
    return { x, y, scale, turn: 0, tilt: 0, alpha: 1, z: Math.round(scale * 100) };
  }
  const d = near(i, pos);
  const far = Math.abs(d);
  if (layout === 'arc') {
    const scale = far < 1 ? 1 - 0.5 * far : 0.5 - 0.08 * (far - 1);
    return { x: Math.sign(d) * (far < 1 ? 0.36 * far : 0.36 + 0.13 * (far - 1)) * w, y: -0.09 * h + (0.19 * far ** 1.25) * h, scale: Math.max(0.3, scale), turn: 0, tilt: d * 7, alpha: far <= 1.2 ? 1 : clamp(1 - (far - 1.2) * 0.9, 0, 1), z: 50 - Math.round(far * 10) };
  }
  const a = (d / N) * Math.PI * 2;
  const depth = (Math.cos(a) + 1) / 2;
  return { x: Math.sin(a) * 0.4 * w, y: -0.02 * h - (1 - depth) * 0.08 * h, scale: 0.42 + 0.58 * depth ** 1.4, turn: clamp(Math.sin(a) * 62, -62, 62), tilt: 0, alpha: clamp(depth * 1.9 - 0.32, 0.12, 1), z: Math.round(depth * 100) };
}

export default function MedalRoom({ start = 0, sound, onClose, onStudy, target }) {
  const wallet = useWallet();
  const info = levelInfo(wallet.totalXp);
  const [layout, setLayout] = useState('ring');
  const [index, setIndex] = useState(start);
  const [leaving, setLeaving] = useState(false);
  const stage = useRef(null); const items = useRef([]); const text = useRef(null); const sheet = useRef(null);
  const sim = useRef({ w: 360, h: 420, pos: start, goal: start, speed: 0, touch: null, drag: null, from: null, since: 0, now: [], size: 240, spots: [], jelly: [], fx: 0, fy: 0, movedAt: 0 });
  const live = useRef({ layout, index }); live.current = { layout, index };

  const leave = useCallback(() => { setLeaving(true); setTimeout(onClose, calm() ? 0 : 230); }, [onClose]);
  useBackClose(true, () => { leave(); });

  // Un solo bucle mueve todo: las posiciones no pasan por React.
  useLayoutEffect(() => {
    const s = sim.current; let frame = 0; let last = performance.now();
    const size = () => { s.w = Math.min(stage.current.clientWidth, 640); s.h = stage.current.clientHeight; s.size = items.current[0].offsetWidth; };
    size();
    const watch = new ResizeObserver(size); watch.observe(stage.current);
    s.since = last; s.from = BADGES.map(() => ({ x: 0, y: s.h * 0.5, scale: 0.25, turn: 0, tilt: 0, alpha: 0 }));
    const step = (now) => {
      const dt = Math.min(0.034, (now - last) / 1000); last = now;
      if (!s.drag) { // resorte hacia la medalla elegida
        if (calm()) { s.pos = s.goal; s.speed = 0; } else {
          s.speed += ((s.goal - s.pos) * 130 - s.speed * 19) * dt;
          s.pos += s.speed * dt;
        }
      }
      const { layout: kind, index: shown } = live.current;
      const mid = mod(Math.round(s.pos));
      if (kind !== 'free' && mid !== shown) setIndex(mid);
      const free = kind === 'free';
      if (free) s.spots = spread(s);
      // Velocidad del dedo, suavizada: con ella se estira la gelatina.
      const t0 = s.touch; const p0 = s.lastTouch;
      s.fx += ((t0 && p0 ? (t0.x - p0.x) / Math.max(dt, 0.004) : 0) - s.fx) * Math.min(1, dt * 12);
      s.fy += ((t0 && p0 ? (t0.y - p0.y) / Math.max(dt, 0.004) : 0) - s.fy) * Math.min(1, dt * 12);
      if (t0 && (!p0 || Math.hypot(t0.x - p0.x, t0.y - p0.y) > 0.5)) s.movedAt = now;
      s.lastTouch = t0;
      BADGES.forEach((b, i) => {
        const el = items.current[i]; if (!el) return;
        const to = place(kind, i, s);
        const order = kind === 'free' ? i : Math.abs(near(i, s.pos));
        const t = calm() ? 1 : (now - s.since - order * 38) / 560;
        const e = ease(t); const from = s.from[i];
        const c = t >= 1 ? to : { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, scale: from.scale + (to.scale - from.scale) * e, turn: from.turn + (to.turn - from.turn) * e, tilt: from.tilt + (to.tilt - from.tilt) * e, alpha: from.alpha + (to.alpha - from.alpha) * clamp(t * 1.6, 0, 1), z: to.z };
        const was = s.now[i];
        // En la vista regada cada una cuelga de su propio resorte: se pasa un poquito, vuelve y se estira al correr.
        let soft = '';
        if (free && was && t >= 1 && !calm()) {
          const j = s.jelly[i] || (s.jelly[i] = { x: 0, y: 0, scale: 0, rx: 0, ry: 0 });
          for (const k of ['x', 'y', 'scale']) { j[k] += ((c[k] - was[k]) * 210 - j[k] * 17) * dt; c[k] = was[k] + j[k] * dt; }
          const { k } = s.spots[i]; const half = s.size * 0.3;
          const lerp = Math.min(1, dt * 14);
          j.rx += ((t0 ? clamp((c.y - t0.y) / half, -1, 1) * 24 * k : 0) - j.rx) * lerp;
          j.ry += ((t0 ? clamp((t0.x - c.x) / half, -1, 1) * 24 * k : 0) - j.ry) * lerp;
          const vx = j.x + s.fx * k * 0.7; const vy = j.y + s.fy * k * 0.7;
          const pull = clamp(Math.hypot(vx, vy) / 5200, 0, 0.17);
          if (pull > 0.004) { const way = Math.atan2(vy, vx).toFixed(2); soft = `rotate(${way}rad) scale(${(1 + pull).toFixed(3)}, ${(1 - pull).toFixed(3)}) rotate(${-way}rad) `; }
          soft += `rotateX(${j.rx.toFixed(1)}deg) rotateY(${j.ry.toFixed(1)}deg) rotate(${clamp(vx * 0.006, -9, 9).toFixed(1)}deg) `;
        } else s.jelly[i] = null;
        s.now[i] = c;
        if (free && t0 && s.movedAt === now && el.dataset.awake) { // las despiertas no le quitan el ojo al dedo
          const dx = t0.x - c.x; const dy = t0.y - c.y; const q = 1 / Math.max(46, Math.hypot(dx, dy));
          el.style.setProperty('--gx', (dx * q).toFixed(2)); el.style.setProperty('--gy', (dy * q).toFixed(2));
        }
        const lean = free ? 0 : clamp(s.speed * 2.2, -14, 14);
        el.style.transform = `translate(-50%, -50%) translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) perspective(700px) ${soft}rotateY(${c.turn.toFixed(1)}deg) rotate(${(c.tilt + lean * 0.6).toFixed(1)}deg) scale(${Math.max(0.05, c.scale).toFixed(3)})`;
        el.style.opacity = c.alpha.toFixed(2);
        el.style.zIndex = c.z;
      });
      // Mientras se mueven se pausan los gestos: así el giro va suave también en celulares modestos.
      const busy = Boolean(s.drag?.moved) || Math.abs(s.speed) > 0.25 || now - s.since < 800 || (free && now - s.movedAt < 260);
      if (busy !== s.busy) { s.busy = busy; stage.current.classList.toggle('is-busy', busy); }
      if (text.current && kind !== 'free') {
        const off = s.pos - Math.round(s.pos);
        text.current.style.opacity = clamp(1 - Math.abs(off) * 2.6, 0, 1).toFixed(2);
        text.current.style.transform = `translateX(${(-off * 90).toFixed(1)}px)`;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(frame); watch.disconnect(); };
  }, []);

  // Las miradas siguen al dedo o al mouse; si nadie toca nada, miran por ahí.
  useEffect(() => {
    let timer = 0;
    const awake = () => items.current.filter((el) => el && el.querySelector('.md-look')); // las dormidas no miran
    const look = (px, py) => !sim.current.busy && awake().forEach((el) => {
      const r = el.getBoundingClientRect();
      const dx = px - (r.left + r.width / 2); const dy = py - (r.top + r.height / 2);
      const k = 1 / Math.max(90, Math.hypot(dx, dy));
      el.style.setProperty('--gx', (dx * k).toFixed(1)); el.style.setProperty('--gy', (dy * k).toFixed(1));
    });
    const wander = () => {
      awake().forEach((el) => { const a = Math.random() * 6.3; el.style.setProperty('--gx', Math.cos(a).toFixed(1)); el.style.setProperty('--gy', (Math.sin(a) * 0.7).toFixed(1)); });
      timer = setTimeout(wander, 1700);
    };
    const move = (e) => { clearTimeout(timer); look(e.clientX, e.clientY); timer = setTimeout(wander, 2200); };
    timer = setTimeout(wander, 900);
    window.addEventListener('pointermove', move); window.addEventListener('pointerdown', move);
    return () => { clearTimeout(timer); window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', move); };
  }, []);

  function show(next, focus) {
    const s = sim.current;
    s.from = s.now.map((c) => ({ ...c })); s.since = performance.now(); s.touch = null; s.speed = 0;
    if (focus != null) { s.pos = focus; s.goal = focus; setIndex(focus); }
    live.current.layout = next;
    setLayout(next);
  }
  function go(n) { const s = sim.current; playSound('tap', sound); s.goal = Math.round(s.goal) + n; }

  const local = (e) => { const r = stage.current.getBoundingClientRect(); const k = r.width / stage.current.offsetWidth || 1; return { x: (e.clientX - r.left - r.width / 2) / k, y: (e.clientY - r.top - r.height / 2) / k }; };
  function down(e) {
    if (e.button) return;
    const s = sim.current;
    s.drag = { x: e.clientX, y: e.clientY, pos: s.pos, moved: false, at: performance.now(), lastX: e.clientX, v: 0 };
    if (live.current.layout === 'free') s.touch = local(e);
    stage.current.setPointerCapture?.(e.pointerId);
  }
  function move(e) {
    const s = sim.current; const free = live.current.layout === 'free';
    if (free && (e.pointerType === 'mouse' || s.drag)) s.touch = local(e);
    if (!s.drag) return;
    const dx = e.clientX - s.drag.x;
    if (Math.hypot(dx, e.clientY - s.drag.y) > 7) s.drag.moved = true;
    if (free) return;
    const now = performance.now();
    s.drag.v = 0.6 * s.drag.v + 0.4 * ((e.clientX - s.drag.lastX) / Math.max(1, now - s.drag.at));
    s.drag.lastX = e.clientX; s.drag.at = now;
    s.pos = s.drag.pos - dx / (s.w * 0.36);
  }
  function up(e) {
    const s = sim.current; const drag = s.drag;
    if (!drag) return;
    s.drag = null;
    const free = live.current.layout === 'free';
    if (e.type === 'pointercancel') { s.goal = Math.round(s.pos); s.touch = null; return; }
    if (!drag.moved) { // toque: elige esa medalla
      const at = document.elementsFromPoint(e.clientX, e.clientY).map((x) => x.closest?.('[data-medal]')).find(Boolean);
      if (at) pick(Number(at.dataset.medal));
      if (e.pointerType !== 'mouse') s.touch = null;
      return;
    }
    if (free) { if (e.pointerType !== 'mouse') s.touch = null; return; }
    s.speed = -drag.v * 1000 / (s.w * 0.36);
    s.goal = Math.round(s.pos + clamp(s.speed * 0.16, -2.4, 2.4));
    playSound('tap', sound);
  }
  function pick(i) {
    playSound('tap', sound);
    if (live.current.layout === 'free') { show('arc', i); return; }
    const s = sim.current; s.goal = Math.round(s.pos) + Math.round(near(i, Math.round(s.pos)));
  }
  function key(e) {
    if (e.key === 'Escape') { e.stopPropagation(); leave(); }
    if (layout !== 'free' && e.key === 'ArrowRight') go(1);
    if (layout !== 'free' && e.key === 'ArrowLeft') go(-1);
    if (e.key === 'Tab') { // el foco no sale de la sala
      const all = [...sheet.current.querySelectorAll('button:not([tabindex="-1"]):not(:disabled)')];
      const edge = e.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? all[all.length - 1] : all[0]).focus(); }
    }
  }

  const badge = BADGES[index];
  const state = medalState(badge, wallet, info);
  const worn = wallet.equip.badge === badge.id;
  const mine = BADGES.filter((b) => wallet.levels.includes(b.level)).length;

  function wear() {
    const from = items.current[index].getBoundingClientRect();
    const id = badge.id;
    playSound('tap', sound);
    items.current[index].style.visibility = 'hidden'; // la que vuela es una copia
    leave();
    tossMedal({ id, from, target, onLand: () => { wallet.equipItem('badge', id); playSound('correct', sound); } });
  }
  function claim() {
    playSound('complete', sound);
    wallet.claimLevels([rewardAt(badge.level)]);
    if (!calm()) items.current[index].firstChild.animate([{ transform: 'none' }, { transform: 'scale(.82) rotate(-8deg)', offset: 0.22 }, { transform: 'scale(1.2) rotate(7deg)', offset: 0.5 }, { transform: 'scale(.95)', offset: 0.75 }, { transform: 'none' }], { duration: 760, easing: 'ease-out' });
  }

  return createPortal(<div className={`medals ${leaving ? 'is-leaving' : ''}`} onKeyDown={key}>
    <button type="button" className="medals-veil" tabIndex={-1} aria-label="Cerrar medallas" onClick={leave} />
    <section ref={sheet} className={`medals-sheet is-${layout}`} role="dialog" aria-modal="true" aria-label="Tus medallas">
      <header>
        <MyAvatar size={64} />
        <div><h2>Medallas</h2><p>{mine} de {N}</p></div>
        <button type="button" className="medals-tool" onClick={() => { playSound('tap', sound); show(LAYOUTS[(LAYOUTS.indexOf(layout) + 1) % 3]); }} aria-label={NEXT_NAME[layout]}><LayoutIcon kind={layout} /></button>
        <button type="button" className="medals-tool" autoFocus onClick={leave} aria-label="Cerrar"><Icon name="chevronDown" size={24} /></button>
      </header>
      <div className="medals-stage" ref={stage} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={() => { if (!sim.current.drag) sim.current.touch = null; }}>
        {BADGES.map((b, i) => {
          const st = medalState(b, wallet, info);
          return <button type="button" key={b.id} data-medal={i} data-awake={st.won || undefined} ref={(el) => { items.current[i] = el; }} tabIndex={layout === 'free' ? 0 : -1} className="medals-item" onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } }} aria-label={`${b.name}: ${st.won ? 'ganada' : `se gana en el nivel ${b.level}`}`}>
            <Medal id={b.id} size="100%" off={!st.won} progress={st.progress} />
          </button>;
        })}
      </div>
      {layout !== 'free' && <>
        <div className="medals-text" ref={text} aria-live="polite">
          <h3>{badge.name}</h3>
          <p>{badge.text}</p>
          {state.won ? <small>La ganaste en el nivel {badge.level}</small>
            : state.ready ? <small>¡Ya llegaste al nivel {badge.level}! Es tuya.</small>
              : <><div className="progress sm" style={{ '--bar': badge.tone }}><i style={{ width: `${state.progress * 100}%` }} /></div><small>Vas en el nivel {info.level} de {badge.level}</small></>}
        </div>
        <footer>
          <button type="button" className="medals-tool" onClick={() => go(-1)} aria-label="Medalla anterior"><Icon name="chevronLeft" size={24} /></button>
          {state.won ? (worn ? <button type="button" className="btn btn-outline btn-wide" onClick={() => { playSound('tap', sound); wallet.equipItem('badge', null); }}>Quitármela</button>
            : <button type="button" className="btn btn-wide" onClick={wear}>Ponérmela</button>)
            : state.ready ? <button type="button" className="btn btn-gold btn-wide" onClick={claim}>Despertarla</button>
              : <button type="button" className="btn btn-secondary btn-wide" onClick={() => { leave(); setTimeout(onStudy, 360); }}>Ir a estudiar</button>}
          <button type="button" className="medals-tool" onClick={() => go(1)} aria-label="Medalla siguiente"><Icon name="chevronRight" size={24} /></button>
        </footer>
      </>}
      {layout === 'free' && <p className="medals-hint">Pasa el dedo o toca una para verla de cerca</p>}
    </section>
  </div>, document.body);
}

const DOTS = {
  ring: [[12, 18, 3], [6.5, 16.8, 2.3], [17.5, 16.8, 2.3], [3, 13, 1.8], [21, 13, 1.8], [4.5, 9, 1.4], [19.5, 9, 1.4], [9.5, 6.5, 1.1], [14.5, 6.5, 1.1]],
  free: [[4.5, 4, 2.1], [19.5, 4, 2.1], [12, 6.5, 2.1], [4.5, 10.5, 2.1], [19.5, 10.5, 2.1], [12, 13, 2.1], [4.5, 17, 2.1], [19.5, 17, 2.1], [12, 19.5, 2.1]],
  arc: [[12, 8, 3.4], [5, 13, 2.3], [19, 13, 2.3], [2.5, 18.5, 1.5], [21.5, 18.5, 1.5], [12, 8, 1], [12, 8, 1], [12, 8, 1], [12, 8, 1]]
};
function LayoutIcon({ kind }) {
  return <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">{DOTS[kind].map(([x, y, r], i) => <circle key={i} r="1" style={{ transform: `translate(${x}px, ${y}px) scale(${r})` }} />)}</svg>;
}
