import { useEffect, useState } from 'react';

const PHRASES = ['¡Tú puedes!', '¡Vamos, una lección más!', 'Un abrazo y seguimos', '¡Hoy toca repasar!', 'Paso a paso se llega', '¡Qué bueno verte!'];

// Mascota que salta y dice algo al tocarla.
export default function PokeMascot({ src, className = '', label = 'Saludar a la mascota', phrases = PHRASES }) {
  const [poke, setPoke] = useState(0);
  useEffect(() => {
    if (!poke) return undefined;
    const t = setTimeout(() => setPoke(0), 2400);
    return () => clearTimeout(t);
  }, [poke]);
  return <button type="button" className={`poke ${className}`} aria-label={label} onClick={() => setPoke((n) => n + 1)}>
    {poke > 0 && <span className="poke-says" key={`s${poke}`} role="status">{phrases[(poke + src.length) % phrases.length]}</span>}
    <img key={poke} className={poke ? 'is-poked' : ''} src={src} alt="" />
  </button>;
}
