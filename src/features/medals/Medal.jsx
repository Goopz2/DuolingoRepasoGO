import { memo, useId } from 'react';
import { BADGES } from '../shop/catalog';
import { OpenEye, ShutEye } from '../../components/PieEye';
import { ART } from './art';

const keep = (color) => color;
// Gris claro según lo claro u oscuro que era el color: la medalla dormida conserva el dibujo.
function toGray(hex) {
  const n = parseInt(hex.slice(1), 16);
  const light = (0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255)) / 255;
  const v = Math.round(158 + light * 88);
  return `rgb(${v},${v},${Math.min(255, v + 5)})`;
}

// Medalla-calcomanía. off: aún no se gana (gris y dormida). progress: 0 a 1, colorea la costura.
// still: sin parpadeo ni brillo, para tamaños pequeños.
function MedalBase({ id, size = 72, off = false, progress = 0, still = false, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const badge = BADGES.find((b) => b.id === id);
  const art = ART[id];
  if (!badge || !art) return null;
  const c = off ? toGray : keep;
  const seam = { d: art.patch, transform: 'translate(100 100) scale(.88) translate(-100 -100)', fill: 'none', strokeLinecap: 'round' };
  const delay = -((badge.level * 1.37) % 5);
  return <svg className={`medal ${off ? 'is-off' : ''} ${still ? 'is-still' : ''} ${className}`} style={{ '--late': `${delay}s` }} width={size} height={size} viewBox="-14 -14 228 228" role="img" aria-label={`Medalla ${badge.name}${off ? ', sin ganar' : ''}`}>
    <defs>
      <clipPath id={`${uid}c`}><path d={art.patch} />{art.out}</clipPath>
      {off && <mask id={`${uid}m`} maskUnits="userSpaceOnUse" x="-14" y="-14" width="228" height="228"><path {...seam} pathLength="100" stroke="#fff" strokeWidth="14" strokeLinecap="butt" strokeDasharray={`${progress * 100} 100`} /></mask>}
    </defs>
    <g className="md-rim"><path d={art.patch} />{art.out}</g>
    <g className="md-cut"><path d={art.patch} />{art.out}</g>
    <path d={art.patch} transform="translate(0 5)" fill={off ? '#b9b9c2' : `color-mix(in srgb, ${badge.tone} 68%, #000)`} stroke={off ? '#b9b9c2' : `color-mix(in srgb, ${badge.tone} 68%, #000)`} strokeWidth="6" strokeLinejoin="round" />
    <path d={art.patch} fill={off ? '#d3d3da' : badge.tone} stroke={off ? '#d3d3da' : badge.tone} strokeWidth="6" strokeLinejoin="round" />
    <path {...seam} stroke="#fff" strokeOpacity={off ? 0.85 : 0.62} strokeWidth="4" strokeDasharray="10 8" />
    {off && progress > 0 && <g mask={`url(#${uid}m)`}><path {...seam} stroke={badge.tone} strokeWidth="5" strokeDasharray="10 8" /></g>}
    <g className="md-body">{art.draw(c, off ? ShutEye : OpenEye)}</g>
    {!off && !still && <g clipPath={`url(#${uid}c)`}><path className="md-shine" d="M-60 -20H-30L-90 220H-120ZM-18 -20H-8L-68 220H-78Z" fill="#fff" opacity=".42" /></g>}
  </svg>;
}
export const Medal = memo(MedalBase);

// Reverso: el mismo parche con el nivel en que se ganó. Se ve cuando la medalla gira en el aire.
export function MedalBack({ id, size = 72 }) {
  const badge = BADGES.find((b) => b.id === id);
  const { patch, out } = ART[id];
  return <svg className="medal is-back" width={size} height={size} viewBox="-14 -14 228 228" aria-hidden="true">
    <g transform="translate(200 0) scale(-1 1)"><g className="md-cut"><path d={patch} />{out}</g><path d={patch} fill={badge.tone} stroke={badge.tone} strokeWidth="6" strokeLinejoin="round" />
      <path d={patch} transform="translate(100 100) scale(.88) translate(-100 -100)" fill="none" stroke="#fff" strokeOpacity=".62" strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" /></g>
    <text x="100" y="78" textAnchor="middle" className="md-back-small">NIVEL</text><text x="100" y="142" textAnchor="middle" className="md-back-big">{badge.level}</text>
  </svg>;
}
