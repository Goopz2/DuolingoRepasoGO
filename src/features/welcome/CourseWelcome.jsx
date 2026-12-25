import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon';
import { FILMS } from './films';

// Video de bienvenida de un curso, a pantalla completa: vertical en el celular y horizontal en la computadora.
// Si el navegador no deja sonar sin un toque, arranca en silencio con subtítulos y el botón del sonido a la vista.
export default function CourseWelcome({ id, sound, onClose, onFail = onClose }) {
  const film = FILMS[id];
  const [cut] = useState(() => (window.innerHeight > window.innerWidth * 1.1 ? film.tall : film.wide));
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches); // no se mueve solo: espera al botón
  const [mode, setMode] = useState(still ? 'wait' : 'play'); // wait: falta un toque · play · end
  const [quiet, setQuiet] = useState(!sound);
  const [line, setLine] = useState('');
  const [step, setStep] = useState(0); // 1: el botón final ya responde · 2: ya se ve
  const root = useRef(null);
  const video = useRef(null);
  const box = useRef(null);
  const edges = useRef([]);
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

    // Si la pantalla no tiene la forma del video, el borde de cada cuadro se alarga hasta llenarla. Aquí también van subtítulos y botón, con el reloj del video.
    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      const t = v.currentTime;
      setLine(film.lines.find(([a, b]) => t >= a && t < b)?.[2] || '');
      setStep(t >= film.show ? 2 : t >= film.ready ? 1 : 0);
      if (v.readyState < 2) return;
      const { left: x, top: y, height: h0 } = box.current.getBoundingClientRect(), tall = root.current.getBoundingClientRect().height;
      const side = x > 1;
      if (!side && y < 1) return; // ya llena la pantalla
      const W = v.videoWidth, H = v.videoHeight, sy = Math.max(0, -y / h0) * H, sh = Math.min(1, tall / h0) * H;
      edges.current.forEach((c, n) => {
        const w = side ? 1 : 180, h = side ? 180 : 1;
        if (c.width !== w || c.height !== h) { c.width = w; c.height = h; c.className = side ? 'is-side' : ''; }
        const from = (size) => (n ? size - 4 : 2);
        c.getContext('2d').drawImage(v, side ? from(W) : 0, side ? sy : from(H), side ? 2 : W, side ? sh : 2, 0, 0, w, h);
      });
    };
    tick();
    return () => { alive.current = false; cancelAnimationFrame(frame); document.removeEventListener('visibilitychange', hide); v.pause(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [left, top, width, height] = cut.at;
  return <div className={`wel ${cut === film.tall ? 'is-tall' : 'is-wide'}`} role="dialog" aria-modal="true" aria-label={film.title} tabIndex={-1} ref={root} onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}>
    {[0, 1].map((n) => <canvas key={n} ref={(el) => { if (el) edges.current[n] = el; }} width="1" height="2" aria-hidden="true" />)}
    <div className="wel-film" ref={box} style={{ '--ratio': cut.ratio, '--safe': cut.safe }} onClick={quiet && mode === 'play' ? toggleSound : undefined}>
      <video ref={video} src={cut.src} poster={mode === 'wait' && cut === film.wide ? film.poster : undefined} preload="auto" playsInline disablePictureInPicture disableRemotePlayback onEnded={() => { setMode('end'); setStep(2); }} onError={onFail} />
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
