// Dibujos del aporte de Matemática. El dinero, el sol y la luna son SVG; los niños son las ilustraciones
// que eligió la familia (public/aporte/mate-*.webp), sobre un fondo dibujado que da la pista de cada escena.
import { darken } from './ExamScenes';

const FONT = "Nunito, 'Arial Rounded MT Bold', sans-serif";

/* ---------- Dinero ---------- */
// Radios en proporción a las monedas reales: la de 5 es más grande que la de 10.
const COINS = {
  dollar: { r: 29, c: '#FFC93C', text: '$1' },
  c25: { r: 25.5, c: '#B4BEC9', text: '25' },
  c5: { r: 22.5, c: '#CBD4DC', text: '5' },
  c10: { r: 19, c: '#B4BEC9', text: '10' },
  c1: { r: 19.5, c: '#CF8A4B', text: '1' }
};

function Coin({ x, y, kind }) {
  const { r, c, text } = COINS[kind];
  const ink = darken(c, 0.52);
  const cents = kind !== 'dollar';
  return <g transform={`translate(${x} ${y})`}>
    <ellipse cx="1" cy={r * 0.16 + 2} rx={r} ry={r} fill="rgba(20,60,90,.14)" />
    <circle r={r} fill={darken(c, 0.2)} />
    <circle r={r} cy="-1.6" fill={c} />
    <circle r={r * 0.8} cy="-1.6" fill={darken(c, 0.07)} />
    <path d={`M${-r * 0.8} -1.6a${r * 0.8} ${r * 0.8} 0 0 1 ${r * 1.6} 0a${r * 0.8} ${r * 0.72} 0 0 0 ${-r * 1.6} 0Z`} fill={darken(c, 0.2)} opacity=".55" />
    {!cents && Array.from({ length: 16 }, (_, i) => {
      const a = (i * Math.PI) / 8;
      return <circle key={i} cx={Math.cos(a) * r * 0.9} cy={Math.sin(a) * r * 0.9 - 1.6} r="1.1" fill={darken(c, 0.25)} />;
    })}
    <text y={cents ? r * 0.2 : r * 0.26} textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize={cents ? r * 0.92 : r * 0.86} fill="#fff" opacity=".55" dy="1.2">{text}</text>
    <text y={cents ? r * 0.2 : r * 0.26} textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize={cents ? r * 0.92 : r * 0.86} fill={ink}>{text}</text>
    {cents && <text y={r * 0.57} textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize={r * 0.3} fill={ink}>{text === '1' ? 'centavo' : 'centavos'}</text>}
    <path d={`M${-r * 0.72} ${-r * 0.55}A${r * 0.9} ${r * 0.9} 0 0 1 ${-r * 0.12} ${-r * 0.95}`} stroke="#fff" strokeOpacity=".75" strokeWidth={r * 0.1} strokeLinecap="round" fill="none" />
  </g>;
}

