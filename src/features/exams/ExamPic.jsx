import { Bust } from './ExamScenes';

export { ExamScene } from './ExamScenes';

// Dibujos de las preguntas 1 y 2, fieles a la hoja de la profe y en el estilo plano de Repaso GO:
// colores lisos, sombra suave abajo a la derecha, brillo arriba a la izquierda y sin contornos.
const SHADE = 'rgba(60, 30, 0, .16)';
const SHINE = 'rgba(255, 255, 255, .55)';

/* ---------- Objetos de las preguntas 1 y 2 (lienzo de 120 × 120) ---------- */
const keyShape = (c, d) => <>
  <path fillRule="evenodd" d="M44 45a13 13 0 1 1 0 26a13 13 0 0 1 0-26Zm-3 5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 0 0 0-9Z" fill={c} />
  <path d="M55 54h47a4 4 0 0 1 4 4a4 4 0 0 1-4 4H55Z" fill={c} />
  <path d="M80 62h7v7a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2Zm11 0h7v5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2Z" fill={c} />
  <path d="M55 58h51a4 4 0 0 1-4 4H55Z" fill={d} />
  <ellipse cx="38" cy="50" rx="4.5" ry="2.4" fill={SHINE} transform="rotate(-35 38 50)" />
</>;

const tulip = (x, y, c, d) => <g key={`${x}${y}`}>
  <path d={`M${x - 7} ${y - 2}c0 7 3 11 7 11s7-4 7-11l-3.5 3l-3.5-6l-3.5 6Z`} fill={c} />
  <path d={`M${x} ${y + 9}c4 0 7-4 7-11l-3.5 3l-3.5-6Z`} fill={d} />
</g>;

// Cepillo (en el eje del cepillo): tapa ondulada, rayitas del lado y marquitas de cerdas.
const BRUSH = (() => {
  const top = [];
  for (let i = 0; i < 132; i++) {
    const t = (i / 132) * Math.PI * 2;
    const k = 1 + 0.028 * Math.abs(Math.cos(t * 17));
    top.push(`${(8 + 21 * k * Math.cos(t)).toFixed(1)} ${(-2 + 28 * k * Math.sin(t)).toFixed(1)}`);
  }
  const ticks = [];
  for (let i = 0; i < 44; i++) { const t = (i / 44) * Math.PI * 2; ticks.push([+(8 + 21 * Math.cos(t)).toFixed(1), +(-2 + 28 * Math.sin(t)).toFixed(1)]); }
  const dots = [];
  for (let i = 0; i < 18; i++) { const t = i * 2.39996; const r = Math.sqrt((i + 0.5) / 18) * 0.78; dots.push([+(8 + 21 * r * Math.cos(t)).toFixed(1), +(-2 + 28 * r * Math.sin(t)).toFixed(1)]); }
  return { top: `M${top.join('L')}Z`, ticks, dots };
})();

