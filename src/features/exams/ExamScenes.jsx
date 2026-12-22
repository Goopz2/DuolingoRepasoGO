// Personas y escenas del tono de voz (pregunta 5), fieles a la hoja de la profe.
// Estilo plano de Repaso GO: colores lisos, sombra suave a la derecha, brillo arriba, sin contornos.
// Cada persona está hecha por piezas (cabeza, brazos, cuerpo) y se anima con las clases xa-* de exams.css.
const INK = '#3A2A22';
const LIP = '#8A3B2E';
export const SKIN = { light: ['#FFD9C2', '#F2B596'], tan: ['#F5BC92', '#DE9A6C'], brown: ['#C98A5E', '#A86E45'] };

export function darken(hex, k = 0.18) {
  const n = parseInt(hex.slice(1), 16);
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * (1 - k)).toString(16).padStart(2, '0')).join('')}`;
}

/* ---------- Cabeza (unidades locales: la cara mide 40 de ancho y su centro es 0,0) ---------- */
const CURLS = [];
for (let i = 0; i <= 12; i++) {
  const a = ((150 + i * 20) * Math.PI) / 180;
  CURLS.push([Math.cos(a) * 27, Math.sin(a) * 27 - 2, 11 + (i % 2) * 1.6]);
}
CURLS.push([-31, 22, 11], [31, 22, 11], [-28, 34, 10], [28, 34, 10]);
const AFRO = [];
for (let i = 0; i <= 8; i++) {
  const a = ((192 + i * 19.5) * Math.PI) / 180;
  AFRO.push([+(Math.cos(a) * 20.5).toFixed(1), +(Math.sin(a) * 20 - 3).toFixed(1)]);
}
const shine = (d) => <path d={d} stroke="#fff" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" fill="none" />;

function HairBack({ style, color }) {
  const dark = darken(color, 0.2);
  if (style === 'wavy') return <path d="M-25 -4c-2-18 10-28 25-28s27 10 25 28c2 10 6 18 2 27c-4-3-8-2-10 1c-3-3-7-3-9 0h-16c-2-3-6-3-9 0c-2-3-6-4-10-1c-4-9 0-17 2-27Z" fill={dark} />;
  if (style === 'curly') return <>
    <g fill={dark}>{CURLS.map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} />)}</g>
    <g fill={color}>{CURLS.map(([x, y, r]) => <circle key={`${x}${y}`} cx={x * 0.95 - 1} cy={y * 0.95 - 1} r={r - 2.6} />)}</g>
    {CURLS.filter((_, i) => i % 3 === 0).map(([x, y]) => <path key={`${x}${y}`} d={`M${x * 0.95 - 6} ${y * 0.95 - 3}q4-4 8-2`} stroke="#fff" strokeOpacity=".3" strokeWidth="2.2" strokeLinecap="round" fill="none" />)}
  </>;
  if (style === 'pony') return <g fill={dark}><circle cx="18" cy="-17" r="8.5" /><path d="M22 -20c11 3 14 15 9 27c-3-7-8-11-14-13Z" /></g>;
  return null;
}

function HairFront({ style, color }) {
  switch (style) {
    case 'boy': return <><path d="M-21 -1c-3-15 7-26 21-26c14 0 24 10 21 25c-3-6-7-9-12-10c-3 4-9 6-16 5c-5 1-11 3-14 6Z" fill={color} />{shine('M-12 -19q8-5 17-3')}</>;
    case 'afro': return <g fill={color}>
      {AFRO.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5.4" />)}
      <path d="M-20.5 2c-1-5 0-8 2.6-10.5c4-3.4 10-4.6 17.9-4.6s13.9 1.2 17.9 4.6c2.6 2.5 3.6 5.5 2.6 10.5l2-8l-3-12l-10-7h-18l-10 7l-4 12Z" />
      {shine('M-10 -22q8-4 16-2')}
    </g>;
    case 'dad': return <><path d="M-21 -4c-2-14 8-23 21-23c13 0 23 8 21 22c-2-6-6-9-10-10c-6 3-14 3-22 0c-5 2-8 6-10 11Z" fill={color} />{shine('M-11 -19q8-4 16-2')}</>;
    case 'pony': return <><path d="M-21 0c-3-16 7-26 21-26c14 0 24 10 21 26c-3-8-8-12-14-13c-1 3-4 5-8 6c1-3 1-5 0-7c-6 2-14 6-20 14Z" fill={color} />{shine('M-12 -18q7-5 15-4')}</>;
    case 'wavy': return <><path d="M-21 3c-3-16 8-28 22-28c13 0 23 10 21 25c-4-7-10-11-17-12c-5 6-14 9-26 15Z" fill={color} />{shine('M-11 -18q8-5 16-3')}</>;
    case 'curly': return <g fill={color}>{[-17, -8.5, 0, 8.5, 17].map((x) => <circle key={x} cx={x} cy={-19 + Math.abs(x) * 0.22} r="7.8" />)}{shine('M-11 -23q4-3 8-1')}</g>;
    default: return null;
  }
}

const BROWS = {
  sad: ['M-12 -6.5L-4 -9.5', 'M4 -9.5L12 -6.5'],
  shout: ['M-12.5 -11L-4 -6.5', 'M4 -6.5L12.5 -11'],
  whisper: ['M-11.5 -7.5q3.8-1.6 7.6 0', 'M3.9 -7.5q3.8-1.6 7.6 0'],
  normal: ['M-11.5 -8.5q3.8-2.4 7.6 0', 'M3.9 -8.5q3.8-2.4 7.6 0']
};

function Eyes({ mood, skin, lashes }) {
  if (mood === 'shout' || mood === 'happy' || mood === 'whisper' || mood === 'yawn') {
    return <g fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {mood === 'shout'
        ? <><path d="M-12 -2l7 3.4l-7 3.4" /><path d="M12 -2l-7 3.4l7 3.4" /></>
        : mood === 'whisper' ? <><path d="M-11 1q3.5 3.6 7 0" /><path d="M4 1q3.5 3.6 7 0" /></>
          : <><path d="M-11 2q3.5-4.5 7 0" /><path d="M4 2q3.5-4.5 7 0" /></>}
    </g>;
  }
  const dy = mood === 'sad' ? 1.8 : 0.6;
  const dx = mood === 'listen' ? -1.5 : mood === 'whisper' ? 1.4 : 0.3;
  return <g className="xa-blink">
    {[-7.5, 7.5].map((x) => <g key={x}>
      <ellipse cx={x} cy="1" rx="5" ry="5.8" fill="#fff" />
      <ellipse cx={x + dx} cy={1 + dy} rx="3.4" ry="4" fill={INK} />
      <circle cx={x + dx + 1.4} cy={dy - 0.8} r={mood === 'sad' ? 1.8 : 1.4} fill="#fff" />
      {mood === 'sad' && <circle cx={x + dx - 1.2} cy={dy + 2.6} r="0.9" fill="#fff" />}
      {lashes && <path d={x < 0 ? 'M-12.2 -2.6l-2.6-1.6' : 'M12.2 -2.6l2.6-1.6'} stroke={INK} strokeWidth="1.6" strokeLinecap="round" />}
    </g>)}
    {mood === 'sad' && <path d="M-12.5 7q5 2 10 0M2.5 7q5 2 10 0" stroke="#8FD3FF" strokeWidth="1.6" strokeLinecap="round" fill="none" />}
  </g>;
}

function Mouth({ mood }) {
  const line = (d) => <path d={d} stroke={LIP} strokeWidth="2.2" fill="none" strokeLinecap="round" />;
  switch (mood) {
    case 'sad': return line('M-5.5 16q2.7-3.2 5.5-2t5.5 2');
    case 'talk': return <g className="xa-talk"><path d="M-4.5 11.5h9q0 5-4.5 5t-4.5-5Z" fill={LIP} /></g>;
    case 'whisper': return <g className="xa-talk"><ellipse cx="1.5" cy="13" rx="2.6" ry="2.2" fill={LIP} /></g>;
    case 'chew': return <g className="xa-talk"><ellipse cx="0" cy="12.5" rx="4.2" ry="3.2" fill={LIP} /></g>;
    case 'yawn': return <><ellipse cx="0" cy="13" rx="5" ry="5.6" fill={LIP} /><ellipse cx="0" cy="16.4" rx="3.2" ry="1.8" fill="#FF7A8A" /></>;
    case 'joy':
    case 'happy': return <><path d="M-6.5 10.5h13q0 8.5-6.5 8.5t-6.5-8.5Z" fill={LIP} /><path d="M-3.5 16.5q3.5-3 7 0q-1.5 2.5-3.5 2.5t-3.5-2.5Z" fill="#FF7A8A" /><path d="M-5.5 10.5h11v1.6h-11Z" fill="#fff" /></>;
    case 'shout': return <g className="xa-yell"><ellipse cx="0" cy="12.5" rx="8.4" ry="9" fill="#6B1F1F" /><path d="M-6.4 7.2h12.8a7.4 3.2 0 0 1-12.8 0Z" fill="#fff" /><ellipse cx="0" cy="18" rx="5.2" ry="3.2" fill="#FF6B81" /></g>;
    case 'listen': return <><path d="M-5 11.5q5 5.5 10 0Z" fill={LIP} /><path d="M-4 11.6h8v1.3h-8Z" fill="#fff" /></>;
    default: return line('M-5 11.5q5 5 10 0');
  }
}

export function HeadLocal({ style, hair, brow, skin = SKIN.light, mood = 'smile', stubble, lashes, hat, bow }) {
  const brows = BROWS[mood] || BROWS.normal;
  const browColor = brow || darken(hair, 0.35);
  return <>
    <HairBack style={style} color={hair} />
    {[-1, 1].map((s) => <g key={s}>
      <ellipse cx={s * 20} cy="3" rx="4.2" ry="5.6" fill={skin[1]} />
      <ellipse cx={s * 20.6} cy="3.4" rx="1.8" ry="3" fill={darken(skin[1], 0.1)} />
    </g>)}
    <ellipse cx="0" cy="0" rx="20" ry="21" fill={skin[0]} />
    <path d="M19.6 4a20 21 0 0 1-35.6 9.5a24 22 0 0 0 35.6-9.5Z" fill="rgba(150,60,30,.12)" />
    {stubble && <path d="M-15 9q15 16 30 0q-1 12-15 12t-15-12Z" fill="rgba(70,40,25,.16)" />}
    <HairFront style={style} color={hair} />
    {bow && <g transform="translate(16 -21) rotate(25)"><path d="M0 0l-8-5.5v11Z M0 0l8-5.5v11Z" fill={bow} /><circle r="2.6" fill={darken(bow, 0.2)} /></g>}
    {hat && <g transform="rotate(14)">
      <path d="M-9 -16L3 -47L14 -14Z" fill={hat} />
      <path d="M-5.6 -25l16 4M-2 -35l10 2.6" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".85" />
      <path d="M3 -47L14 -14l-5 1Z" fill="rgba(0,0,0,.12)" />
      <circle cx="3" cy="-47" r="4.2" fill="#FFC800" />
    </g>}
    <ellipse cx="-12.5" cy="9" rx="3.8" ry="2.3" fill="#FF8F86" opacity={mood === 'shout' ? 0.85 : 0.5} />
    <ellipse cx="12.5" cy="9" rx="3.8" ry="2.3" fill="#FF8F86" opacity={mood === 'shout' ? 0.85 : 0.5} />
    {brows.map((d) => <path key={d} d={d} stroke={browColor} strokeWidth="2.4" strokeLinecap="round" fill="none" />)}
    <Eyes mood={mood} skin={skin} lashes={lashes} />
    <ellipse cx="0" cy="7" rx="1.8" ry="1.2" fill={skin[1]} />
    <Mouth mood={mood} />
    {mood === 'sad' && <g fill="#6FCBFF">
      <path className="xa-tear" d="M-10 8c-2.6 4.2-2.6 6.8 0 6.8s2.6-2.6 0-6.8Z" />
      <path className="xa-tear is-late" d="M10 8c-2.6 4.2-2.6 6.8 0 6.8s2.6-2.6 0-6.8Z" />
    </g>}
  </>;
}

/* ---------- Cuerpos ---------- */
export const Hand = ({ x, y, r = 6, rot = 0, skin = SKIN.light, mirror }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${mirror ? -1 : 1} 1)`}>
  <ellipse cx={-r * 0.82} cy={r * 0.1} rx={r * 0.4} ry={r * 0.66} transform={`rotate(-24 ${-r * 0.82} ${r * 0.1})`} fill={skin[0]} />
  <ellipse cx="0" cy="0" rx={r} ry={r * 1.2} fill={skin[0]} />
  <path d={`M${-r * 0.3} ${-r * 1.05}v${r * 0.85}M${r * 0.3} ${-r * 1.05}v${r * 0.85}`} stroke={skin[1]} strokeWidth={r * 0.17} strokeLinecap="round" />
  <path d={`M${r * 0.7} ${-r * 0.4}a${r} ${r * 1.2} 0 0 1-${r * 1.2} ${r * 1.5}`} stroke="rgba(150,60,30,.14)" strokeWidth={r * 0.35} fill="none" />
