import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import { Medal } from '../medals/Medal';
import { BADGES } from '../shop/catalog';
import { back, clamp, glide, go, mix, part } from './motion';

// Historia al bajar: los apuntes se vuelven lecciones, las lecciones XP y el XP medallas.
// El reloj es la página: u va de 0 a 4 (una escena por número) según cuánto se bajó, así que
// también funciona hacia atrás. Antes de 0 las hojas todavía vienen entrando.
const W = 520; const H = 560;
const SCENES = [
  { title: 'sube tus apuntes', text: 'Las diapositivas de tu clase, en PDF. Uno o varios archivos.', rest: 0.62, tint: [221, 244, 255] },
  { title: 'se vuelven lecciones', text: 'Repaso GO saca las ideas importantes y las convierte en preguntas.', rest: 1.72, tint: [226, 255, 204] },
  { title: 'cada lección te da xp', text: 'Tus respuestas suman puntos y tu nivel va subiendo.', rest: 2.5, tint: [255, 243, 199] },
  { title: 'y el xp despierta medallas', text: 'Hay 9 por ganar y te siguen con la mirada. ¡Tócalas!', rest: 4, tint: [240, 228, 255] }
];
const CUTS = [0.98, 1.93, 2.97]; // dónde cambia el texto
const sceneAt = (u) => CUTS.filter((c) => u >= c).length;

const SHEETS = [
  { title: 'El corazón', note: 'El corazón bombea la sangre', ask: '¿Qué órgano bombea la sangre?', options: ['El pulmón', 'El corazón', 'El riñón'] },
  { title: 'La célula', note: 'La mitocondria produce energía', ask: '¿Qué parte de la célula produce energía?', options: ['El núcleo', 'La mitocondria', 'La membrana'] },
  { title: 'La planta', note: 'La hoja atrapa la luz del sol', ask: '¿Qué parte atrapa la luz del sol?', options: ['La raíz', 'La hoja', 'El tallo'] }
];
// Lugar de cada hoja en abanico y, ya volteada, en el montón de lecciones: [x, y, giro, tamaño]
const FAN = [[128, 214, -11, 0.88], [260, 186, 1.5, 1], [392, 216, 12, 0.88]];
const PILE = [[190, 176, -9, 0.94], [260, 182, 0, 1.12], [332, 176, 9, 0.94]];
const CHIPS = [[112, 508], [260, 520], [408, 508]];
const BAR = { x: 50, y: 372 };
const NEST = [260, 178];
const PACK = [[100, 112, -8], [262, 92, 3], [420, 114, 8], [88, 280, 6], [260, 276, 0], [434, 286, -7], [104, 452, -5], [266, 462, 5], [424, 458, 8]];
const HERO = 4; // el pollito termina en el centro del grupo
const ORDER = [1, 2, 3, 4, 0, 5, 6, 7, 8]; // qué medalla va en cada lugar
const SIZE = 206;
const FULL = 272;
const LAND = [2.62, 2.74, 2.86]; // cuándo cae cada ficha en la barra
const WAKE = 3;

export default function ScrollStory({ onStart }) {
  const [flat, setFlat] = useState(isFlat);
  useEffect(() => {
    const list = FLAT.map((q) => window.matchMedia(q)); const check = () => setFlat(isFlat());
    list.forEach((m) => m.addEventListener('change', check));
    return () => list.forEach((m) => m.removeEventListener('change', check));
  }, []);
  return flat ? <StillStory onStart={onStart} /> : <LiveStory onStart={onStart} />;
}
// Con las animaciones apagadas, o en pantallas muy bajitas, la historia se lee como cuatro cuadros quietos.
const FLAT = ['(prefers-reduced-motion: reduce)', '(max-height: 479px)'];
const isFlat = () => FLAT.some((q) => window.matchMedia(q).matches);

