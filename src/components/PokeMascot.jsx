import { useEffect, useState } from 'react';
import Mascot from './Mascot';
import { CLIPS } from '../mascot/clips';

const PHRASES = ['¡Tú puedes!', '¡Vamos, una lección más!', 'Un abrazo y seguimos', '¡Hoy toca repasar!', 'Paso a paso se llega', '¡Qué bueno verte!'];
const REACTIONS = { sleep: 'sleepPoke', toyNap: 'toyNapPoke' };
const reactionOf = (clip) => REACTIONS[clip] || (CLIPS[clip].cast === 'toy' ? 'toyHop' : 'hop');

// Mascota que reacciona y dice algo al tocarla.
export default function PokeMascot({ clip, className = '', label = 'Saludar a la mascota', phrases = PHRASES }) {
  const [count, setCount] = useState(0);
  const [says, setSays] = useState(false);
  const [acting, setActing] = useState(false);
  const reaction = reactionOf(clip);
  useEffect(() => {
    if (!count) return undefined;
    setSays(true);
    setActing(true);
    const a = setTimeout(() => setActing(false), CLIPS[reaction].dur * 1000 - 60);
    const b = setTimeout(() => setSays(false), 2400);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [count, reaction]);
  return <button type="button" className={`poke ${className}`} aria-label={label} onClick={() => setCount((n) => n + 1)}>
    {says && <span className="poke-says" key={count} role="status">{phrases[(count + clip.length) % phrases.length]}</span>}
    <Mascot clip={acting ? reaction : clip} box={CLIPS[clip].box} />
  </button>;
}
