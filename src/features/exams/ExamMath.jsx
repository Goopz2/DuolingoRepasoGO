// Dibujos del aporte de Matemática. El sol y la luna son SVG; el dinero y los niños son las imágenes que
// eligió la familia (public/aporte/mate-*.webp), sobre un fondo dibujado que da la pista de cada escena.

const twinkle = (x, y, k, c, delay = 0) => <g key={`${x}-${y}`} className="xa-twinkle" style={{ animationDelay: `${delay}s` }}>
  <path transform={`translate(${x} ${y}) scale(${k})`} d="M0-6Q1-1 6 0Q1 1 0 6Q-1 1-6 0Q-1-1 0-6Z" fill={c} />
</g>;

const Photo = ({ name, x, y, w, h, still }) => <image className={still ? undefined : 'xa-photo'} href={`/aporte/mate-${name}.webp`} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid meet" />;

/* ---------- Lienzos ---------- */
const MARCO = '0 0 240 180';
const TILE = '0 0 160 120';

const ART = {
  // 1a. Billete de $1, moneda de $1, 25, 10, 10 y 5 centavos = $2,50
  money1: { box: '0 0 320 190', bg: ['#EAF6FF', '#D3ECFF'], draw: <Photo name="dinero1" x={8} y={8} w={304} h={174} still /> },
  // 1b. Dos monedas de $1, diez de 1 centavo, 25, 5 y 10 centavos = $2,50
  money2: { box: '0 0 320 220', bg: ['#F4FBE9', '#E1F4C8'], draw: <Photo name="dinero2" x={8} y={8} w={304} h={204} still /> },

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
