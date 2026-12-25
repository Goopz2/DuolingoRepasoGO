import { useEffect, useRef, useState } from 'react';
import { haptic, playSound } from '../utils/audio';
import Mascot from './Mascot';
import { Prize, prizeName } from '../features/shop/LevelPath';
import { rewardAt } from '../features/shop/catalog';

// Escena de nivel nuevo: el peluche sale volando entre las nubes, Punch salta a buscarlo
// y el abrazo dispara el estallido de luz. La actuación está en mascot/clips.js (levelup y triumph);
// el cielo, las monedas y los textos, en styles/celebrate.css.
const BURST_MS = 2460;
const SOUND_MS = 1850; // la música arranca antes: su primer golpe cae en el estallido y el más fuerte en el número
const END_MS = 4350;

const COINS = [[-38, 62, 0], [-10, 70, 0.04], [18, 66, 0.08], [44, 58, 0.14], [-48, 50, 0.26]];
const SPARKS = [[-46, -30, 18, 0], [44, -38, 24, 0.5], [-38, 26, 14, 1.1]];

function Star(props) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="currentColor" /></svg>;
}
function Coin() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="26" r="21" fill="#e5a400" /><circle cx="24" cy="22" r="21" fill="#ffc800" /><circle cx="24" cy="22" r="15" fill="#ffe27a" /><path d="M24 11l3.4 7 7.6 1-5.6 5.3 1.4 7.6-6.8-3.7-6.8 3.7 1.4-7.6-5.6-5.3 7.6-1z" fill="#fff" /></svg>;
}
function Cloud({ className, style }) {
  return <svg className={`lvl-cloud ${className}`} style={style} viewBox="0 0 300 140" aria-hidden="true">
    <path d="M40 130C10 130 0 108 8 92C14 78 30 74 40 78C42 44 78 28 106 44C122 10 178 4 198 42C226 30 258 50 256 80C284 80 300 100 290 118C286 126 276 130 262 130Z" fill="var(--c)" />
    <path d="M40 130C10 130 0 108 8 92C30 112 70 104 92 96C128 120 176 112 206 98C236 112 270 112 290 100C296 118 284 130 262 130Z" fill="var(--sh)" />
  </svg>;
}

export default function LevelUp({ level, sound, onClaim, onClose }) {
  const [skipped, setSkipped] = useState(false);
  const buttonRef = useRef(null);
  const reward = rewardAt(level);

  useEffect(() => {
    playSound('tap', sound);
    const music = setTimeout(() => playSound('complete', sound), SOUND_MS);
    const burst = setTimeout(() => haptic('correct'), BURST_MS);
    const end = setTimeout(() => buttonRef.current?.focus({ preventScroll: true }), END_MS);
    return () => { clearTimeout(music); clearTimeout(burst); clearTimeout(end); };
  }, [sound]);

  return <div className={`lvl ${skipped ? 'is-skipped' : ''}`} role="dialog" aria-modal="true" aria-label={`Subiste al nivel ${level}`} onClick={() => setSkipped(true)}>
    <div className="lvl-stars" aria-hidden="true" />
    <div className="lvl-stage" aria-hidden="true">
      <div className="lvl-rays" />
      <Cloud className="is-far" style={{ '--x': '-46%', '--y': '8%', '--w': '62%' }} />
      <Cloud className="is-far" style={{ '--x': '52%', '--y': '-14%', '--w': '50%' }} />
      <div className="lvl-flash" />
      <div className="lvl-ring" />
      <div className="lvl-coins">{COINS.map(([x, h, d], i) => <span key={i} style={{ '--x': `${x}vmin`, '--h': `-${h}vh`, '--d': `${d}s` }}><i><Coin /></i></span>)}</div>
      <div className="lvl-cast">
        <Cloud className="is-floor" />
        <Mascot clip={skipped ? 'proud' : 'levelup'} pace="once" />
        {SPARKS.map(([x, y, size, d], i) => <Star key={i} className="lvl-spark" style={{ left: `${50 + x}%`, top: `${55 + y}%`, width: size, '--d': `${d}s` }} />)}
      </div>
      <Cloud className="is-near" style={{ '--x': '-42%', '--y': '-12%', '--w': '62%' }} />
      <Cloud className="is-near" style={{ '--x': '46%', '--y': '-10%', '--w': '66%', '--d': '.08s' }} />
    </div>
    <div className="lvl-info">
      <small>Subiste de nivel</small>
      <div className="lvl-num"><b className="is-old">{level - 1}</b><b className="is-new">{level}</b></div>
      <div className="lvl-swap">
        <div className="lvl-bar" aria-hidden="true"><span>{level - 1}</span><div><i /></div><span>{level}</span></div>
        <div className="lvl-prize"><Prize reward={reward} size={84} /><span>{prizeName(reward)}</span></div>
      </div>
      <button ref={buttonRef} type="button" className="btn btn-white btn-wide" onClick={(e) => { e.stopPropagation(); onClaim(); onClose(); }}>Reclamar recompensa</button>
    </div>
  </div>;
}
