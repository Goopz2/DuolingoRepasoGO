import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import Ring from '../../components/Ring';
import { Avatar } from '../../components/Avatar';
import { calm } from '../medals/toss';
import { back, clamp, glide, go, mix, part } from './motion';

// Portada para profes: un salón de 8 alumnos en cuatro escenas. Entran con el código, practican,
// sus respuestas se vuelven los anillos del panel y al final se ve quién necesita apoyo.
// Un único reloj (t, en segundos) coloca todo: paint(t). La lista de al lado marca la escena y permite saltar.
const W = 540; const H = 540;
const END = 16;
const SCENES = [
  { from: 0, rest: 3.1, icon: 'key', text: 'Crea un salón y comparte el código' },
  { from: 3.8, rest: 7.3, icon: 'check', text: 'Tus alumnos practican a su ritmo' },
  { from: 7.8, rest: 11.3, icon: 'target', text: 'Ves qué tema no se entendió' },
  { from: 11.6, rest: 14.6, icon: 'heart', text: 'Y quién necesita apoyo' }
];
const sceneAt = (t) => SCENES.reduce((n, s, i) => (t >= s.from ? i : n), 0);

const KIDS = ['fox', 'panda', 'rabbit', 'lion', 'cat', 'penguin', 'tiger', 'dog'];
const NEED = { 2: 'Lucía', 5: 'Mateo' }; // fallan en los dos temas
// Lo que responde cada uno. Los anillos salen de aquí: 6 de 8, 7 de 8 y 3 de 8.
const SUMS = [1, 1, 0, 1, 1, 0, 1, 1];
const FRACTIONS = [1, 0, 0, 1, 0, 0, 0, 1];
const RINGS = [['Sumas', 75], ['Restas', 88], ['Fracciones', 38]];
const WEAK = 2;

const col = (n) => 84 + (n % 4) * 124; const row = (n) => n >> 2;
const others = KIDS.map((_, n) => n).filter((n) => !NEED[n]);
// Dónde está cada alumno en cada escena: [x, y, tamaño]
const SPOTS = KIDS.map((_, n) => [
  [col(n), 330 + row(n) * 122, 1],
  [col(n), 226 + row(n) * 184, 1],
  [46 + n * 64, 494, 0.52],
  NEED[n] ? [n === 2 ? 168 : 372, 262, 1.75] : [70 + others.indexOf(n) * 80, 472, 0.66]
]);

