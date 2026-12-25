import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Mascot from './Mascot';
import { casting, isNap } from '../mascot/cast';
import { reply } from '../mascot/play';
import { haptic } from '../utils/audio';

const HOLD = 480; // milisegundos para que cuente como abrazo
const NAP_WORDS = ['Zzz… cinco minutos más', 'Zzz… ¿ya es hora?', 'Zzz… soñaba con plátanos'];
const NAP_POKE = { sleep: 'sleepPoke', toyNap: 'toyNapPoke' };

// Punch con vida propia: hace una sola cosa, la que pega con el momento, sigue el dedo con la mirada y reacciona según dónde lo toquen.
// scene: momento de la app (mascot/cast.js). elige una actuación distinta cada vez. clip: una actuación fija. toy: que actúe el peluche.
// label: lo vuelve un botón para el teclado y el lector de pantalla; sin label es solo un adorno que también se puede tocar.
export default function Punch({ scene, clip, toy, outfit, className = '', box, label, phrases, quiet = false, pace }) {
  const cast = useMemo(() => casting(scene, clip, toy), [scene, clip, toy]);
  const stage = useRef(null);
  const press = useRef(null);
  const bubble = useRef(null);
  const taps = useRef({ n: 0, at: 0 });
  const [says, setSays] = useState(null);

  useEffect(() => {
    if (!says) return undefined;
    const close = () => setSays(null);
    const timer = setTimeout(close, 2300);
    window.addEventListener('scroll', close, { passive: true, capture: true });
    return () => { clearTimeout(timer); window.removeEventListener('scroll', close, { capture: true }); };
  }, [says]);
  useEffect(() => () => clearTimeout(press.current?.timer), []);
  // El globo no se sale de la pantalla: si se corre a un lado, la puntita sigue señalando a la mascota
  useLayoutEffect(() => {
    const b = bubble.current;
    if (!b) return;
    const half = b.offsetWidth / 2;
    const x = Math.min(window.innerWidth - half - 8, Math.max(half + 8, says.x));
    b.style.left = `${x}px`;
    b.style.setProperty('--tail', `${Math.max(16 - half, Math.min(half - 16, says.x - x))}px`);
  }, [says]);

  const speak = (text) => {
    if (quiet) return;
    const r = stage.current.svg.getBoundingClientRect();
    setSays((old) => ({ text, id: (old?.id || 0) + 1, x: r.left + r.width / 2, y: Math.max(64, stage.current.headTop()) }));
  };
  const act = (zone, x, y, hold = false) => {
    const s = stage.current;
    if (!s) return;
    const asleep = isNap(s.player.name);
    const now = performance.now();
    const t = taps.current;
    t.n = now - t.at < 1100 ? t.n + 1 : 1;
    t.at = now;
    const a = reply(zone, { toy: cast.toy, streak: t.n, phrases: phrases || (asleep ? NAP_WORDS : undefined) });
    if (asleep) a.clip = NAP_POKE[s.player.name];
    haptic('tap');
    s.react(a.clip, hold && !asleep);
    if (!asleep) s.burst(a.spark, s.point(x, y), hold ? 8 : 6);
    speak(a.text);
  };

  const down = (e) => {
    if (e.button) return;
    const { clientX: x, clientY: y } = e;
    clearTimeout(press.current?.timer);
    press.current = { x, y, moved: 0, far: 0, t: performance.now(), timer: setTimeout(() => { if (press.current && press.current.moved < 14) { press.current.held = true; act('hold', x, y, true); } }, HOLD) };
  };
  const move = (e) => {
    const p = press.current;
    if (!p || p.held) return;
    const step = Math.hypot(e.clientX - (p.lx ?? p.x), e.clientY - (p.ly ?? p.y));
    p.lx = e.clientX;
    p.ly = e.clientY;
    p.moved += step;
    // Acariciar: pasar el dedo por la cabeza sin soltar
    if (['head', 'cheek', 'nose', 'ear'].includes(stage.current?.partAt(e.clientX, e.clientY))) p.far += step;
    if (p.far > 90 && !p.stroking) { p.stroking = true; clearTimeout(p.timer); act('stroke', e.clientX, e.clientY, true); }
  };
  const up = (e) => {
    const p = press.current;
    press.current = null;
    if (!p) return;
    clearTimeout(p.timer);
    if (p.held || p.stroking) { stage.current?.release(); return; }
    // Si el dedo se fue (desplazó la página), no cuenta como toque
    if (e.type === 'pointerup' && p.moved < 14) act(stage.current?.partAt(p.x, p.y) || 'air', p.x, p.y);
  };
  const key = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    if (e.repeat) return;
    const r = stage.current.svg.getBoundingClientRect();
    act(['nose', 'hand', 'belly', 'head', 'foot', 'cheek'][Math.floor(Math.random() * 6)], r.left + r.width / 2, r.top + r.height / 2);
  };

  return <>
    <Mascot
      stageRef={stage} alive pace={pace} clip={cast.clip} outfit={outfit} box={box || cast.box}
      className={`is-live ${className}`} button={label}
      onMouseDown={(e) => e.preventDefault()} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up} onKeyDown={label ? key : undefined}
      onClick={label ? undefined : (e) => e.stopPropagation()} onContextMenu={(e) => e.preventDefault()}
    />
    {says && createPortal(<span className="punch-says" key={says.id} ref={bubble} role="status" style={{ left: says.x, top: says.y }}>{says.text}</span>, document.body)}
  </>;
}