</g>;

export function Torso({ shirt, collar = 'round', skin = SKIN.light, short }) {
  const dark = darken(shirt, 0.16);
  return <>
    <rect x="-6.5" y="13" width="13" height="17" rx="5" fill={skin[1]} />
    {short
      ? <path d="M-31 48c0-17 12-27 31-27s31 10 31 27Z" fill={shirt} />
      : <><path d="M-40 72c0-28 17-44 40-44s40 16 40 44Z" fill={shirt} />
        <path d="M12 29.5c17 4 28 18 28 42.5H24c1-17-3-31-12-42.5Z" fill={dark} opacity=".6" /></>}
    {collar === 'round' && <path d="M-9.5 28q9.5 9 19 0" stroke={dark} strokeWidth="3.4" fill="none" strokeLinecap="round" />}
    {collar === 'polo' && <><path d="M-11 27l11 9l11-9l-3.4 10.5l-7.6-2.4l-7.6 2.4Z" fill={darken(shirt, 0.08)} />
      <path d="M0 36v12" stroke={dark} strokeWidth="2" /><circle cx="0" cy="42" r="1.3" fill={dark} /></>}
  </>;
}

/* Busto: cuello, hombros y cabeza. "under" va sobre el cuerpo y bajo la cabeza; "front" se mueve con la cabeza. */
export function Bust({ x, y, r, skin = SKIN.light, shirt, collar, short, headCls, tilt = 0, under, front, ...head }) {
  return <g transform={`translate(${x} ${y}) scale(${r / 20})`}>
    <Torso shirt={shirt} collar={collar} skin={skin} short={short} />
    {under}
    <g className={headCls}><g transform={`rotate(${tilt})`}><HeadLocal skin={skin} {...head} />{front}</g></g>
  </g>;
}

