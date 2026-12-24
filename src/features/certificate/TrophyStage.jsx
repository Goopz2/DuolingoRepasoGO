import { useEffect, useMemo, useRef } from 'react';
import { playSound } from '../../utils/audio';
import { praise } from './praise';
import TrophyArt from './TrophyArt';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TINTS = ['#FFC800', '#fff', '#FFE27A'];

// Entrega del trofeo: sube el pedestal, cae Punch de oro y pasa el brillo.
// La capa ondea y las estrellas titilan. Se puede tocar (salta y suelta chispas) e inclinar con el dedo o el mouse.
export default function TrophyStage({ course, sound, onNext, onClose }) {
  const stage = useRef(null); const title = useRef(null); const taps = useRef(0);
  const bits = useMemo(() => Array.from({ length: 20 }, (_, i) => { // confeti en abanico, repartido con el ángulo áureo
    const a = (i * 2.39996) % (Math.PI * 2); const far = 34 + ((i * 53) % 37);
    return { '--x': `${Math.round(Math.cos(a) * far)}vmin`, '--y': `${Math.round(Math.sin(a) * far * 0.8 - 26)}vmin`, '--r': `${(i * 97) % 720}deg`, '--d': `${((i * 7) % 11) * 0.012}s`, '--c': TINTS[i % 3] };
  }), []);

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    const t = setTimeout(() => playSound('complete', sound), calm() ? 0 : 640); // suena al aterrizar
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function tilt(e) {
    if (calm()) return;
    const r = stage.current.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (r.width / 2))); const y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (r.height / 2)));
    stage.current.style.setProperty('--ry', `${(x * 13).toFixed(1)}deg`); stage.current.style.setProperty('--rx', `${(-y * 7).toFixed(1)}deg`);
  }
  const level = () => { stage.current?.style.setProperty('--ry', '0deg'); stage.current?.style.setProperty('--rx', '0deg'); };

  function poke() {
    playSound('tap', sound); taps.current += 1;
    if (calm()) return;
    const spin = taps.current % 3 === 0; // cada tercer toque da una vuelta completa
    const jump = [{ transform: 'none', easing: 'ease-out' }, { transform: 'scale(1.08, .9)', offset: 0.16, easing: 'cubic-bezier(.2,.8,.4,1)' }, { transform: `translateY(-230px) ${spin ? 'scale(-.98, 1.05)' : 'scale(.96, 1.05)'}`, offset: 0.48, easing: 'cubic-bezier(.6,0,.8,.4)' }, { transform: 'scale(1.09, .91)', offset: 0.78, easing: 'ease-out' }, { transform: 'none' }];
    stage.current.querySelector('.tr-statue')?.animate(jump, { duration: spin ? 760 : 620 });
    stage.current.querySelector('.tr-cape')?.animate([{ transform: 'none' }, { transform: 'scale(1.16, .9)', offset: 0.45 }, { transform: 'scale(.97, 1.03)', offset: 0.8 }, { transform: 'none' }], { duration: 900, easing: 'ease-in-out' }); // la capa se infla al saltar
    for (let i = 0; i < 6; i += 1) {
      const s = document.createElement('i'); s.className = 'tro-spark'; stage.current.append(s);
      const a = (i / 6) * Math.PI * 2 + taps.current; const far = 24 + (i % 3) * 9;
      s.animate([{ transform: 'translate(-50%, -50%) scale(.2)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * far}vmin), calc(-50% + ${Math.sin(a) * far}vmin)) scale(1) rotate(90deg)`, opacity: 1, offset: 0.6 }, { transform: `translate(calc(-50% + ${Math.cos(a) * far * 1.15}vmin), calc(-50% + ${Math.sin(a) * far * 1.15 + 4}vmin)) scale(0) rotate(160deg)`, opacity: 0 }], { duration: 760, easing: 'cubic-bezier(.15,.7,.3,1)' }).onfinish = () => s.remove();
    }
  }

  return <div className="tro" role="dialog" aria-modal="true" aria-labelledby="tro-title" onPointerMove={tilt} onPointerLeave={level} onPointerUp={(e) => e.pointerType !== 'mouse' && level()}>
    <header className="tro-head">
      <h1 id="tro-title" ref={title} tabIndex={-1}>¡Conquistaste {course.shortName}!</h1>
      <p>{praise(course.id)}</p>
    </header>
    <button type="button" ref={stage} className="tro-stage" onClick={poke} aria-label={`Trofeo de ${course.shortName}. Tócalo para que salte`}>
      <span className="tro-bits" aria-hidden="true">{bits.map((style, i) => <i key={i} style={style} />)}</span>
      <span className="tro-tilt"><TrophyArt course={course} live sky /></span>
    </button>
    <footer className="tro-foot">
      <button type="button" className="btn btn-white" onClick={onNext}>Ver mi certificado</button>
      {onClose && <button type="button" className="tro-skip" onClick={onClose}>Cerrar</button>}
    </footer>
  </div>;
}
