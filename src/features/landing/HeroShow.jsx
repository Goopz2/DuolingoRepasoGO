import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import { Avatar } from '../../components/Avatar';
import { Medal, MedalBack } from '../medals/Medal';
import { calm } from '../medals/toss';
import { back, clamp, glide, go, mix, part } from './motion';

// Portada animada: un celular que juega solo. Todo sale de un único reloj (t, en segundos):
// pintar(t) coloca cada pieza, así que se puede saltar a cualquier momento sin sorpresas.
const W = 520; const H = 540;            // lienzo; después se escala al ancho disponible
const PW = 290; const PH = 600;          // celular (su parte de abajo sale del cuadro)
const END = 13.6;
const PARTS = [
  { from: 0, text: 'Responde', rest: 3.2 },
  { from: 3.9, text: 'Medallas', rest: 6.1 },
  { from: 8.2, text: 'Personajes', rest: 11.4 }
];
// Lo que cambia de golpe (textos, botones) avanza por pasos; lo demás es movimiento continuo.
const STEPS = [[0, 'pregunta'], [1.55, 'elegida'], [2.55, 'bien'], [4.3, 'dormida'], [5.35, 'despierta'], [6.75, 'vuela'], [7.95, 'puesta'], [10.75, 'cambia'], [12.75, 'cierre'], [13.42, 'pregunta']];
// Punch celebra solo dos veces (acertar y ganarse la medalla); en lo demás mira y deja ver.
const ACTS = { pregunta: 'wave', elegida: 'wave', bien: 'celebrate', dormida: 'celebrate', despierta: 'celebrate', vuela: 'rest', puesta: 'celebrate', cambia: 'celebrate', cierre: 'celebrate' };
const stepAt = (t) => STEPS.reduce((name, [at, next]) => (t >= at ? next : name), 'pregunta');
const partAt = (t) => PARTS.reduce((n, p, i) => (t >= p.from ? i : n), 0);

// Elencos del desfile: cada vuelta salen otros.
const CASTS = [
  ['fox', 'x-astro', 'panda', 'tiger', 'x-wizard', 'lamb', 'rooster'],
  ['lion', 'x-alien', 'penguin', 'giraffe', 'x-pirate', 'cat', 'pig'],
  ['monkey', 'x-robot', 'bear', 'rabbit', 'x-king', 'dog', 'cow'],
  ['owl', 'x-dragon', 'elephant', 'boar', 'x-ninja', 'fox', 'lion']
];
const TINTS = ['#89C2FF', '#FFD166', '#F29CC2', '#77D7D2', '#C7A6FF', '#FFB86B'];
// Dónde asoma cada uno y con qué giro. Los dos últimos asoman por encima.
const SPOTS = [[74, 150, -9], [452, 132, 8], [58, 288, 6], [464, 262, -6], [88, 424, -5], [196, 66, -8], [326, 62, 9]];

// Cámara: el celular empieza grande a un lado y se aleja al centro para dejar pasar el desfile.
function phoneAt(t) {
  const far = go(t, 8.2, 9.05) - go(t, 12.5, 13.5);
  const bob = Math.sin((t / END) * Math.PI * 4);
  return { x: mix(198, 260, far), y: mix(46, 104, far) + bob, s: mix(1, 0.76, far), r: mix(-3.5, 0, far) + bob * 0.15 };
}
// De un punto dentro del celular a su lugar en el lienzo (gira y crece desde el centro de su borde superior).
function toStage(px, py, c) {
  const a = (c.r * Math.PI) / 180; const x = (px - PW / 2) * c.s; const y = py * c.s;
  return { x: c.x + x * Math.cos(a) - y * Math.sin(a), y: c.y + x * Math.sin(a) + y * Math.cos(a) };
}
const MEDAL = { x: 145, y: 214, size: 178 };
const PIN = { x: 192, y: 118, size: 62 };
// Recorrido del dedo dentro del celular: [segundo, x, y, visible]
const FINGER = [[0.5, 250, 470, 0], [0.95, 235, 400, 1], [1.45, 176, 246, 1], [1.8, 176, 246, 1], [2.4, 150, 412, 1], [2.7, 150, 412, 1], [3.1, 230, 470, 0], [4.6, 235, 470, 0], [5.2, 150, 412, 1], [5.5, 150, 412, 1], [6.1, 205, 440, 1], [6.6, 150, 412, 1], [6.8, 150, 412, 1], [7.2, 230, 480, 0], [9.9, 235, 470, 0], [10.55, 135, 338, 1], [10.9, 135, 338, 1], [11.4, 230, 440, 0]];
const TAPS = [1.55, 2.55, 5.35, 6.75, 10.75];