export default function TeacherShow() {
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const box = useRef(null); const card = useRef(null); const count = useRef(null); const punch = useRef(null);
  const heads = useRef([]); const firsts = useRef([]); const seconds = useRef([]); const names = useRef([]);
  const pills = useRef([]); const rings = useRef([]); const arcs = useRef([]); const nums = useRef([]); const bars = useRef([]);
  const clock = useRef({ t: 0, scene: 0 });
  const hold = useRef(false); hold.current = paused;

  function paint(t) {
    // El código cae de arriba; al final vuelve para empezar otra vez
    const c = 1 - go(t, 3.7, 4.2) + go(t, 15.3, 15.9);
    card.current.style.visibility = c <= 0 ? 'hidden' : 'visible';
    card.current.style.transform = `translate(105px, ${mix(-190, 44, c)}px) rotate(${mix(-9, -2, c)}deg)`;
    const inside = KIDS.filter((_, n) => t >= 0.75 + n * 0.26 && t < 15).length;
    const label = inside ? `${inside} ${inside === 1 ? 'alumno' : 'alumnos'}` : 'Compártelo con tu grupo';
    if (count.current.textContent !== label) count.current.textContent = label;

    KIDS.forEach((_, n) => {
      const el = heads.current[n]; const order = (n % 4) + row(n);
      const inn = part(t, 0.4 + n * 0.26, 0.95 + n * 0.26); const out = glide(part(t, 14.9 + order * 0.05, 15.4 + order * 0.05));
      el.style.visibility = inn <= 0 || out >= 1 ? 'hidden' : 'visible';
      if (inn <= 0 || out >= 1) return;
      let at = SPOTS[n][0];
      [[3.8, 4.4], [7.8, 8.4], [11.55, 12.2]].forEach(([a, b], i) => { const k = go(t, a + order * 0.03, b + order * 0.03); if (k > 0) at = at.map((v, j) => mix(v, SPOTS[n][i + 1][j], k)); });
      // Cada respuesta se siente: brinca si acierta, niega con la cabeza si falla
      let y = 0; let turn = 0;
      [[4.75, SUMS], [6.35, FRACTIONS]].forEach(([from, list]) => { const u = part(t, from + order * 0.08, from + 0.5 + order * 0.08); if (u > 0 && u < 1) { if (list[n]) y -= 88 * u * (1 - u); else turn += Math.sin(u * Math.PI * 4) * 9 * (1 - u); } });
      // Se mecen al entrar y se aquietan cuando toca leer respuestas, anillos o nombres
      const still = Math.max(go(t, 4.4, 4.75) - go(t, 7.6, 7.9), go(t, 8.3, 8.9) - go(t, 11.4, 11.7), NEED[n] ? 0 : go(t, 12.2, 12.6)); const k = back(inn); const sway = Math.sin(t * 2.1 + n * 1.7) * (1 - still);
      el.style.zIndex = NEED[n] && t > 11.55 ? 4 : 2;
      el.style.transform = `translate(${at[0] - 54 + (1 - k) * (n % 2 ? 60 : -60)}px, ${at[1] - 54 + (1 - k) * 260 + out * 330 + y + sway * 3 * at[2]}px) rotate(${turn + sway * 2 + (1 - k) * 30}deg) scale(${at[2]})`;
      const pop = (a, b) => clamp(back(part(t, a + order * 0.08, a + 0.32 + order * 0.08)) - go(t, b, b + 0.2), 0, 1.2);
      firsts.current[n].style.transform = `scale(${pop(4.75, 5.95)})`;
      seconds.current[n].style.transform = `scale(${pop(6.35, 7.6)})`;
      if (names.current[n]) names.current[n].style.transform = `translateX(-50%) scale(${clamp(back(part(t, 12.35, 12.65)) - go(t, 14.75, 14.95), 0, 1.2)})`;
    });

    // Carteles: tema que practican, resultado y ayuda
    [[4.3, 5.95], [6.05, 7.65], [10.5, 11.75], [12, 14.8]].forEach(([a, b], i) => {
      const k = back(part(t, a, a + 0.32)) - go(t, b, b + 0.22);
      pills.current[i].style.visibility = k <= 0 ? 'hidden' : 'visible';
      pills.current[i].style.transform = `translateX(-50%) scale(${Math.max(0, k)})`;
    });

    // Los anillos se llenan con esas respuestas y el más flojo pasa al frente
    const focus = go(t, 9.8, 10.4); const gone = go(t, 11.6, 11.95);
    RINGS.forEach(([, value], i) => {
      const k = back(part(t, 8.2 + i * 0.12, 8.65 + i * 0.12)); const fill = go(t, 8.55 + i * 0.12, 9.5 + i * 0.12); const el = rings.current[i];
      const main = i === WEAK;
      const x = mix([98, 270, 442][i], main ? 270 : [84, 456][i], focus); const y = mix(230, main ? 176 : 96, focus);
      const size = k * (1 - gone) * mix(1, main ? 1.5 : 0.62, focus);
      el.style.visibility = size <= 0.01 ? 'hidden' : 'visible';
      el.style.zIndex = main ? 3 : 1;
      el.style.opacity = main ? 1 : mix(1, 0.6, focus);
      el.style.transform = `translate(${x - 80}px, ${y - 80}px) rotate(${main ? Math.sin(part(t, 9.8, 10.7) * Math.PI * 3) * 5 * (1 - part(t, 9.8, 10.7)) : 0}deg) scale(${size})`;
      arcs.current[i].style.strokeDashoffset = Ring.LENGTH * (1 - (value / 100) * fill);
      const text = `${Math.round(value * fill)}%`; if (nums.current[i].textContent !== text) nums.current[i].textContent = text;
    });

    const p = back(part(t, 9.9, 10.4)) - go(t, 11.6, 11.95);
    punch.current.style.visibility = p <= 0 ? 'hidden' : 'visible';
    punch.current.style.transform = `translate(${mix(560, 350, p)}px, 276px)`;

    SCENES.forEach((s, n) => { bars.current[n].style.transform = `scaleX(${part(t, s.from, SCENES[n + 1]?.from ?? END).toFixed(3)})`; });
    const next = sceneAt(t); const s = clock.current;
    if (next !== s.scene) { s.scene = next; setScene(next); }
  }

  useLayoutEffect(() => {
    const fit = () => box.current?.style.setProperty('--k', box.current.clientWidth / W);
    fit(); const size = new ResizeObserver(fit); size.observe(box.current);
    if (calm()) { clock.current.t = SCENES[2].rest; paint(SCENES[2].rest); return () => size.disconnect(); }
    let frame = 0; let last = 0;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; const s = clock.current;
      if (!hold.current) { s.t = (s.t + dt) % END; paint(s.t); }
      frame = requestAnimationFrame(tick);
    };
    const run = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    paint(clock.current.t);
    // Fuera de pantalla descansa. Al bajar rápido llegan varios avisos juntos: cuenta el último.
    const seen = new IntersectionObserver((list) => (list.at(-1).isIntersecting ? run() : stop()));
    seen.observe(box.current);
    return () => { stop(); seen.disconnect(); size.disconnect(); };
  }, []);

  useEffect(() => {
    const look = (e) => {
      const r = box.current.getBoundingClientRect(); const dx = e.clientX - (r.left + r.width / 2); const dy = e.clientY - (r.top + r.height / 2);
      const k = 1 / Math.max(160, Math.hypot(dx, dy));
      box.current.style.setProperty('--gx', (dx * k).toFixed(2)); box.current.style.setProperty('--gy', (dy * k).toFixed(2));
    };
    window.addEventListener('pointermove', look, { passive: true }); window.addEventListener('pointerdown', look, { passive: true });
    return () => { window.removeEventListener('pointermove', look); window.removeEventListener('pointerdown', look); };
  }, []);

  function jump(n) { const t = calm() || paused ? SCENES[n].rest : SCENES[n].from; clock.current.t = t; paint(t); }
  const mark = (ok) => <i className={ok ? 'is-ok' : ''}><Icon name={ok ? 'check' : 'close'} size={28} /></i>;

  return <section className="landing-section class-show">
    <h2 className="display">¿eres profe? mira qué no se entendió</h2>
    <div className="class-box" ref={box}>
      <div className="class-stage" aria-hidden="true">
        <div className="class-ticket" ref={card}><small>Código del salón</small><b>PUNCH7</b><span ref={count} /></div>
        {['Tema: Sumas', 'Tema: Fracciones', 'Solo 3 de 8 acertaron', 'Necesitan apoyo'].map((text, i) => <span key={text} className={`class-pill is-${i}`} ref={(el) => { pills.current[i] = el; }}>{text}</span>)}
        {RINGS.map(([name, value], i) => <div key={name} className="class-ring" ref={(el) => { rings.current[i] = el; }}><Ring value={value} size={160} arc={(el) => { arcs.current[i] = el; }} count={(el) => { nums.current[i] = el; }} /><b>{name}</b></div>)}
        {KIDS.map((id, n) => <div key={id} className="class-kid" ref={(el) => { heads.current[n] = el; }}>
          <Avatar avatarKey={id} size={108} bare />
          <span className="class-mark" ref={(el) => { firsts.current[n] = el; }}>{mark(SUMS[n])}</span>
          <span className="class-mark" ref={(el) => { seconds.current[n] = el; }}>{mark(FRACTIONS[n])}</span>
          {NEED[n] && <em ref={(el) => { names.current[n] = el; }}>{NEED[n]}</em>}
        </div>)}
        <div className="class-punch" ref={punch}><Mascot clip="search" outfit={null} pace="breathe" /></div>
      </div>
    </div>
    <div className="class-side">
      <ul>{SCENES.map((s, n) => <li key={s.text}><button type="button" aria-pressed={scene === n} onClick={() => jump(n)}><Icon name={s.icon} size={24} /><span>{s.text}</span><i><b ref={(el) => { bars.current[n] = el; }} /></i></button></li>)}</ul>
      <div className="class-go">
        <a className="btn" href="/?demo=profesor">Ver un ejemplo</a>
        {!calm() && <button type="button" className="class-pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Seguir la animación' : 'Pausar la animación'}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">{paused ? <path d="M8 5.500v13a1.200 1.200 0 0 0 1.800 1l10.400-6.500a1.200 1.200 0 0 0 0-2L9.800 4.500a1.200 1.200 0 0 0-1.800 1Z" /> : <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" />}</svg>
        </button>}
      </div>
    </div>
  </section>;
}