function Bill({ x, y }) {
  const one = (cx, cy) => <g key={`${cx}${cy}`}><ellipse cx={cx} cy={cy} rx="11" ry="9" fill="#E9F3DC" /><text x={cx} y={cy + 5.4} textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="15.5" fill="#2F6B4A">1</text></g>;
  return <g transform={`translate(${x} ${y})`}>
    <rect x="2" y="5" width="190" height="84" rx="5" fill="rgba(20,60,90,.14)" />
    <rect width="190" height="84" rx="5" fill="#EAF2DA" />
    <rect x="5" y="5" width="180" height="74" rx="4" fill="#4E8D68" />
    <path d="M17 14h156q-2 8 6 9v38q-8 1-6 9h-156q2-8-6-9v-38q8-1 6-9Z" fill="#DDEBC8" />
    {one(18, 17)}{one(172, 17)}{one(18, 67)}{one(172, 67)}
    <circle cx="47" cy="42" r="11.5" fill="#9DB79A" /><circle cx="47" cy="42" r="8" fill="#DDEBC8" /><path d="M47 35.5l1.9 4.3l4.6.4l-3.5 3l1.1 4.5l-4.1-2.4l-4.1 2.4l1.1-4.5l-3.5-3l4.6-.4Z" fill="#7C9C7C" />
    <circle cx="143" cy="42" r="12" fill="#2EA567" /><circle cx="143" cy="42" r="8.5" fill="none" stroke="#DDEBC8" strokeWidth="1.5" /><path d="M138 42l3.6 3.8l6.6-7.4" stroke="#DDEBC8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <ellipse cx="95" cy="42" rx="23" ry="29" fill="#2F6B4A" />
    <clipPath id="exam-bill"><ellipse cx="95" cy="42" rx="20" ry="26" /></clipPath>
    <g clipPath="url(#exam-bill)">
      <rect x="70" y="10" width="50" height="64" fill="#7FAE8C" />
      <path d="M71 78c0-15 10-21 24-21s24 6 24 21Z" fill="#2F6B4A" /><path d="M89 56h12l-3 12h-6Z" fill="#F4F8EA" />
      <ellipse cx="82" cy="44" rx="7" ry="9" fill="#F4F8EA" /><ellipse cx="108" cy="44" rx="7" ry="9" fill="#F4F8EA" />
      <ellipse cx="95" cy="40" rx="11" ry="14.5" fill="#DDEBC8" />
      <path d="M81 40c-2-14 5-22 14-22s16 8 14 22c-2-7-5-11-14-11s-12 4-14 11Z" fill="#F4F8EA" />
      <circle cx="91" cy="40" r="1.5" fill="#2F6B4A" /><circle cx="99" cy="40" r="1.5" fill="#2F6B4A" /><path d="M91.5 47.5q3.5 1.8 7 0" stroke="#2F6B4A" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </g>
    <rect x="58" y="69" width="74" height="12" rx="6" fill="#2F6B4A" /><text x="95" y="78.3" textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="9" letterSpacing="1" fill="#EAF2DA">UN DÓLAR</text>
  </g>;
}

const twinkle = (x, y, k, c, delay = 0) => <g key={`${x}-${y}`} className="xa-twinkle" style={{ animationDelay: `${delay}s` }}>
  <path transform={`translate(${x} ${y}) scale(${k})`} d="M0-6Q1-1 6 0Q1 1 0 6Q-1 1-6 0Q-1-1 0-6Z" fill={c} />
</g>;

const Photo = ({ name, x, y, w, h, align = 'xMidYMax' }) => <image className="xa-photo" href={`/aporte/mate-${name}.webp`} x={x} y={y} width={w} height={h} preserveAspectRatio={`${align} meet`} />;

/* ---------- Lienzos ---------- */
const MARCO = '0 0 240 180';
const TILE = '0 0 160 120';