function StillStory({ onStart }) {
  const stages = useRef([]);
  useLayoutEffect(() => { SCENES.forEach((s, n) => stages.current[n].paint(s.rest)); }, []);
  return <section className="story is-flat">
    {SCENES.map((s, n) => <div className="story-frame" key={s.title} style={{ backgroundColor: `rgb(${s.tint})` }}>
      <div className="story-say"><div className="is-on"><h2 className="display">{s.title}</h2><p>{s.text.replace(' ¡Tócalas!', '')}</p>{n === 3 && <button type="button" className="btn" onClick={onStart}>Empieza ahora</button>}</div></div>
      <Stage ref={(el) => { stages.current[n] = el; }} scene={n} />
    </div>)}
  </section>;
}

function LiveStory({ onStart }) {
  const [scene, setScene] = useState(0);
  const root = useRef(null); const frame = useRef(null); const stage = useRef(null); const dots = useRef([]);

  useLayoutEffect(() => {
    let raf = 0; let last = 0; let now = null; let shown = 0;
    // Cuánto se bajó, medido con la parte pegada: no depende del alto del encabezado ni del zoom.
    const read = () => {
      const a = root.current.getBoundingClientRect(); const b = frame.current.getBoundingClientRect();
      const p = clamp((b.top - a.top) / Math.max(1, a.height - b.height));
      return p > 0 ? p * 4 : -clamp((b.top / window.innerHeight - 0.12) / 0.75);
    };
    const paint = (u) => {
      stage.current.paint(u);
      const at = clamp(u, 0, 4); const n = sceneAt(at);
      const from = n ? CUTS[n - 1] : 0; const to = CUTS[n] ?? 4;
      dots.current.forEach((el, i) => { el.style.transform = `scaleX(${i < n ? 1 : i > n ? 0 : part(at, from, to)})`; });
      const next = Math.min(3, n + 1); const k = n < 3 ? go(at, CUTS[n] - 0.22, CUTS[n]) : 0;
      frame.current.style.backgroundColor = `rgb(${SCENES[n].tint.map((c, i) => Math.round(mix(c, SCENES[next].tint[i], k)))})`;
      if (n !== shown) { shown = n; setScene(n); }
    };
    // Sigue al dedo con un poquito de arrastre: suaviza la rueda del mouse sin quitarle el control.
    const tick = (time) => {
      const goal = read(); const dt = Math.min(0.05, (time - last) / 1000); last = time;
      now += (goal - now) * (1 - Math.exp(-dt * 11));
      if (Math.abs(goal - now) < 0.0008) now = goal;
      paint(now);
      raf = now === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    now = read(); paint(now);
    window.addEventListener('scroll', wake, { passive: true }); window.addEventListener('resize', wake);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', wake); window.removeEventListener('resize', wake); };
  }, []);

  return <section className="story" ref={root}>
    <div className="story-frame" ref={frame}>
      <div className="story-say">
        <div className="story-dots" aria-hidden="true">{SCENES.map((s, n) => <i key={s.title}><b ref={(el) => { dots.current[n] = el; }} /></i>)}</div>
        <div className="story-texts">{SCENES.map((s, n) => <div key={s.title} className={n === scene ? 'is-on' : n < scene ? 'is-past' : ''}>
          <h2 className="display">{s.title}</h2><p>{s.text}</p>
          {n === 3 && <button type="button" className="btn" tabIndex={scene === 3 ? undefined : -1} onClick={onStart}>Empieza ahora</button>}
        </div>)}</div>
      </div>
      <Stage ref={stage} scene={scene} />
    </div>
  </section>;
}

// El escenario: paint(u) coloca todo. Lo que cambia de golpe (respuesta marcada, costura de la medalla) es estado.
const Stage = forwardRef(function Stage({ scene }, ref) {
  const [mark, setMark] = useState(0);   // 0 sin responder · 1 elegida · 2 correcta
  const [fed, setFed] = useState(0);     // fichas de XP que ya cayeron
  const room = useRef(null); const cards = useRef([]); const turns = useRef([]); const pens = useRef([]); const chips = useRef([]);
  const punch = useRef(null); const bar = useRef(null); const fill = useRef(null); const count = useRef(null);
  const nap = useRef(null); const rays = useRef(null); const medals = useRef([]);
  const was = useRef({ mark: 0, fed: 0 });

  useImperativeHandle(ref, () => ({ paint(u) {
    SHEETS.forEach((_, n) => {
      // Entran en abanico, se voltean hacia el montón y se encogen hasta volverse una ficha de XP
      const late = [0.06, 0, 0.12][n];
      const inn = back(part(u, -0.75 + late, -0.05 + late * 0.4)); const f = go(u, 0.72 + late, 1.2 + late); const s = go(u, 1.98 + late, 2.26 + late);
      const at = FAN[n].map((v, i) => mix(v, PILE[n][i], f));
      const x = mix(mix(260, at[0], inn), CHIPS[n][0], s); const y = mix(at[1] + (1 - inn) * 460, CHIPS[n][1], s) - Math.sin(f * Math.PI) * 26;
      const card = cards.current[n];
      card.style.visibility = s >= 1 ? 'hidden' : 'visible';
      card.style.zIndex = n === 1 ? 3 : 2;
      card.style.opacity = 1 - part(s, 0.82, 1);
      card.style.transform = `translate(${x - 125}px, ${y - 160}px) rotate(${at[2] * (1 - s) + (1 - inn) * 24 * (n - 1)}deg) scale(${at[3] * mix(1, 0.2, s) * (1 + Math.sin(f * Math.PI) * 0.06)})`;
      turns.current[n].style.transform = `perspective(1100px) rotateY(${f * 180}deg)`;
      pens.current[n].style.transform = `scaleX(${part(u, 0.2 + n * 0.1, 0.42 + n * 0.1)})`;

      // La ficha espera en fila y salta a la barra
      const born = part(u, 2.2 + late, 2.32 + late); const hop = part(u, LAND[n] - 0.17, LAND[n]);
      const chip = chips.current[n];
      chip.style.visibility = born > 0 && hop < 1 ? 'visible' : 'hidden';
      const k = glide(hop);
      chip.style.transform = `translate(${CHIPS[n][0] - 62}px, ${mix(CHIPS[n][1], BAR.y + 58, k) - 26}px) scale(${back(born) * mix(1, 0.5, k * k)})`;
    });

    // Punch estudia abajo, festeja el acierto y se agacha para dejar pasar el XP
    const bye = go(u, 1.92, 2.16); const hi = back(part(u, -0.4, 0.05));
    punch.current.style.visibility = bye >= 1 ? 'hidden' : 'visible';
    punch.current.style.transform = `translateY(${(1 - hi) * 200 + bye * 260}px)`;

    // Barra de nivel: de 75 a 120 XP, que es justo el nivel 3
    const got = LAND.reduce((m, at) => m + go(u, at - 0.01, at + 0.07), 0);
    const show = go(u, 2.02, 2.28) - go(u, 3.04, 3.2);
    const thump = LAND.reduce((m, at) => Math.max(m, 1 - Math.abs(u - at - 0.015) / 0.04), 0);
    bar.current.style.opacity = show;
    bar.current.style.transform = `translate(${BAR.x}px, ${BAR.y + (1 - show) * 50}px) scale(${1 + thump * 0.035}, ${1 - thump * 0.06})`;
    fill.current.style.width = `${50 + (got / 3) * 50}%`;
    count.current.textContent = `${Math.round(75 + got * 15)} XP`;

    // La medalla dormida se llena, despierta y llama a las demás
    const w = part(u, WAKE, WAKE + 0.3); const jelly = w <= 0 || w >= 1 ? 0 : Math.sin(w * Math.PI * 4) * (1 - w);
    const up = back(part(u, 2.04, 2.34)); const home = go(u, 3.22, 3.5);
    nap.current.style.visibility = u > 2.04 && u < WAKE + 0.03 ? 'visible' : 'hidden';
    nap.current.style.transform = `translate(${NEST[0] - FULL / 2}px, ${NEST[1] - FULL / 2}px) scale(${up * (1 + thump * 0.06 - jelly * 0.14)}, ${up * (1 - thump * 0.05)})`;
    rays.current.style.opacity = w <= 0 || w >= 1 ? 0 : 1 - w * w;
    rays.current.style.transform = `translate(${NEST[0] - 160}px, ${NEST[1] - 160}px) scale(${mix(0.5, 1.25, 1 - (1 - w) ** 3)}) rotate(${w * 18}deg)`;
    PACK.forEach(([px, py, turn], n) => {
      const el = medals.current[n]; const reach = Math.hypot(px - 260, py - 276);
      const k = n === HERO ? home : back(part(u, 3.24 + reach * 0.0004 + (n % 3) * 0.02, 3.52 + reach * 0.0004 + (n % 3) * 0.02));
      const on = n === HERO ? u >= WAKE + 0.03 : k > 0;
      el.style.visibility = on ? 'visible' : 'hidden';
      const size = n === HERO ? mix(FULL / SIZE, 1, home) * (1 + jelly * 0.2) : mix(0.2, 1, k);
      el.style.zIndex = n === HERO ? 3 : 2;
      el.style.transform = `translate(${mix(NEST[0], px, k) - SIZE / 2}px, ${mix(NEST[1], py, k) - SIZE / 2}px) rotate(${n === HERO ? jelly * 10 : turn + (1 - k) * 70 * Math.sign(px - 259)}deg) scale(${size}, ${n === HERO ? size * (1 - jelly * 0.08) : size})`;
    });

    const m = u >= 1.62 ? 2 : u >= 1.42 ? 1 : 0; const e = LAND.filter((at) => u >= at).length;
    if (m !== was.current.mark) { was.current.mark = m; setMark(m); }
    if (e !== was.current.fed) { was.current.fed = e; setFed(e); }
  } }), []);

  useLayoutEffect(() => {
    const el = room.current;
    const fit = () => el.style.setProperty('--k', Math.min(el.clientWidth / W, el.clientHeight / H));
    fit(); const size = new ResizeObserver(fit); size.observe(el);
    const look = (e) => {
      const r = el.getBoundingClientRect(); const dx = e.clientX - (r.left + r.width / 2); const dy = e.clientY - (r.top + r.height / 2);
      const k = 1 / Math.max(140, Math.hypot(dx, dy));
      el.style.setProperty('--gx', (dx * k).toFixed(2)); el.style.setProperty('--gy', (dy * k).toFixed(2));
    };
    window.addEventListener('pointermove', look, { passive: true }); window.addEventListener('pointerdown', look, { passive: true });
    return () => { size.disconnect(); window.removeEventListener('pointermove', look); window.removeEventListener('pointerdown', look); };
  }, []);
  const hop = (e) => !window.matchMedia(FLAT[0]).matches && e.currentTarget.firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.14, .84)', offset: 0.2 }, { transform: 'translateY(-26px) scale(.94, 1.1) rotate(-8deg)', offset: 0.48 }, { transform: 'scale(1.08, .9)', offset: 0.78 }, { transform: 'none' }], { duration: 600, easing: 'ease-out' });

  return <div className="story-room" ref={room} aria-hidden="true"><div className="story-stage">
    {SHEETS.map((s, n) => <div key={s.title} className="story-card" ref={(el) => { cards.current[n] = el; }}>
      <div ref={(el) => { turns.current[n] = el; }}>
        <div className="story-sheet"><em>PDF</em><b>{s.title}</b><Drawing n={n} /><p><span ref={(el) => { pens.current[n] = el; }} />{s.note}</p><i /><i /></div>
        <div className="story-quiz">
          <small>Lección {[2, 1, 3][n]}</small><b>{s.ask}</b>
          {s.options.map((o, i) => <span key={o} className={`choice ${i === 1 && mark && n === 1 ? (mark === 2 ? 'is-correct' : 'is-selected') : ''}`}><span className="choice-key">{i === 1 && mark === 2 && n === 1 ? <Icon name="check" size={16} /> : i + 1}</span>{o}</span>)}
        </div>
      </div>
    </div>)}
    <div className="story-punch" ref={punch}><Mascot clip={mark === 2 ? 'celebrate' : 'study'} outfit={null} /></div>
    <svg ref={rays} className="story-rays" viewBox="-160 -160 320 320" width="320" height="320">{Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 -126V-152" transform={`rotate(${(i * 360) / 14})`} stroke={['#ffc800', '#1cb0f6', '#ff4b4b', '#58cc02'][i % 4]} strokeWidth="11" strokeLinecap="round" />)}</svg>
    <span ref={nap}><Medal id="start" size={FULL} off progress={[0.5, 0.67, 0.83, 1][fed]} /></span>
    {ORDER.map((id, n) => <span key={id} className="story-medal" ref={(el) => { medals.current[n] = el; }} onPointerDown={hop}><span><Medal id={BADGES[id].id} size={SIZE} /></span></span>)}
    <div className="story-bar" ref={bar}>
      <div className="story-bar-row"><b>Nivel 2</b><strong ref={count}>75 XP</strong><b className={fed === 3 ? 'is-on' : ''}>Nivel 3</b></div>
      <div className="progress is-gold"><i ref={fill} /></div>
    </div>
    {SHEETS.map((s, n) => <span key={s.title} className="story-chip" ref={(el) => { chips.current[n] = el; }}>+15 XP</span>)}
  </div></div>;
});

function Drawing({ n }) {
  const ink = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  return <svg viewBox="0 0 210 112" width="210" height="112">
    {n === 0 && <>
      <path d="M92 32C88 14 96 6 110 8" {...ink} stroke="#4b9bea" strokeWidth="13" /><path d="M112 34C110 16 124 8 138 16" {...ink} stroke="#ff4b4b" strokeWidth="13" />
      <path d="M104 104C70 86 58 66 62 46C66 28 90 26 104 42C118 26 142 28 146 46C150 66 138 86 104 104Z" fill="#ff6b6b" />
      <path d="M104 42C98 58 104 76 104 104C138 86 150 66 146 46C142 28 118 26 104 42Z" fill="#e94a55" /><path d="M74 48C76 41 82 38 88 39" {...ink} stroke="#fff" strokeWidth="6" opacity=".6" />
      <path d="M22 62H40L46 48L54 78L60 62" {...ink} stroke="#ffb2b2" strokeWidth="5" /><path d="M152 62H166L172 48L180 78L186 62H194" {...ink} stroke="#ffb2b2" strokeWidth="5" />
    </>}
    {n === 1 && <>
      <path d="M36 58C32 28 66 8 106 10C150 8 180 28 176 60C178 92 142 106 104 104C64 106 34 90 36 58Z" fill="#c8f29b" stroke="#7ed12f" strokeWidth="6" />
      <circle cx="88" cy="54" r="24" fill="#b98cf0" /><circle cx="94" cy="50" r="9" fill="#7f4fc9" />
      <g transform="rotate(-18 144 44)"><rect x="124" y="33" width="42" height="22" rx="11" fill="#ff9a3d" /><path d="M132 50V41M140 38V48M148 50V41M156 38V48" {...ink} stroke="#c95c00" strokeWidth="3.500" /></g>
      <g transform="rotate(14 136 80)"><rect x="118" y="71" width="36" height="19" rx="9.500" fill="#ff9a3d" /><path d="M126 86V78M133 75V83M140 86V78M147 75V83" {...ink} stroke="#c95c00" strokeWidth="3" /></g>
      <circle cx="60" cy="82" r="5" fill="#7ed12f" /><circle cx="84" cy="90" r="4" fill="#7ed12f" /><circle cx="52" cy="46" r="4" fill="#7ed12f" /><circle cx="116" cy="24" r="4.500" fill="#7ed12f" />
    </>}
    {n === 2 && <>
      <circle cx="164" cy="30" r="17" fill="#ffc800" /><path d="M164 4V-2M138 30H130M145 11L140 6M145 49L139 55M164 56V63" {...ink} stroke="#ffc800" strokeWidth="5" />
      <path d="M92 96C94 70 90 54 92 34" {...ink} stroke="#4aa80a" strokeWidth="7" />
      <path d="M92 70C66 70 50 58 46 38C70 36 88 48 92 70Z" fill="#6bd41b" /><path d="M93 56C96 34 112 22 134 24C132 46 118 58 93 56Z" fill="#58c10c" /><path d="M92 36C80 28 78 16 86 4C98 12 102 24 92 36Z" fill="#8be03f" />
      <path d="M58 44L86 66M126 30L98 52" {...ink} stroke="#fff" strokeWidth="3" opacity=".6" /><path d="M52 104C58 90 126 90 132 104Z" fill="#b9793f" stroke="#b9793f" strokeWidth="6" strokeLinejoin="round" />
    </>}
  </svg>;
}
