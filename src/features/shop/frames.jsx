import { useId } from 'react';

// Marcos: rodean al avatar (círculo de radio 36 en un lienzo de 100). `back` va detrás y `front` delante.
// El movimiento está en styles/premium.css.
const around = (n, fn, from = 0) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${from + (i * 360) / n} 50 50)`}>{fn(i)}</g>);
const Ring = ({ r = 39, w = 6, ...p }) => <circle cx="50" cy="50" r={r} fill="none" strokeWidth={w} {...p} />;
const SPARK = 'M0-5C.6-1.2 1.2-.6 5 0 1.2.6.6 1.2 0 5-.6 1.2-1.2.6-5 0-1.2-.6-.6-1.2 0-5Z';
const Spark = ({ x, y, s = 1, fill = '#fff', d = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path className="fr-spark" style={{ animationDelay: `${d}s` }} d={SPARK} fill={fill} /></g>;
const Petal = ({ s = 1, c = '#ff9cc2' }) => <g transform={`scale(${s})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-4-3-4-8-1.5-9.5L0-8 1.5-9.5C4-8 4-3 0 0Z" fill={c} />)}<circle r="1.7" fill="#ffd84d" /></g>;
const twin = (node) => <>{node}<g transform="translate(100 0) scale(-1 1)">{node}</g></>;