const ART = {
  // 1a. Billete de $1, moneda de $1, 25, 10, 10 y 5 centavos = $2,50
  money1: { box: '0 0 320 200', bg: ['#EAF6FF', '#D3ECFF'], draw: <>
    <path d="M22 120c-14-40 30-88 104-98c70-10 160-14 178 40c12 40 0 100-60 112c-70 14-200 18-222-54Z" fill="#BFE3FB" />
    <Bill x={20} y={18} />
    <Coin x={264} y={62} kind="dollar" />
    <Coin x={66} y={154} kind="c25" /><Coin x={132} y={156} kind="c10" /><Coin x={190} y={156} kind="c10" /><Coin x={252} y={154} kind="c5" />
    {twinkle(289, 33, 1.3, '#fff')}{twinkle(90, 130, 0.9, '#fff', 1.2)}
  </> },
  // 1b. Dos monedas de $1, diez de 1 centavo, 25, 5 y 10 centavos = $2,50
  money2: { box: '0 0 320 200', bg: ['#F4FBE9', '#E1F4C8'], draw: <>
    <path d="M16 116c-12-50 30-96 110-102c80-6 176-10 184 50c6 50-6 108-70 116c-80 10-206 14-224-64Z" fill="#CDEBA8" />
    <Coin x={50} y={42} kind="dollar" /><Coin x={118} y={42} kind="dollar" />
    {[178, 226, 274].map((x) => <Coin key={x} x={x} y={44} kind="c1" />)}
    {[42, 98, 154, 210, 266].map((x) => <Coin key={x} x={x} y={100} kind="c1" />)}
    {[42, 92].map((x) => <Coin key={x} x={x} y={156} kind="c1" />)}
    <Coin x={148} y={155} kind="c25" /><Coin x={210} y={156} kind="c5" /><Coin x={266} y={156} kind="c10" />
    {twinkle(74, 16, 1.3, '#fff')}{twinkle(143, 17, 1.1, '#fff', 1)}
  </> },

  // 2. Las tardes de Marco
  tarea: { box: MARCO, bg: ['#EAF6FF', '#CFEAFC'], draw: <Photo name="tarea" x={10} y={8} w={220} h={166} /> },
  basket: { box: MARCO, bg: ['#FFF3E2', '#FFDDB0'], draw: <>
    <rect y="140" width="240" height="40" fill="#F2B56E" /><path d="M0 153h240M0 167h240" stroke="#DE9A4F" strokeWidth="1.5" opacity=".6" />
    <ellipse cx="121" cy="170" rx="70" ry="5" fill="rgba(120,60,0,.18)" />
    <Photo name="jugar" x={30} y={6} w={180} h={166} />
  </> },
  comer: { box: MARCO, bg: ['#F0FBEA', '#D3F2C4'], draw: <Photo name="comer" x={20} y={6} w={200} h={168} /> },

  // 3. Momentos del día
  sol: { box: TILE, bg: ['#BFE9FF', '#9ADBFB'], draw: <Sun x={80} y={60} k={1.3} /> },
  nubes: { box: TILE, bg: ['#8CCBF5', '#6DB6EA'], draw: <>
    <Sun x={80} y={52} k={1.2} />
    <g className="xa-drift"><path d="M22 96c0-9 7-15 15-15c3-9 17-12 23-3c5-8 20-8 25 1c6-7 19-5 22 4c10-2 21 4 21 14c0 8-6 13-14 13H36c-8 0-14-6-14-14Z" fill="#fff" /><path d="M22 97c1 8 7 13 14 13h78c8 0 14-5 14-13c-3 4-8 6-14 6H36c-6 0-11-2-14-6Z" fill="#D8ECFA" /></g>
  </> },
  luna: { box: TILE, bg: ['#123A7A', '#0B2657'], draw: <>
    <g className="xa-rock"><path d="M88 18a44 44 0 1 1-40 66a38 38 0 0 0 40-66Z" fill="#FFF4C9" /><path d="M48 84a44 44 0 0 0 83-12a44 44 0 0 1-83 12Z" fill="#E9D38B" opacity=".7" /><circle cx="112" cy="50" r="4" fill="#EBDCA2" /><circle cx="106" cy="78" r="5.5" fill="#EBDCA2" /></g>
    {twinkle(28, 26, 1.7, '#fff')}{twinkle(56, 44, 0.9, '#FFE27A', 0.8)}{twinkle(24, 72, 1, '#fff', 1.6)}{twinkle(142, 24, 1.1, '#FFE27A', 1.1)}{twinkle(140, 98, 1.2, '#fff', 0.4)}{twinkle(40, 104, 0.9, '#FFE27A', 2)}
  </> },

  // 3. Actividades
  pijama: { box: TILE, bg: ['#C9D2F7', '#A9B8EC'], draw: <Photo name="pijama" x={15} y={3} w={130} h={114} /> },
  // La ventana con el sol entre nubes es la pista de la hoja para unir «Despertarse».
  despertar: { box: TILE, bg: ['#FFF3D6', '#FFE2A8'], draw: <>
    <rect x="7" y="9" width="46" height="46" rx="4" fill="#fff" /><rect x="11" y="13" width="38" height="38" rx="2" fill="#8CCBF5" />
    <Sun x={30} y={29} k={0.36} plain /><path d="M17 43c0-4 4-6 7-4c3-5 9-4 11 0c4-2 9 1 9 4c0 3-2 5-5 5H22c-3 0-5-2-5-5Z" fill="#fff" />
    <Photo name="despertar" x={38} y={5} w={120} h={111} />
  </> },
  parque: { box: TILE, bg: ['#BDEBFF', '#DDF6E0'], draw: <>
    <path d="M0 56q40-12 80-4t80-6v74H0Z" fill="#8ADB57" /><path d="M0 84q60-12 160 0v36H0Z" fill="#6CC93A" />
    <path d="M137 92c2-16 1-30-3-42h12c-2 14-2 28 2 42Z" fill="#8F6039" />
    <circle cx="124" cy="36" r="16" fill="#4CAF3A" /><circle cx="154" cy="36" r="17" fill="#4CAF3A" /><circle cx="140" cy="22" r="19" fill="#5FC447" />
    <path d="M10 34v58M36 34v58" stroke="#C98240" strokeWidth="5" strokeLinecap="round" /><path d="M2 36L23 10L44 36Z" fill="#FF4B4B" /><path d="M23 10L44 36H31Z" fill="#C92F2F" opacity=".5" />
    <rect x="8" y="56" width="31" height="6" rx="2" fill="#E8A25C" /><path d="M10 70h26M10 81h26" stroke="#E8A25C" strokeWidth="3" />
    <path d="M38 58q10 2 16 14t18 16" stroke="#1899D6" strokeWidth="11" strokeLinecap="round" fill="none" /><path d="M38 56q10 2 16 14t18 16" stroke="#4CC4FF" strokeWidth="6" strokeLinecap="round" fill="none" />
    <Photo name="parque" x={21} y={2} w={118} h={116} />
  </> }
};