/* Brazo con manga corta: se dibuja hacia abajo y gira desde el hombro. */
function Arm({ side, angle, color, skin, cls }) {
  const sx = side * 13;
  return <g transform={`rotate(${angle} ${sx} 28)`}>
    <g className={cls}>
      <path d={`M${sx} 36V48`} stroke={skin[0]} strokeWidth="7" strokeLinecap="round" />
      <path d={`M${sx} 28V37`} stroke={color} strokeWidth="9.5" strokeLinecap="round" />
      <path d={`M${sx} 28V48`} stroke="transparent" strokeWidth="1" />
      <Hand x={sx} y={53} r={4.4} skin={skin} mirror={side > 0} />
    </g>
  </g>;
}

/* Persona entera (de pie o sentada). */
export function Person({ x, y, r, skin = SKIN.light, shirt, pants = '#4B4B4B', shoes = '#4B4B4B', dress, sit, apron, arms = [12, -12], armCls = [], cls, ...head }) {
  const dark = darken(shirt, 0.16);
  return <g transform={`translate(${x} ${y}) scale(${r / 20})`}>
    <g className={cls}>
      {sit
        ? <><path d="M-27 54h54a8 8 0 0 1 0 15h-54a8 8 0 0 1 0-15Z" fill={pants} /><path d="M-27 62h54a8 8 0 0 1-1 7h-52a8 8 0 0 1-1-7Z" fill="rgba(0,0,0,.12)" />
          <ellipse cx="-28" cy="63" rx="6.5" ry="5" fill={shoes} /><ellipse cx="28" cy="63" rx="6.5" ry="5" fill={shoes} /></>
        : <><rect x="-11" y="50" width="9" height="34" rx="4.5" fill={pants} /><rect x="2" y="50" width="9" height="34" rx="4.5" fill={darken(pants, 0.1)} />
          <ellipse cx="-7.5" cy="85" rx="7.5" ry="4.2" fill={shoes} /><ellipse cx="7.5" cy="85" rx="7.5" ry="4.2" fill={shoes} /></>}
      <rect x="-5" y="15" width="10" height="12" rx="3" fill={skin[1]} />
      {dress
        ? <><path d="M-12 24h24l11 36a3 3 0 0 1-3 4h-40a3 3 0 0 1-3-4Z" fill={shirt} /><path d="M4 24h8l11 36a3 3 0 0 1-3 4h-10Z" fill={dark} opacity=".5" />
          <path d="M-22 60h44" stroke="#fff" strokeOpacity=".7" strokeWidth="2.4" strokeDasharray="3 3" /></>
        : <><path d="M-13 24h26a5 5 0 0 1 5 5v27h-36v-27a5 5 0 0 1 5-5Z" fill={shirt} /><path d="M5 24h8a5 5 0 0 1 5 5v27H7Z" fill={dark} opacity=".55" />
          <path d="M-6 24q6 6 12 0" stroke={dark} strokeWidth="2.6" fill="none" strokeLinecap="round" /></>}
      {apron && <><path d="M-9 30h18v26h-18Z" fill={apron} /><rect x="-6" y="34" width="8" height="4" rx="1" fill="#fff" /></>}
      <Arm side={-1} angle={arms[0]} color={dark} skin={skin} cls={armCls[0]} />
      <Arm side={1} angle={arms[1]} color={dark} skin={skin} cls={armCls[1]} />
      <HeadLocal skin={skin} {...head} />
    </g>
  </g>;
}