const FRAMES = {
  gold: (u) => ({
    back: <><defs><linearGradient id={`${u}g`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff3b8" /><stop offset=".35" stopColor="#ffc93c" /><stop offset=".7" stopColor="#d99309" /><stop offset="1" stopColor="#ffe27a" /></linearGradient></defs><Ring w="8" stroke={`url(#${u}g)`} /><Ring r="43.5" w="1.2" stroke="#a96f05" /><Ring r="35.5" w="1.2" stroke="#a96f05" /><Ring className="fr-spin" w="5" stroke="#fff" strokeDasharray="14 231" strokeLinecap="round" opacity=".75" /></>,
    front: <>{twin(<g>{[[30, 91, -62], [20.5, 85, -42], [13, 77, -24], [8, 67, -8], [6, 56, 8]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 0C-7-3-9-10-5-15C1-12 3-6 0 0Z" fill="#ffc93c" /><path d="M0 0C5-5 5-11 1-15C-1-10-2-5 0 0Z" fill="#e5a11a" /></g>)}</g>)}
      <path d="M38 14L35-2L44 5L50-6L56 5L65-2L62 14Q50 9 38 14Z" fill="#ffc93c" stroke="#b87a08" strokeWidth="1" strokeLinejoin="round" /><circle cx="50" cy="6" r="2.2" fill="#ff4b4b" /><circle cx="42" cy="8" r="1.4" fill="#1cb0f6" /><circle cx="58" cy="8" r="1.4" fill="#1cb0f6" /><Spark x={65} y={-2} d={-0.6} /><Spark x={14} y={68} s={0.8} d={-1.4} /></>
  }),
  stars: () => ({
    back: <><Ring w="8" stroke="#1b2350" /><Ring r="39" w="1.4" stroke="#6f7fd8" strokeDasharray="2 4" /><Ring r="43.5" w="1" stroke="#4453a8" />{around(9, (i) => <circle cx="50" cy={11 + (i % 3) * 1.6 - 1.6} r={0.7 + (i % 2) * 0.4} fill="#fff" className="fr-blink" style={{ animationDelay: `${-i * 0.4}s` }} />)}</>,
    front: <><g className="fr-spin is-slow"><g transform="translate(50 10)"><circle r="8" fill="#ff9f43" /><path d="M0-8A8 8 0 0 1 0 8C3 3 3-3 0-8Z" fill="#e67e22" /><ellipse rx="13" ry="3.2" fill="none" stroke="#ffe0a3" strokeWidth="1.8" transform="rotate(-18)" /><path d="M-7.5-2.5A8 8 0 0 1 7-4Z" fill="#ff9f43" /></g><g transform="translate(86 68)"><circle r="5" fill="#7ad7ff" /><circle cx="-1.5" cy="-1" r="1.3" fill="#3aa6d8" /><circle cx="1.8" cy="1.8" r="1" fill="#3aa6d8" /></g></g><g className="fr-spin is-back"><g transform="translate(14 68) rotate(-120)"><path d="M0-9C4-5 4 1 3 5H-3C-4 1-4-5 0-9Z" fill="#fff" /><path d="M0-9C2.5-6.5 3-4.5 3-3H-3C-3-4.5-2.5-6.5 0-9Z" fill="#ff4b4b" /><circle cy="0" r="1.6" fill="#1cb0f6" /><path className="fr-flick" d="M-2 5L0 12L2 5Z" fill="#ffc800" /></g></g></>
  }),
  neon: () => ({
    back: <><Ring w="9" stroke="#0a1030" /><Ring className="fr-glow" r="41.5" w="2.2" stroke="#2bf0ff" style={{ '--g': '#2bf0ff' }} /><Ring className="fr-glow" r="36.8" w="2.2" stroke="#ff4fd8" style={{ '--g': '#ff4fd8', animationDelay: '-1s' }} /><Ring className="fr-spin" r="41.5" w="2.6" stroke="#fff" strokeDasharray="18 70" strokeLinecap="round" /><Ring className="fr-spin is-back" r="36.8" w="2.6" stroke="#fff" strokeDasharray="12 65" strokeLinecap="round" /></>,
    front: around(4, (i) => <path d="M45 3H55L52 9H48Z" fill={i % 2 ? '#ff4fd8' : '#2bf0ff'} className="fr-blink" style={{ animationDelay: `${-i * 0.5}s` }} />, 45)
  }),
  rainbow: () => ({
    back: <g className="fr-spin is-slow">{['#ff4b4b', '#ff9600', '#ffd900', '#58cc02', '#1cb0f6', '#5b6cff', '#c65bff', '#ff5fa8'].map((c, i) => <path key={c} transform={`rotate(${i * 45} 50 50)`} d="M50 50L31.5 5.4A48.3 48.3 0 0 1 68.5 5.4Z" fill={c} />)}<circle cx="50" cy="50" r="44" fill="none" stroke="#fff" strokeWidth="1.5" opacity=".55" /></g>,
    front: <>{around(8, (i) => <path d="M50-2L54 4L50 10L46 4Z" fill="#fff" opacity=".92" className="fr-blink" style={{ animationDelay: `${-i * 0.25}s` }} />, 22.5)}<Spark x={86} y={16} s={1.5} d={-0.3} /><Spark x={12} y={82} s={1.3} d={-1.2} /></>
  }),
  fire: () => ({
    back: <>{around(18, (i) => <path className="fr-flame" style={{ animationDelay: `${-((i * 7) % 18) * 0.11}s` }} d="M41 16C39 7 47 4 48-9C54-1 61 5 59 16Z" fill="#ff4b2b" />)}{around(18, (i) => <path className="fr-flame" style={{ animationDelay: `${-((i * 5) % 18) * 0.13}s` }} d="M43 16C42 10 48 7 49-2C54 5 58 9 57 16Z" fill="#ff9600" />, 10)}{around(14, (i) => <path className="fr-flame" style={{ animationDelay: `${-((i * 3) % 14) * 0.15}s` }} d="M45 16C44 11 49 9 50 4C53 8 56 11 55 16Z" fill="#ffe14d" />, 4)}<Ring r="37" w="4" stroke="#fff3b0" /></>,
    front: Array.from({ length: 6 }, (_, i) => <circle key={i} className="fr-ember" style={{ animationDelay: `${-i * 0.5}s`, '--dx': `${(i % 2 ? 1 : -1) * (4 + i)}px` }} cx={16 + i * 13} cy={i % 2 ? 16 : 22} r="1.5" fill="#ffd84d" />)
  }),
  sakura: () => ({
    back: <><Ring w="7" stroke="#ffd1e2" /><Ring r="42.5" w="1.2" stroke="#f08db4" /><Ring r="35.6" w="1.2" stroke="#f08db4" /></>,
    front: <><path d="M4 62C2 40 12 18 32 8C44 2 58 2 66 5" fill="none" stroke="#7a4a3a" strokeWidth="3.6" strokeLinecap="round" /><path d="M14 28L4 20M30 9L28-2M50 3L56-6" stroke="#7a4a3a" strokeWidth="2.2" strokeLinecap="round" />
      {[[5, 60, 0.9, '#ffb3d1'], [6, 44, 1.2, '#ff9cc2'], [4, 20, 0.95, '#ffc4db'], [15, 27, 1.35, '#ff8ab8'], [28, 0, 1, '#ffb3d1'], [34, 9, 1.4, '#ff9cc2'], [51, 4, 1.1, '#ffc4db'], [57, -5, 0.85, '#ff8ab8'], [67, 6, 1.15, '#ffb3d1']].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 31})`}><Petal s={s} c={c} /></g>)}
      {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${14 + i * 13} 6)`}><path className="fr-petal" style={{ animationDelay: `${-i * 0.95}s` }} d="M0 0C-3-1-4-5-1-7C3-6 3-2 0 0Z" fill="#ff9cc2" /></g>)}<g transform="translate(88 82)"><Petal s={1.3} c="#ff9cc2" /></g><g transform="translate(78 91) rotate(30)"><Petal s={0.9} c="#ffc4db" /></g></>
  }),
  storm: () => ({
    back: <><Ring w="8" stroke="#1c2a5e" /><Ring className="fr-glow" r="39" w="1.8" stroke="#8fd0ff" style={{ '--g': '#4aa8ff' }} /></>,
    front: <>{around(5, (i) => <g className="fr-zap" style={{ animationDelay: `${-i * 0.37}s` }}><path d="M36 12L44 5L47 11L55 2L58 9L66 6" fill="none" stroke="#4aa8ff" strokeWidth="5" strokeLinejoin="round" opacity=".35" /><path d="M36 12L44 5L47 11L55 2L58 9L66 6" fill="none" stroke="#e8f7ff" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" /></g>)}<path d="M56-9L41 10H49L45 24L61 4H52Z" fill="#ffd21f" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /></>
  }),
  wings: (u) => ({
    back: <><defs><linearGradient id={`${u}w`} x1="1" y1="0" x2="0" y2="0"><stop stopColor="#cfe4ff" /><stop offset="1" stopColor="#fff" /></linearGradient></defs>{twin(<g className="fr-wing"><path d="M22 44C4 36-10 16-14-8C-4-2 4 2 10 2C8-6 10-12 12-16C20-2 32 10 36 28Z" fill={`url(#${u}w)`} stroke="#9fc0ea" strokeWidth="1.2" strokeLinejoin="round" /><path d="M20 56C2 54-14 42-20 24C-10 28 0 30 8 28C16 34 22 42 24 50Z" fill={`url(#${u}w)`} stroke="#9fc0ea" strokeWidth="1.2" strokeLinejoin="round" /><path d="M20 68C6 70-8 64-14 52C-4 54 6 54 14 50C20 54 22 60 22 66Z" fill={`url(#${u}w)`} stroke="#9fc0ea" strokeWidth="1.2" strokeLinejoin="round" /></g>)}<Ring w="6" stroke="#ffd65c" /><Ring r="42" w="1" stroke="#c98f12" /><Ring r="36" w="1" stroke="#c98f12" /></>,
    front: <><ellipse className="fr-halo" cx="50" cy="1" rx="17" ry="4.6" fill="none" stroke="#ffe27a" strokeWidth="3.2" /><Spark x={80} y={14} d={-0.5} /><Spark x={20} y={88} d={-1.5} /></>
  }),
  portal: (u) => ({
    back: <><defs><radialGradient id={`${u}p`}><stop offset=".6" stopColor="#2a0a3f" /><stop offset=".82" stopColor="#d6246e" /><stop offset="1" stopColor="#ff5b3a" stopOpacity="0" /></radialGradient></defs><circle className="fr-pulse" cx="50" cy="50" r="53" fill={`url(#${u}p)`} /><g className="fr-spin">{around(6, () => <path d="M50 2C68 2 84 12 92 28C80 16 66 10 50 12Z" fill="#ff3d7f" opacity=".8" />)}</g><g className="fr-spin is-back">{around(5, () => <path d="M50 6C64 6 78 14 86 26C74 17 62 14 50 14Z" fill="#8b2bff" opacity=".75" />)}</g><Ring r="37.5" w="3" stroke="#ffd0e4" /></>,
    front: Array.from({ length: 8 }, (_, i) => <circle key={i} className="fr-ember" style={{ animationDelay: `${-i * 0.4}s`, '--dx': `${(i % 2 ? -1 : 1) * 8}px` }} cx={8 + i * 12} cy={i % 2 ? 84 : 20} r={1 + (i % 3) * 0.6} fill={i % 2 ? '#ff9ac0' : '#c99bff'} />)
  }),
  dragon: (u) => ({
    back: <><defs><linearGradient id={`${u}d`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#37d67a" /><stop offset="1" stopColor="#0c7f5c" /></linearGradient></defs><Ring w="11" r="40.5" stroke={`url(#${u}d)`} strokeDasharray="224 40" transform="rotate(-38 50 50)" strokeLinecap="round" />{around(17, (i) => (i > 14 ? null : <path d="M46 6L50-4L55 5Z" fill="#ffc93c" stroke="#c98f12" strokeWidth=".7" strokeLinejoin="round" />), 64)}<Ring r="36.8" w="3" stroke="#d9f7c4" strokeDasharray="4 2.2" opacity=".85" /></>,
    front: <><path d="M14 24C6 16 2 10 4-2C8 6 12 8 18 8" fill="none" stroke="#0c7f5c" strokeWidth="5" strokeLinecap="round" /><path d="M4-2L-4-6L2 3Z" fill="#ffc93c" /><g className="fr-nod"><path d="M55 4C58-8 72-14 84-9C94-5 100 4 101 13C96 17 90 18 84 17C78 22 66 22 59 16C55 13 54 9 55 4Z" fill="#25b96b" /><path d="M84 17C90 18 96 17 101 13C100 20 93 24 85 23C76 24 66 21 62 17C70 20 78 20 84 17Z" fill="#d9f7c4" /><path d="M66-9C62-18 54-22 46-22C50-15 54-10 60-5ZM76-11C76-20 70-27 63-30C64-21 66-15 70-10Z" fill="#ffe7a8" stroke="#c98f12" strokeWidth=".8" /><path d="M58 12L46 14L56 18L48 24L62 20Z" fill="#ffc93c" /><ellipse cx="79" cy="0" rx="4.6" ry="4.2" fill="#fff6c9" /><ellipse cx="80" cy="0" rx="1.5" ry="3.6" fill="#23262e" /><path d="M73-5L85-3" stroke="#0c7f5c" strokeWidth="2.6" strokeLinecap="round" /><circle cx="95" cy="6" r="1.3" fill="#0c5c43" /><path d="M86 17.5L88 21L90 17.5ZM92 16.5L94 20L96 15.5Z" fill="#fff" /><path d="M97 14C106 14 108 8 114 10" fill="none" stroke="#ffc93c" strokeWidth="1.6" strokeLinecap="round" /></g><g className="fr-breath"><path d="M101 16C112 14 118 20 126 18C120 24 120 28 124 32C112 32 104 26 99 19Z" fill="#ff7a1a" /><path d="M101 17C108 17 112 20 117 21C113 23 112 25 113 28C107 26 103 23 100 19Z" fill="#ffe14d" /></g></>
  }),
  // Solo por nivel
  sprout: () => ({
    back: <><Ring w="7" stroke="#7ed957" /><Ring r="42.6" w="1.2" stroke="#3f9142" /><Ring r="35.6" w="1.2" stroke="#3f9142" /></>,
    front: <>{around(10, (i) => <g transform={`translate(50 10) rotate(${i % 2 ? 60 : 110})`}><path d="M0 0C-5-4-5-11 0-15C5-11 5-4 0 0Z" fill={i % 2 ? '#58cc02' : '#3fa33f'} /><path d="M0-1V-12" stroke="#d7ffb8" strokeWidth=".9" /></g>, 18)}<g className="fr-nod"><path d="M50 8V-4" stroke="#3f9142" strokeWidth="2.4" strokeLinecap="round" /><path d="M50-3C42-4 37-9 37-15C45-15 50-10 50-3ZM50-5C56-6 62-10 63-17C55-17 50-12 50-5Z" fill="#7ed957" stroke="#3f9142" strokeWidth=".9" /></g></>
  }),
  crystal: () => ({
    back: <>{around(12, (i) => <g className="fr-blink is-soft" style={{ animationDelay: `${-i * 0.3}s` }}><path d={`M43 14L46 ${i % 2 ? -1 : -8}L50 ${i % 2 ? -6 : -14}L54 ${i % 2 ? -1 : -8}L57 14Z`} fill={i % 2 ? '#8fe3ff' : '#4cc3ff'} /><path d={`M50 14V${i % 2 ? -6 : -14}L54 ${i % 2 ? -1 : -8}L57 14Z`} fill={i % 2 ? '#55c8f7' : '#1e96dd'} /></g>)}<Ring r="37.5" w="5" stroke="#dff6ff" /><Ring r="40" w="1.2" stroke="#1e96dd" /></>,
    front: <><Spark x={84} y={12} s={1.5} d={-0.4} /><Spark x={10} y={34} s={1.2} d={-1.2} /><Spark x={72} y={92} s={1.2} d={-2} /></>
  }),
  legend: (u) => ({
    back: <><defs><linearGradient id={`${u}l`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff3b8" /><stop offset=".5" stopColor="#ffc93c" /><stop offset="1" stopColor="#c97a05" /></linearGradient></defs><g className="fr-spin is-slow">{around(16, (i) => <path d={i % 2 ? 'M47 10L50-4L53 10Z' : 'M46 10L50-14L54 10Z'} fill={i % 2 ? '#ffe27a' : '#ffb800'} />)}</g><Ring w="9" stroke="#4a1f8f" /><Ring r="43.5" w="2.4" stroke={`url(#${u}l)`} /><Ring r="35.8" w="2.4" stroke={`url(#${u}l)`} /><Ring className="fr-spin is-back" r="39.6" w="2" stroke="#d9b8ff" strokeDasharray="1.5 8" strokeLinecap="round" /></>,
    front: <><path d="M50-14L58-3L70-5L66 10H34L30-5L42-3Z" fill={`url(#${u}l)`} stroke="#8a5203" strokeWidth="1.2" strokeLinejoin="round" /><path d="M50-5L54 1L50 7L46 1Z" fill="#b06bff" stroke="#fff" strokeWidth=".8" /><path d="M22 84L50 98L78 84L74 96L50 108L26 96Z" fill="#4a1f8f" stroke="#ffc93c" strokeWidth="1.8" strokeLinejoin="round" /><path d="M50 95L52 99.5L56.5 100L53 103L54 107L50 104.7L46 107L47 103L43.5 100L48 99.5Z" fill="#ffc93c" /><Spark x={88} y={20} s={1.5} d={-0.5} /><Spark x={10} y={24} s={1.3} d={-1.4} /></>
  })
};

export function Frame({ id, size, children }) {
  const uid = `f${useId().replace(/\W/g, '')}`;
  const art = FRAMES[id]?.(uid);
  if (!art) return children;
  const layer = (content, cls) => <svg className={`frame-art ${cls}`} viewBox="0 0 100 100" aria-hidden="true">{content}</svg>;
  return <span className="framed" style={{ width: size, height: size }}>{layer(art.back, 'is-back')}{children}{layer(art.front, 'is-front')}</span>;
}
