import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon';
import { FILMS } from './films';

// La versión del video que mejor llena la ventana; cerca del límite se queda con la que ya estaba.
const pick = (cuts, now) => {
  const shape = window.innerWidth / window.innerHeight;
  const n = cuts.findIndex((c) => shape < c.upTo), k = cuts.indexOf(now);
  return k >= 0 && shape < now.upTo * 1.04 && shape > (cuts[k - 1]?.upTo || 0) * 0.96 ? now : cuts[n];
};

// Video de bienvenida de un curso, a pantalla completa: vertical en el celular y horizontal en la computadora.
// Si el navegador no deja sonar sin un toque, arranca en silencio con subtítulos y el botón del sonido a la vista.
export default function CourseWelcome({ id, sound, onClose, onFail = onClose }) {
  const film = FILMS[id];
  const [cut, setCut] = useState(() => pick(film.cuts));
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches); // no se mueve solo: espera al botón
  const [mode, setMode] = useState(still ? 'wait' : 'play'); // wait: falta un toque · play · end
  const [quiet, setQuiet] = useState(!sound);
  const [line, setLine] = useState('');
  const [step, setStep] = useState(0); // 1: el botón final ya responde · 2: ya se ve
  const root = useRef(null);
  const video = useRef(null);
  const resume = useRef(null); // al cambiar de versión: por dónde iba
  const alive = useRef(true);

  async function start() {
    const v = video.current;
    setMode('play');
    try { await v.play(); } catch (error) {
      if (!alive.current || error?.name === 'AbortError') return;
      if (v.muted) { setMode('wait'); return; }
      v.muted = true; setQuiet(true);
      v.play().catch((e) => { if (alive.current && e?.name !== 'AbortError') setMode('wait'); });
    }
  }
  function toggleSound() {
    const v = video.current;
    v.muted = !quiet; setQuiet(!quiet);
    if (quiet && v.currentTime < 9) v.currentTime = 0; // con sonido se cuenta desde el principio
    if (quiet && v.paused && mode !== 'end') start();
  }
  function again() { video.current.currentTime = 0; setStep(0); start(); }

  useEffect(() => {
    alive.current = true;
    const v = video.current;
    v.muted = !sound;
    root.current.focus({ preventScroll: true });
    if (!still) start();
    // Al salir de la app se detiene y al volver sigue donde iba.
    const hide = () => { if (document.hidden) v.pause(); else if (!v.ended && v.currentTime > 0) v.play().catch(() => {}); };
    document.addEventListener('visibilitychange', hide);

    // Si giran el celular o cambian el tamaño de la ventana, sigue por donde iba con la versión que mejor la llena.
    const fit = () => setCut((now) => {
      const next = pick(film.cuts, now);
      if (next !== now && !resume.current) resume.current = { t: v.currentTime, on: !v.paused && !v.ended };
      return next;
    });
    window.addEventListener('resize', fit);

    // Subtítulos y botón, con el reloj del video.
    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (resume.current) return;
      const t = v.currentTime;
      setLine(film.lines.find(([a, b]) => t >= a && t < b)?.[2] || '');
      setStep(t >= film.show ? 2 : t >= film.ready ? 1 : 0);
    };
    tick();
    return () => { alive.current = false; cancelAnimationFrame(frame); document.removeEventListener('visibilitychange', hide); window.removeEventListener('resize', fit); v.pause(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function loaded() {
    const back = resume.current;
    if (!back) return;
    resume.current = null;
    video.current.currentTime = back.t;
    if (back.on) start();
  }

  const [left, top, width, height] = cut.at, [w, h] = cut.full, [sw, sh] = cut.safe;
  return <div className="wel" role="dialog" aria-modal="true" aria-label={film.title} tabIndex={-1} ref={root} onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}>
    <div className="wel-film" style={{ '--ratio': w / h, '--by-w': w / sw, '--by-h': w / sh, '--btn': width }} onClick={quiet && mode === 'play' ? toggleSound : undefined}>
      <video ref={video} src={cut.src} preload="auto" playsInline disablePictureInPicture disableRemotePlayback onLoadedMetadata={loaded} onEnded={() => { setMode('end'); setStep(2); }} onError={onFail} />
      {step > 0 && <button type="button" className={`btn wel-go ${step > 1 ? 'is-on' : ''}`} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} onClick={onClose}>¡{film.end}!</button>}
    </div>
    {mode === 'wait' && <button type="button" className="wel-play" onClick={start} aria-label="Ver el video"><Icon name="play" size={44} /></button>}
    <div className="wel-top">
      <button type="button" className={`wel-chip ${quiet && mode === 'play' ? 'is-ask' : ''}`} onClick={toggleSound} aria-label={quiet ? 'Activar el sonido' : 'Silenciar'}><Icon name={quiet ? 'mute' : 'volume'} size={22} />{quiet && mode === 'play' && <span>Activar sonido</span>}</button>
      {mode !== 'end' && <button type="button" className="wel-chip" onClick={onClose}>Saltar</button>}
    </div>
    <div className="wel-low">
      {quiet && line && mode === 'play' && <p key={line}>{line}</p>}
      {mode === 'end' && <button type="button" className="wel-chip" onClick={again}><Icon name="reset" size={20} />Ver otra vez</button>}
    </div>
  </div>;
}