function Bubble({ x, y, w, h, tail, text, cls }) {
  return <g className={cls}>
    <rect x={x + 1.5} y={y + 2.5} width={w} height={h} rx={h / 2} fill="rgba(0,40,80,.12)" />
    <path d={`M${tail[0] - 6} ${y + h - 1}L${tail[0]} ${tail[1]}L${tail[0] + 7} ${y + h - 1}Z`} fill="#fff" />
    <rect x={x} y={y} width={w} height={h} rx={h / 2} fill="#fff" />
    <text x={x + w / 2} y={y + h / 2 + 3.7} textAnchor="middle" fontFamily="Nunito, 'Arial Rounded MT Bold', sans-serif" fontWeight="900" fontSize="10.5" fill="#4B4B4B">{text}</text>
  </g>;
}

const heart = (x, y, k, c, cls, delay) => <g key={`${x}${y}`} className={cls} style={delay ? { animationDelay: `${delay}s` } : undefined}>
  <path transform={`translate(${x} ${y}) scale(${k})`} d="M0 6C0-2 10-4 12 3C14-4 24-2 24 6C24 14 12 22 12 22S0 14 0 6Z" fill={c} />
</g>;

function burst(cx, cy, rx, ry, n) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const k = i % 2 ? 0.72 : 1;
    pts.push(`${(cx + Math.cos(a) * rx * k).toFixed(1)} ${(cy + Math.sin(a) * ry * k).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}

/* ---------- Escenas (lienzo de 240 × 150) ---------- */
const flags = Array.from({ length: 9 }, (_, i) => {
  const t = 0.07 + i * 0.107;
  return [2 * (1 - t) * t * 120 + t * t * 240, (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 38 + t * t * 8, ['#FF4B4B', '#FFC800', '#1CB0F6', '#58CC02', '#CE82FF'][i % 5]];
});
const confetti = [[22, '#FF4B4B', 0], [48, '#1CB0F6', 1.1], [84, '#FFC800', 2.2], [150, '#58CC02', 0.5], [176, '#CE82FF', 1.6], [214, '#FF9600', 2.6], [110, '#FF4B91', 1.9], [232, '#1CB0F6', 0.9]];
const balloon = (x, y, c, delay) => <g key={x} className="xa-bob" style={{ animationDelay: `${delay}s` }}>
  <path d={`M${x} ${y + 12}q-4 14 2 26t-2 30`} stroke="#B8A27A" strokeWidth="1.2" fill="none" />
  <path d={`M${x - 2.5} ${y + 13}h5l-2.5-3Z`} fill={darken(c, 0.15)} />
  <ellipse cx={x} cy={y} rx="9.5" ry="12" fill={c} />
  <path d={`M${x + 2} ${y - 9}a9.5 12 0 0 1 7 9.5a9.5 12 0 0 1-5 10.5a12 12 0 0 0-2-20Z`} fill="rgba(0,0,0,.12)" />
  <ellipse cx={x - 3.5} cy={y - 5} rx="2.2" ry="3.6" fill="#fff" opacity=".6" transform={`rotate(-20 ${x - 3.5} ${y - 5})`} />
</g>;
const shelfItems = [[104, 8, 14, '#FF4B4B'], [114, 10, 10, '#FFC800'], [126, 7, 16, '#1CB0F6'], [135, 12, 11, '#58CC02'], [149, 8, 14, '#FF9600'], [159, 10, 12, '#CE82FF'], [171, 9, 15, '#FF4B91'], [182, 12, 10, '#1CB0F6'], [196, 8, 13, '#FFC800'], [206, 11, 15, '#58CC02'], [219, 9, 11, '#FF4B4B'], [230, 8, 14, '#FF9600']];

const SCENES = {
  // 1. Niño triste y preocupado, con las manos en las mejillas.
  sad: { bg: ['#F5F2FF', '#E2DAFF'], draw: <>
    <path d="M16 150c-6-44 26-80 76-86c50-6 104 14 120 56c4 12 4 22 0 30Z" fill="#D6CAFB" />
    <g className="xa-drift">
      <path d="M22 34c0-8 7-13 14-13c4-7 15-8 21-1c8-1 14 5 14 12c5 1 8 5 8 10c0 6-5 10-11 10H30c-6 0-11-4-11-10c0-4 2-7 3-8Z" fill="#B9B3D9" />
      <path d="M28 36c1-5 6-8 11-7" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
    {[32, 46, 60].map((x, i) => <path key={x} className="xa-rain" style={{ animationDelay: `${i * 0.4}s` }} d={`M${x} 60c-2.6 4.2-2.6 6.8 0 6.8s2.6-2.6 0-6.8Z`} fill="#8FD3FF" />)}
    <Bust x={122} y={62} r={33} shirt="#1CB0F6" collar="round" style="boy" hair="#8A5A3C" mood="sad" headCls="xa-tremble"
      under={<><path d="M-38 74L-25 27" stroke="#1899D6" strokeWidth="13" strokeLinecap="round" /><path d="M38 74L25 27" stroke="#1899D6" strokeWidth="13" strokeLinecap="round" /></>}
      front={<><Hand x={-20} y={14} r={7.2} rot={16} /><Hand x={20} y={14} r={7.2} rot={-16} mirror /></>} />
  </> },

  // 2. Papá abraza a su hijo y le habla bajito al oído.
  hug: { bg: ['#FFF6EE', '#FFE3CF'], draw: <>
    <rect x="12" y="10" width="52" height="44" rx="5" fill="#fff" />
    <rect x="16" y="14" width="44" height="36" rx="3" fill="#BFE6FF" />
    <circle cx="27" cy="24" r="5" fill="#FFE27A" />
    <path d="M16 44q12-10 22-2t22-4v12H16Z" fill="#A0E7A0" />
    <path d="M38 14v36M16 32h44" stroke="#fff" strokeWidth="3" />
    <rect x="194" y="12" width="32" height="26" rx="3" fill="#FFC800" /><rect x="198" y="16" width="24" height="18" rx="2" fill="#FFF4D6" />
    {heart(203, 19, 0.55, '#FF86B8')}
    <rect x="-10" y="100" width="260" height="60" rx="18" fill="#4DB6AC" />
    <rect x="-10" y="100" width="260" height="8" rx="4" fill="#5FC9BE" />
    <g transform="translate(172 84) scale(1.05)"><Torso shirt="#1CB0F6" collar="round" /></g>
    <g transform="translate(104 66) scale(1.3)"><Torso shirt="#FF9600" collar="polo" skin={SKIN.tan} /></g>
    {/* Brazo del papá: pasa por detrás del cuello del niño y la mano cae en su otro hombro. */}
    <path d="M138 116C150 102 178 97 200 108" stroke="#E68400" strokeWidth="14" strokeLinecap="round" fill="none" />
    <path d="M150 104C162 98 178 97 190 100" stroke="#FFB04D" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" fill="none" />
    <Hand x={203} y={114} r={7.4} rot={160} skin={SKIN.tan} />
    <g transform="translate(172 84) scale(1.05)">
      <rect x="-6.5" y="13" width="13" height="17" rx="5" fill={SKIN.light[1]} />
      <path d="M-9.5 28q9.5 9 19 0" stroke={darken('#1CB0F6', 0.16)} strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <g className="xa-listen"><g transform="rotate(-8)"><HeadLocal style="boy" hair="#5A3A28" mood="listen" /></g></g>
    </g>
    <g transform="translate(104 66) scale(1.3)">
      <g className="xa-nod"><g transform="rotate(16)"><HeadLocal style="dad" hair="#3A2A22" skin={SKIN.tan} mood="whisper" stubble /></g></g>
    </g>
    <g stroke="#FF9600" strokeWidth="2.2" strokeLinecap="round" fill="none">
      <path className="xa-whisper" d="M136 80q3 4 0 8" />
      <path className="xa-whisper d1" d="M141 77q4 7 0 14" />
    </g>
    {heart(150, 52, 0.42, '#FF86B8', 'xa-float', 0)}{heart(138, 46, 0.32, '#FF4B91', 'xa-float', 1.3)}
  </> },

  // 3. En la caja del supermercado: la cajera y los clientes conversan con respeto.
  talk: { bg: ['#F2F9FF', '#DDF0FC'], draw: <>
    <rect x="98" y="4" width="146" height="86" rx="4" fill="#E2EDF6" />
    {[38, 68].map((y) => <rect key={y} x="98" y={y} width="146" height="4" fill="#B8C4D0" />)}
    {shelfItems.map(([x, w, h, c]) => <g key={x}><rect x={x} y={38 - h} width={w - 1.5} height={h} rx="1.5" fill={c} opacity=".85" /><rect x={x + 2} y={68 - h + 2} width={w - 2} height={h - 2} rx="1.5" fill={darken(c, 0.05)} opacity=".7" /></g>)}
    <rect x="0" y="128" width="240" height="22" fill="#CFE0EE" />
    <Person x={58} y={52} r={13} shirt="#1CB0F6" apron="#58CC02" style="pony" hair="#3A2A22" skin={SKIN.tan} mood="talk" lashes arms={[14, -74]} armCls={[undefined, 'xa-scan']} />
    <rect x="8" y="90" width="152" height="40" rx="6" fill="#B8C4D0" />
    <rect x="8" y="118" width="152" height="12" rx="5" fill="#A2AFBC" />
    <rect x="6" y="84" width="156" height="9" rx="4" fill="#EEF2F6" />
    <clipPath id="exam-belt"><rect x="76" y="85" width="82" height="5" rx="2.5" /></clipPath>
    <g clipPath="url(#exam-belt)">
      <rect x="76" y="85" width="82" height="5" fill="#4B4B4B" />
      <g className="xa-belt">{Array.from({ length: 16 }, (_, i) => <rect key={i} x={76 + i * 6} y="85" width="2" height="5" fill="#6F6F6F" />)}</g>
    </g>
    <rect x="66" y="84" width="9" height="3" rx="1" fill="#4B4B4B" /><rect className="xa-beep" x="67" y="84.5" width="7" height="2" rx="1" fill="#FF4B4B" />
    <rect x="13" y="62" width="32" height="23" rx="3" fill="#8A96A3" /><rect x="16" y="65" width="26" height="9" rx="1.5" fill="#1F2D3A" />
    <text x="29" y="72" textAnchor="middle" fontFamily="monospace" fontWeight="700" fontSize="6.5" fill="#89E219">12,50</text>
    {[0, 1, 2].map((c) => <rect key={c} x={17 + c * 8.5} y="77" width="6" height="4" rx="1" fill="#E7ECF1" />)}
    <rect x="90" y="72" width="7" height="13" rx="3" fill="#1CB0F6" /><rect x="92" y="68" width="3" height="5" fill="#1899D6" />
    <rect x="102" y="76" width="15" height="9" rx="2" fill="#FF9600" /><rect x="104" y="78" width="11" height="2" fill="#FFC800" />
    <rect x="122" y="71" width="11" height="14" rx="2" fill="#fff" /><rect x="122" y="76" width="11" height="4" fill="#1CB0F6" />
    <circle cx="143" cy="80" r="5" fill="#FF4B4B" /><path d="M143 75q2-3 4-3" stroke="#58A700" strokeWidth="1.6" fill="none" />
    <Person x={194} y={62} r={12.5} shirt="#58A700" style="dad" hair="#5A3A28" mood="smile" arms={[42, 34]} pants="#3C5A80" />
    <Person x={225} y={66} r={11.5} shirt="#FFC800" style="pony" hair="#8A5A3C" mood="smile" lashes pants="#1899D6" arms={[8, -10]} />
    <path d="M211 98h14l-1 18h-12Z" fill="#C9A36B" /><path d="M214 98q4-6 8 0" stroke="#A8844F" strokeWidth="1.6" fill="none" />
    <g>
      <rect x="152" y="86" width="7" height="12" rx="1.5" fill="#FF4B91" /><rect x="160" y="89" width="9" height="9" rx="1.5" fill="#FFC800" /><rect x="170" y="84" width="6" height="14" rx="1.5" fill="#1CB0F6" />
      <path d="M148 96h34l-4 22h-26Z" fill="rgba(138,150,163,.35)" stroke="#8A96A3" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M152 103h26M151 110h25" stroke="#8A96A3" strokeWidth="1.4" />
      <path d="M182 96l4-5h8" stroke="#8A96A3" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="157" cy="124" r="4" fill="#4B4B4B" /><circle cx="175" cy="124" r="4" fill="#4B4B4B" />
    </g>
    <Bubble cls="xa-pop" x={4} y={10} w={88} h={22} tail={[52, 38]} text="¡Buenos días!" />
    <Bubble cls="xa-pop is-late" x={150} y={14} w={70} h={22} tail={[190, 44]} text="¡Gracias!" />
  </> },

  // 4. Niños en una fiesta: una niña baila y los demás aplauden.
  party: { bg: ['#FFF8E8', '#FFE8B0'], draw: <>
    {balloon(20, 46, '#FF4B4B', 0)}{balloon(36, 36, '#1CB0F6', 0.7)}{balloon(206, 36, '#FFC800', 0.3)}{balloon(222, 48, '#CE82FF', 1)}
    <g className="xa-swing">
      <path d="M0 8Q120 68 240 8" stroke="#C9A15B" strokeWidth="1.6" fill="none" />
      {flags.map(([x, y, c]) => <g key={x}><path d={`M${x - 7} ${y - 1}h14l-7 13Z`} fill={c} /><path d={`M${x} ${y - 1}h7l-7 13Z`} fill="rgba(0,0,0,.1)" /></g>)}
    </g>
    <ellipse cx="120" cy="138" rx="116" ry="14" fill="#FFD39A" />
    {confetti.map(([x, c, d]) => <g key={x} className="xa-fall" style={{ animationDelay: `${d}s` }}><rect x={x} y="0" width="6" height="3.5" rx="1" fill={c} transform={`rotate(${x % 60} ${x} 0)`} /></g>)}
    <g transform="translate(206 112)"><rect width="22" height="18" rx="2" fill="#FF4B91" /><rect y="-4" width="22" height="6" rx="2" fill="#FF86B8" /><rect x="9" y="-4" width="4" height="22" fill="#FFC800" /><path d="M11 -4q-8-8-9 0M11 -4q8-8 9 0" stroke="#FFC800" strokeWidth="2.4" fill="none" /></g>
    <g className="xa-shadow"><ellipse cx="120" cy="131" rx="16" ry="3.5" fill="rgba(120,80,0,.16)" /></g>
    <Person x={120} y={72} r={13} dress shirt="#FF4B91" style="pony" hair="#5A3A28" bow="#FFC800" lashes skin={SKIN.tan} mood="happy" arms={[150, -150]} armCls={['xa-wave-l', 'xa-wave-r']} cls="xa-bounce" pants="#C2185B" shoes="#C2185B" />
    <Person x={52} y={90} r={12} sit shirt="#1CB0F6" style="boy" hair="#3A2A22" skin={SKIN.brown} mood="happy" hat="#58CC02" arms={[-38, 38]} armCls={['xa-clap-l', 'xa-clap-r']} />
    <Person x={188} y={90} r={12} sit shirt="#CE82FF" style="pony" hair="#E0A85A" lashes mood="happy" hat="#1CB0F6" pants="#1899D6" arms={[-38, 38]} armCls={['xa-clap-l', 'xa-clap-r']} />
  </> },

  // 5. Niña gritando con la boca bien abierta.
  shout: { bg: ['#FFF2EC', '#FFD5C4'], draw: <>
    <g className="xa-burst"><path d={burst(120, 72, 112, 76, 16)} fill="#FFB59E" opacity=".75" /></g>
    <g stroke="#FF4B4B" strokeWidth="4.5" strokeLinecap="round">
      <g className="xa-pulse"><path d="M36 50l-18-9M32 74H12M36 98l-18 9" /></g>
      <g className="xa-pulse"><path d="M204 50l18-9M208 74h20M204 98l18 9" /></g>
    </g>
    <Bust x={120} y={72} r={30} shirt="#3C3C3C" collar="round" style="curly" hair="#EE6A2E" brow="#B5421A" lashes mood="shout" headCls="xa-shake" />
  </> }
};

// Ilustraciones de la pregunta 5 (en public/aporte). Si una escena tiene imagen, se usa en vez del dibujo.
const PHOTOS = { sad: 'tono-triste', hug: 'tono-papa', talk: 'tono-cajera', party: 'tono-fiesta', shout: 'tono-grito' };

export function ExamScene({ scene, size = 220, label }) {
  const s = SCENES[scene];
  if (!s) return null;
  if (PHOTOS[scene]) {
    return <span className={`exam-scene is-photo${size < 160 ? ' is-still' : ''}`} style={{ '--scene': `${size}px`, background: `linear-gradient(${s.bg[0]}, ${s.bg[1]})` }} role="img" aria-label={label}>
      <img src={`/aporte/${PHOTOS[scene]}.webp`} alt="" draggable="false" decoding="async" />
    </span>;
  }
  return <span className={`exam-scene${size < 160 ? ' is-still' : ''}`} style={{ '--scene': `${size}px`, background: `linear-gradient(${s.bg[0]}, ${s.bg[1]})` }} role="img" aria-label={label}>
    <svg viewBox="0 0 240 150" aria-hidden="true">{s.draw}</svg>
  </span>;
}