function Sun({ x, y, k, plain }) {
  const rays = [];
  for (let i = 0; i < 28; i++) {
    const a = (i * Math.PI) / 14;
    const r = i % 2 ? 26 : 35;
    rays.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`);
  }
  return <g transform={`translate(${x} ${y}) scale(${k})`}>
    <g className={plain ? undefined : 'xa-spin'}><path d={`M${rays.join('L')}Z`} fill="#FFD84D" stroke="#FFD84D" strokeWidth="3" strokeLinejoin="round" /></g>
    <circle r="24" fill="#FFB800" /><path d="M17 -17a24 24 0 0 1-34 34a30 30 0 0 0 34-34Z" fill="#F09A00" opacity=".45" /><path d="M-15 -10q5-7 13-8" stroke="#fff" strokeOpacity=".65" strokeWidth="4" strokeLinecap="round" fill="none" />
    {!plain && <>
      <g className="xa-blink"><circle cx="-8" cy="-1" r="3.4" fill="#4A2A12" /><circle cx="8" cy="-1" r="3.4" fill="#4A2A12" /><circle cx="-6.8" cy="-2.3" r="1.2" fill="#fff" /><circle cx="9.2" cy="-2.3" r="1.2" fill="#fff" /></g>
      <path d="M-5 5.5h10q0 6.5-5 6.5t-5-6.5Z" fill="#A5361F" /><ellipse cx="-14" cy="6" rx="3.6" ry="2.2" fill="#FF6B4A" opacity=".55" /><ellipse cx="14" cy="6" rx="3.6" ry="2.2" fill="#FF6B4A" opacity=".55" />
    </>}
  </g>;
}

export default function MathArt({ art, size = 420, label, still }) {
  const s = ART[art];
  if (!s) return null;
  const [, , w, h] = s.box.split(' ');
  return <span className={`exam-scene${still ? ' is-still' : ''}`} style={{ '--scene': `${size}px`, aspectRatio: `${w} / ${h}`, background: `linear-gradient(${s.bg[0]}, ${s.bg[1]})` }} role="img" aria-label={label}>
    <svg viewBox={s.box} aria-hidden="true">{s.draw}</svg>
  </span>;
}
