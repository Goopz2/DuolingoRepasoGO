import { useEffect, useRef, useState } from 'react';
import { cue, haptic, playSound } from '../utils/audio';
import { Prize, prizeName } from '../features/shop/LevelPath';
import { rewardAt } from '../features/shop/catalog';
import { paint, T } from '../features/levelup/scene';
import { canvas } from '../features/levelup/patch';
import { framing, lens } from '../features/levelup/view';

// Escena de nivel nuevo: Punch junta energía, la moneda llena la barra, estalla y él sale volando con el número nuevo.
// El dibujo está en features/levelup/scene.js; aquí van el reloj, la música y el premio.
const PANEL_AT = 6.55; // cuando entra el premio
const LANDING = T.vuelve - 0.06; // a dónde salta si la persona toca la pantalla
const CALM_AT = 8.2; // cuadro fijo para quien pidió menos movimiento
const WAIT_MS = 900; // lo más que se espera a la música

export default function LevelUp({ level, from = level - 1, sound, onClaim, onClose }) {
  const [shown, setShown] = useState(false);
  const svg = useRef(null);
  const panel = useRef(null);
  const button = useRef(null);
  const film = useRef(null);
  const reward = rewardAt(level);

  useEffect(() => {
    const box = svg.current;
    const draw = canvas(box);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const me = { t: 0, lite: false, music: null };
    film.current = me;
    let view;
    let frame = 0;
    let last = 0;
    let slow = 0;
    let over = false;

    const show = () => {
      const v = lens(view, me.t, me.lite);
      box.setAttribute('viewBox', [v.x, v.y, v.w, v.h].map((n) => n.toFixed(1)).join(' '));
      draw(paint(me.t, v, { from, to: level }));
    };
    const measure = () => {
      const { clientWidth: w, clientHeight: h } = box.parentNode;
      view = framing(w, h, panel.current.offsetHeight, w > h && h <= 520);
      show();
    };
    const finish = () => { if (over) return; over = true; setShown(true); setTimeout(() => button.current?.focus({ preventScroll: true }), 600); };
    const step = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const before = me.t;
      me.t += dt;
      const { music } = me;
      if (music && !music.paused && !music.ended && music.currentTime > 0.05) { // la imagen sigue a la música
        const gap = music.currentTime - me.t;
        if (Math.abs(gap) < 1) me.t += Math.abs(gap) > 0.2 ? gap : gap * (1 - Math.exp(-dt * 12));
      }
      if (before < T.golpe && me.t >= T.golpe) haptic('correct');
      if (me.t >= PANEL_AT) finish();
      slow += dt > 0.03 ? 1 : slow > 0 ? -0.5 : 0; // si el equipo no alcanza, se quitan los brillos difuminados
      if (slow > 6) me.lite = true;
      show();
      frame = requestAnimationFrame(step);
    };
    const start = () => {
      if (film.current !== me || frame) return;
      if (me.music) { me.music.currentTime = 0; me.music.play().catch(() => {}); }
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    if (calm) { me.t = CALM_AT; measure(); playSound('complete', sound); finish(); } else {
      measure();
      me.music = cue('level', sound);
      Promise.race([me.music?.ready, new Promise((ok) => { setTimeout(ok, me.music ? WAIT_MS : 0); })]).then(start);
    }
    const sizes = new ResizeObserver(measure);
    sizes.observe(box.parentNode);
    return () => { film.current = null; cancelAnimationFrame(frame); sizes.disconnect(); me.music?.pause(); };
  }, [level, from, sound]);

  // Un toque adelanta la escena hasta que Punch vuelve volando
  const skip = () => {
    const me = film.current;
    if (!me || me.t >= LANDING) return;
    me.t = LANDING;
    if (me.music && !me.music.paused) me.music.currentTime = LANDING;
  };

  return <div className="lvl" role="dialog" aria-modal="true" aria-label={`Subiste al nivel ${level}`} onClick={skip}>
    <svg ref={svg} className="lvl-film" aria-hidden="true" preserveAspectRatio="xMidYMid slice" />
    <div ref={panel} className={`lvl-info ${shown ? 'is-in' : ''}`}>
      <h2>¡Subiste de nivel!</h2>
      <div className="lvl-prize"><Prize reward={reward} size={64} /><span>{prizeName(reward)}</span></div>
      <button ref={button} type="button" className="btn btn-white btn-wide" onClick={(e) => { e.stopPropagation(); onClaim(); onClose(); }}>Reclamar recompensa</button>
    </div>
  </div>;
}