export default function HeroShow() {
  const [step, setStep] = useState('pregunta');
  const [scene, setScene] = useState(0);
  const [cast, setCast] = useState(0);
  const [paused, setPaused] = useState(false);
  const box = useRef(null); const phone = useRef(null); const track = useRef(null); const finger = useRef(null);
  const nap = useRef(null); const awake = useRef(null); const rays = useRef(null); const fly = useRef(null); const coin = useRef(null);
  const pin = useRef(null); const face = useRef(null); const ring = useRef(null); const xp = useRef(null); const punch = useRef(null);
  const heads = useRef([]); const bars = useRef([]);
  const clock = useRef({ t: 0, seen: true, step: 'pregunta', scene: 0 });
  const hold = useRef(false); hold.current = paused;

  function pintar(t) {
    const c = phoneAt(t);
    phone.current.style.transform = `translate(${c.x - PW / 2}px, ${c.y}px) rotate(${c.r}deg) scale(${c.s})`;
    // Pantallas: pregunta → medalla → perfil, y al final otra vez la pregunta (que entra por la derecha).
    const page = t < 12.75 ? go(t, 3.9, 4.45) + go(t, 6.95, 7.5) : 2 + go(t, 12.75, 13.35);
    track.current.style.transform = `translateX(${(-page * 100).toFixed(2)}%)`;

    let i = FINGER.findIndex(([at]) => at > t); if (i < 0) i = FINGER.length;
    const from = FINGER[Math.max(0, i - 1)]; const to = FINGER[Math.min(FINGER.length - 1, i)];
    const u = from === to ? 1 : glide(part(t, from[0], to[0]));
    const tap = TAPS.reduce((m, at) => Math.max(m, 1 - Math.abs(t - at) / 0.13), 0);
    finger.current.style.transform = `translate(${mix(from[1], to[1], u)}px, ${mix(from[2], to[2], u)}px) scale(${1 - 0.28 * tap})`;
    finger.current.style.opacity = i === 0 ? 0 : mix(from[3], to[3], u);

    // +XP: sale disparado del celular y se desvanece
    const x = part(t, 2.6, 3.75);
    xp.current.style.opacity = x <= 0 || x >= 1 ? 0 : clamp(4 - x * 4);
    xp.current.style.transform = `translate(${mix(330, 372, x)}px, ${mix(250, 96, 1 - (1 - x) ** 3)}px) scale(${back(part(x, 0, 0.35))}) rotate(${mix(-10, 6, x)}deg)`;

    // La medalla despierta: se encoge, estira y estalla en rayitos
    const w = part(t, 5.35, 6.05);
    const jelly = w <= 0 || w >= 1 ? 0 : Math.sin(w * Math.PI * 4) * (1 - w);
    const drowse = Math.sin(t * 3.2) * 0.012;
    nap.current.style.opacity = t < 5.42 ? 1 : 0;
    awake.current.style.opacity = t >= 5.42 && t < 6.8 ? 1 : 0;
    nap.current.style.transform = `scale(${1 - drowse - jelly * 0.16}, ${1 + drowse - jelly * 0.05})`;
    awake.current.style.transform = `scale(${1 + jelly * 0.2}, ${1 + jelly * 0.12}) rotate(${jelly * 9}deg)`;
    rays.current.style.opacity = w <= 0 || w >= 1 ? 0 : 1 - w * w;
    rays.current.style.transform = `scale(${mix(0.55, 1.35, 1 - (1 - w) ** 3)}) rotate(${w * 16}deg)`;

    // El vuelo: sale del celular, pasa grande frente a la cámara girando como moneda y se pega en el avatar
    const f = part(t, 6.8, 7.95);
    const flying = f > 0 && f < 1;
    fly.current.style.opacity = flying ? 1 : 0;
    if (flying) {
      const a = toStage(MEDAL.x, MEDAL.y, phoneAt(6.8)); const b = toStage(PIN.x, PIN.y, c);
      const g = f * f * (3 - 2 * f); const q = 1 - g;
      const px = q * q * a.x + 2 * q * g * 470 + g * g * b.x; const py = q * q * a.y + 2 * q * g * 40 + g * g * b.y;
      const size = f < 0.45 ? mix(1, 1.2, glide(f / 0.45)) : mix(1.2, PIN.size / MEDAL.size, glide((f - 0.45) / 0.55));
      fly.current.style.transform = `translate(${px - MEDAL.size / 2}px, ${py - MEDAL.size / 2}px) scale(${size})`;
      coin.current.style.transform = `perspective(900px) rotateZ(${Math.sin(f * Math.PI) * 18 + 9 * f}deg) rotateY(${(1 - (1 - f) ** 1.6) * 1080}deg)`;
    }
    const l = part(t, 7.95, 8.6);
    const thud = l <= 0 || l >= 1 ? 0 : Math.sin(l * Math.PI * 3) * (1 - l) ** 1.5;
    pin.current.style.opacity = t >= 7.95 && t < 13.4 ? 1 : 0;
    const m = part(t, 10.75, 11.4); // cambia de personaje
    const swap = m <= 0 || m >= 1 ? 0 : Math.sin(m * Math.PI * 3) * (1 - m) ** 1.5;
    face.current.style.transform = `scale(${1 + thud * 0.16 + swap * 0.2}, ${1 - thud * 0.2 + swap * 0.12})`;
    ring.current.style.opacity = l <= 0 || l >= 1 ? 0 : 1 - l;
    ring.current.style.transform = `scale(${mix(0.2, 2.1, 1 - (1 - l) ** 3)})`;

    // Desfile: brotan de detrás del celular y al final se vuelven a esconder
    SPOTS.forEach(([sx, sy, turn], n) => {
      const el = heads.current[n];
      const inn = part(t, 8.75 + n * 0.085, 9.4 + n * 0.085); const out = glide(part(t, 12.1 + n * 0.04, 12.5 + n * 0.04));
      const k = back(inn) * (1 - out);
      const sway = Math.sin(t * 2.1 + n * 1.7) * clamp(inn * 2 - 1) * (1 - go(t, 9.9, 10.6)); // se quedan quietas cuando el foco vuelve al celular
      el.style.visibility = inn <= 0 || out >= 1 ? 'hidden' : 'visible';
      el.style.transform = `translate(${mix(260, sx, k) - 62}px, ${mix(300, sy, k) - 62 + sway * 5}px) rotate(${turn * k + sway * 3 + (1 - k) * 40}deg) scale(${mix(0.35, 1, clamp(k, 0, 1.2))})`;
    });

    const near = go(t, 8.2, 9) - go(t, 12.5, 13.4);
    punch.current.style.transform = `translate(${mix(0, 6, near)}px, ${mix(0, 14, near)}px) scale(${mix(1, 0.86, near)})`;
    PARTS.forEach((p, n) => { const end = PARTS[n + 1]?.from ?? END; bars.current[n].style.transform = `scaleX(${part(t, p.from, end).toFixed(3)})`; });

    const s = clock.current; const nextStep = stepAt(t); const nextScene = partAt(t);
    if (nextStep !== s.step) { s.step = nextStep; setStep(nextStep); }
    if (nextScene !== s.scene) { s.scene = nextScene; setScene(nextScene); }
  }

  useLayoutEffect(() => {
    const fit = () => box.current?.style.setProperty('--k', box.current.clientWidth / W);
    fit();
    const size = new ResizeObserver(fit); size.observe(box.current);
    if (calm()) { clock.current.t = PARTS[2].rest; pintar(PARTS[2].rest); return () => size.disconnect(); }
    let frame = 0; let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const s = clock.current;
      if (!hold.current) {
        s.t += dt;
        if (s.t >= END) { s.t -= END; setCast((n) => (n + 1) % CASTS.length); }
        pintar(s.t);
      }
      frame = requestAnimationFrame(tick);
    };
    const run = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    pintar(clock.current.t);
    const seen = new IntersectionObserver((list) => (list.at(-1).isIntersecting ? run() : stop()), { rootMargin: '60px' }); // fuera de pantalla descansa; cuenta el último aviso
    seen.observe(box.current);
    return () => { stop(); seen.disconnect(); size.disconnect(); };
  }, []);

  // Las miradas siguen al dedo o al mouse por toda la portada.
  useEffect(() => {
    const look = (e) => {
      const r = box.current.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2); const dy = e.clientY - (r.top + r.height / 2);
      const k = 1 / Math.max(160, Math.hypot(dx, dy));
      box.current.style.setProperty('--gx', (dx * k).toFixed(2)); box.current.style.setProperty('--gy', (dy * k).toFixed(2));
    };
    window.addEventListener('pointermove', look, { passive: true }); window.addEventListener('pointerdown', look, { passive: true });
    return () => { window.removeEventListener('pointermove', look); window.removeEventListener('pointerdown', look); };
  }, []);

  function jump(n) {
    const t = calm() || paused ? PARTS[n].rest : PARTS[n].from;
    clock.current.t = t; pintar(t);
  }
  const hop = (e) => !calm() && e.currentTarget.firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.16, .8)', offset: 0.18 }, { transform: 'translateY(-34px) scale(.92, 1.12) rotate(-9deg)', offset: 0.45 }, { transform: 'scale(1.1, .88)', offset: 0.75 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' });

  const fresh = step === 'pregunta' || step === 'cierre';
  const done = !fresh && step !== 'elegida';
  const open = done && step !== 'bien' && step !== 'dormida';
  const chosen = step === 'cambia' || step === 'cierre';
  const team = CASTS[cast];
  const question = <Question picked={!fresh} ok={done} />;
  return <div className="show">
    <div className="show-box" ref={box}>
      <div className="show-stage" aria-hidden="true">
        {SPOTS.map((_, n) => <span key={n} ref={(el) => { heads.current[n] = el; }} className="show-head" style={{ zIndex: 1 }} onPointerDown={hop}><span><Avatar avatarKey={team[n]} size={124} bare /></span></span>)}
        <div className="show-phone" ref={phone}>
          <div className="show-screen">
            <div className="show-track" ref={track}>
              {question}
              <div className="show-page">
                <h4 className="is-center">Medallas</h4>
                <div className="show-medal" style={{ left: MEDAL.x - 10 - MEDAL.size / 2, top: MEDAL.y - 10 - MEDAL.size / 2, width: MEDAL.size, height: MEDAL.size }}>
                  <svg ref={rays} viewBox="-100 -100 200 200" className="show-rays">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -78V-96" transform={`rotate(${i * 30})`} stroke={['#ffc800', '#1cb0f6', '#ff4b4b'][i % 3]} strokeWidth="8" strokeLinecap="round" />)}</svg>
                  <span ref={nap}><Medal id="curious" size={MEDAL.size} off progress={1} /></span>
                  <span ref={awake}><Medal id="curious" size={MEDAL.size} /></span>
                </div>
                <p className="show-name">Mente curiosa</p>
                <div className="show-foot"><span className={`btn btn-wide ${open ? '' : 'btn-gold'}`}>{open ? 'Ponérmela' : 'Despertarla'}</span></div>
              </div>
              <div className="show-page is-profile">
                <div className="show-hero" />
                <div className="show-face" ref={face}>
                  <Avatar avatarKey={chosen ? team[1] : 'owl'} avatarBg={chosen ? '#FFD166' : '#8ED081'} size={136} />
                  <span ref={ring} className="show-ring" />
                  <span ref={pin} className="show-pin"><Medal id="curious" size={PIN.size} /></span>
                </div>
                <p className="show-name">Tu perfil</p>
                <p className="show-pick">Elige tu avatar</p>
                <div className="show-grid">{[0, 1, 2, 3, 4, 5].map((n) => <span key={n} className={chosen && n === 1 ? 'is-on' : ''}><Avatar avatarKey={team[n]} avatarBg={TINTS[n]} size={54} /></span>)}</div>
              </div>
              {question}
            </div>
            <i className="show-finger" ref={finger} />
          </div>
        </div>
        <span className="show-xp" ref={xp}>+XP</span>
        <div className="show-punch" ref={punch}><Mascot clip={ACTS[step]} outfit={null} pace="once" /></div>
        <div className="show-fly" ref={fly} style={{ width: MEDAL.size, height: MEDAL.size }}><div className="medal-coin" ref={coin}><div><Medal id="curious" size="100%" still /></div><div className="is-flip"><MedalBack id="curious" size="100%" /></div></div></div>
      </div>
    </div>
    <div className="show-parts">
      {PARTS.map((p, n) => <button type="button" key={p.text} aria-pressed={scene === n} onClick={() => jump(n)}><i><b ref={(el) => { bars.current[n] = el; }} /></i>{p.text}</button>)}
      {!calm() && <button type="button" className="show-pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Seguir la animación' : 'Pausar la animación'}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">{paused ? <path d="M8 5.500v13a1.200 1.200 0 0 0 1.800 1l10.400-6.500a1.200 1.200 0 0 0 0-2L9.800 4.500a1.200 1.200 0 0 0-1.800 1Z" /> : <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" />}</svg>
      </button>}
    </div>
  </div>;
}

function Question({ picked, ok }) {
  return <div className="show-page">
    <div className="show-top"><Icon name="close" size={18} /><div className="progress sm"><i style={{ width: ok ? '72%' : '46%' }} /></div><Icon name="heart" size={20} /><b>5</b></div>
    <h4>Elige la respuesta correcta</h4>
    <p className="show-ask">¿Cuánto es 7 × 8?</p>
    <div className="show-choices">{['54', '56', '63'].map((x, i) => <span key={x} className={`choice ${i === 1 && picked ? (ok ? 'is-correct' : 'is-selected') : ''}`}><span className="choice-key">{i + 1}</span>{x}</span>)}</div>
    <div className={`show-foot ${ok ? 'is-correct' : ''}`}>{ok && <strong><Icon name="check" size={22} /> ¡Muy bien!</strong>}<span className={`btn btn-wide ${picked ? '' : 'is-off'}`}>{ok ? 'Continuar' : 'Comprobar'}</span></div>
  </div>;
}