const ART = {
  key: <>
    <ellipse cx="62" cy="96" rx="40" ry="5" fill="rgba(0,0,0,.08)" />
    <circle cx="34" cy="43" r="13" fill="none" stroke="#B8C4D0" strokeWidth="4" />
    <g transform="rotate(20 41 54)">{keyShape('#F2A900', 'rgba(120,60,0,.2)')}</g>
    {keyShape('#FFC800', 'rgba(120,60,0,.16)')}
    <path d="M23 36a13 13 0 0 1 9-6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".7" />
  </>,
  truck: <>
    <ellipse cx="60" cy="100" rx="56" ry="5" fill="rgba(0,0,0,.08)" />
    <rect x="3" y="36" width="80" height="44" rx="5" fill="#FFC800" />
    <rect x="3" y="68" width="80" height="12" rx="4" fill="#F2A900" />
    <rect x="9" y="41" width="68" height="5" rx="2.5" fill={SHINE} />
    <path d="M85 48h17c4 0 7 2 9 5l5 9c1 2 1 3 1 5v13H85Z" fill="#FF4B4B" />
    <path d="M91 53h11l6 10H91Z" fill="#DDF4FF" />
    <path d="M85 73h32v7H85Z" fill="rgba(90,0,0,.2)" />
    <rect x="2" y="80" width="116" height="6" rx="3" fill="#6F7B88" />
    <rect x="113" y="68" width="5" height="5" rx="1.5" fill="#FFE27A" />
    {[22, 46, 100].map((x) => <g key={x}>
      <circle cx={x} cy="88" r="10" fill="#4B4B4B" />
      <circle cx={x} cy="88" r="4.5" fill="#C9D3DD" />
      <circle cx={x - 2.5} cy="85" r="1.8" fill={SHINE} />
    </g>)}
  </>,
  brush: <>
    <ellipse cx="68" cy="112" rx="40" ry="5" fill="rgba(0,0,0,.08)" />
    {/* Todo se dibuja sobre el eje del cepillo (cabeza arriba, mango abajo) y luego se inclina. */}
    <g transform="translate(46 38) rotate(-40)">
      <path d="M-6.5 24C-6.5 40-10.5 52-10.5 70C-10.5 85-6 93 0 93C6 93 10.5 85 10.5 70C10.5 52 6.5 40 6.5 24Z" fill="#B66DFF" />
      <path d="M3 30C4 44 10.5 56 10.5 70C10.5 85 6 93 0 93C5 88 7.5 80 7.5 70C7.5 56 3 44 3 30Z" fill="rgba(60,0,90,.25)" />
      <path d="M-5.5 48C-7.2 58-7.2 68-6 80" stroke={SHINE} strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="0" cy="0" rx="24" ry="31" fill="#B66DFF" />
      <path d="M-24 0a24 31 0 0 0 24 31a26 31 0 0 1-17-28Z" fill="rgba(60,0,90,.2)" />
      <ellipse cx="3.5" cy="-1" rx="21" ry="28" fill="#E2B877" />
      <clipPath id="exam-brush-band"><ellipse cx="3.5" cy="-1" rx="21" ry="28" /></clipPath>
      <g clipPath="url(#exam-brush-band)" stroke="#B8894A" strokeWidth="1.3" strokeLinecap="round">
        {BRUSH.ticks.map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}h-5`} />)}
      </g>
      <path d={BRUSH.top} fill="#FDE3A7" />
      {BRUSH.dots.map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}v1.8`} stroke="#E8BC6A" strokeWidth="1.3" strokeLinecap="round" />)}
      <ellipse cx="0" cy="-16" rx="8" ry="4.5" fill="#fff" opacity=".45" />
    </g>
  </>,
  head: <>
    <ellipse cx="60" cy="114" rx="34" ry="4" fill="rgba(0,0,0,.08)" />
    <Bust x={60} y={56} r={27} short shirt="#8A5A3C" collar="round" style="wavy" hair="#E0A85A" brow="#B07A3A" mood="smile" />
  </>,
  pot: <>
    <ellipse cx="60" cy="102" rx="50" ry="5" fill="rgba(0,0,0,.08)" />
    <rect x="1" y="54" width="16" height="9" rx="4.5" fill="#4B4B4B" />
    <rect x="103" y="54" width="16" height="9" rx="4.5" fill="#4B4B4B" />
    <path d="M12 48h96v34c0 10-8 16-18 16H30c-10 0-18-6-18-16Z" fill="#C9D3DD" />
    <path d="M108 66v16c0 10-8 16-18 16H30c-10 0-18-6-18-16v-4c2 8 9 12 18 12h60c10 0 18-6 18-16Z" fill="rgba(20,40,70,.18)" />
    <rect x="18" y="54" width="8" height="34" rx="4" fill={SHINE} opacity=".7" />
    <path d="M10 48c0-7 22-13 50-13s50 6 50 13Z" fill="#AAB6C3" />
    <rect x="8" y="46" width="104" height="6" rx="3" fill="#8A96A3" />
    <rect x="50" y="27" width="20" height="10" rx="5" fill="#4B4B4B" />
  </>,
  plant: <>
    <ellipse cx="60" cy="110" rx="34" ry="5" fill="rgba(0,0,0,.08)" />
    <path d="M60 64V40M47 64V44M73 64V44M35 64l-3-20M85 64l3-20" stroke="#58A700" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="38" cy="58" rx="13" ry="5" transform="rotate(-25 38 58)" fill="#58CC02" />
    <ellipse cx="82" cy="58" rx="13" ry="5" transform="rotate(25 82 58)" fill="#58CC02" />
    <ellipse cx="60" cy="58" rx="5" ry="11" fill="#58A700" />
    {tulip(32, 40, '#CE82FF', '#A568CC')}{tulip(47, 34, '#A568CC', '#8549BA')}{tulip(60, 28, '#CE82FF', '#A568CC')}{tulip(73, 34, '#A568CC', '#8549BA')}{tulip(88, 40, '#CE82FF', '#A568CC')}
    <path d="M24 62h72l-8 42c-1 4-4 6-8 6H40c-4 0-7-2-8-6Z" fill="#FFE14D" />
    <path d="M96 62l-8 42c-1 4-4 6-8 6H40c-4 0-7-2-8-6l-1-5c2 2 5 3 8 3h40c4 0 7-2 8-6l7-34Z" fill={SHADE} />
    {[[40, 76], [56, 76], [72, 76], [48, 90], [64, 90]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y - 4}l4 4l-4 4l-4-4Z`} fill="#FF9600" opacity=".8" />)}
    <rect x="20" y="57" width="80" height="11" rx="4" fill="#FFD000" />
    <rect x="26" y="59" width="30" height="3.5" rx="1.75" fill={SHINE} />
  </>
};

export default function ExamPic({ pic, size = 120, label }) {
  return <span className="exam-pic" style={{ '--pic': `${size}px` }} role="img" aria-label={label}>
    <svg viewBox="0 0 120 120" aria-hidden="true">{ART[pic]}</svg>
  </span>;
}
