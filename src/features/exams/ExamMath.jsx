// Dibujos del aporte de Matemática, fieles a la hoja de la profe: dinero, las tardes de Marco,
// los momentos del día y las actividades. Mismo estilo plano de ExamScenes (sin contornos, articulado).
import { HeadLocal, Hand, Person, SKIN, darken } from './ExamScenes';

const FONT = "Nunito, 'Arial Rounded MT Bold', sans-serif";
const AFRO = { style: 'afro', hair: '#3B2522', skin: SKIN.brown };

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

/* ---------- Piezas articuladas ---------- */
const pts = (p) => `M${p.map((q) => q.join(' ')).join('L')}`;
// Brazo o pierna: hombro → codo → muñeca. `sleeve` cubre parte del primer tramo.
function Limb({ p, skin = SKIN.brown, w = 11, sleeve, t = 0.6, back }) {
  const [a, b] = p;
  const mid = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={pts(p)} stroke={back ? skin[1] : skin[0]} strokeWidth={w} />
    {sleeve && <path d={pts([a, mid])} stroke={sleeve} strokeWidth={w * 1.45} />}
  </g>;
}
const Head = ({ x, y, k, tilt = 0, cls, children, ...head }) => <g transform={`translate(${x} ${y}) scale(${k})`}>
  <g className={cls}><g transform={`rotate(${tilt})`}><HeadLocal {...head} />{children}</g></g>
</g>;

const Beads = ({ y, n, c, x = 0 }) => Array.from({ length: n }, (_, i) => <rect key={i} x={x + i * 6.2} y={y - 3.6} width="5.4" height="7.2" rx="2.6" fill={c} />);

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

  // 2a. Marco hace la tarea con su ábaco.
  tarea: { box: MARCO, bg: ['#EAF6FF', '#CFEAFC'], draw: <>
    <rect x="86" y="86" width="86" height="60" rx="12" fill="#A9B4C2" />
    <path d="M94 150c-2-34 10-48 36-48s38 14 36 48Z" fill="#FFB020" /><path d="M146 104c14 6 21 20 20 46h-16c2-20 1-34-4-46Z" fill="#E08F00" opacity=".5" />
    <rect x="121" y="88" width="18" height="18" rx="6" fill={SKIN.brown[1]} /><path d="M118 103q12 9 24 0" stroke="#E08F00" strokeWidth="4" strokeLinecap="round" fill="none" />
    <Head x={130} y={60} k={1.65} tilt={-4} cls="xa-listen" {...AFRO} mood="joy" />
    <rect x="8" y="138" width="224" height="14" rx="6" fill="#B07B4F" /><rect x="8" y="146" width="224" height="7" rx="3.5" fill="#8F6039" />
    <path d="M26 152h12v28H26ZM202 152h12v28h-12Z" fill="#8F6039" />
    <g>
      <path d="M20 138L28 74h52l8 64" stroke="#E8A25C" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <path d="M22 132h64" stroke="#C98240" strokeWidth="5" />
      {[86, 97, 108, 119].map((y) => <path key={y} d={`M${27 - (y - 80) * 0.1} ${y}h${54 + (y - 80) * 0.22}`} stroke="#9AA7B5" strokeWidth="1.6" />)}
      <Beads x={32} y={86} n={5} c="#FF4B4B" /><Beads x={30} y={97} n={6} c="#1CB0F6" />
      <g className="xa-bead"><Beads x={30} y={108} n={4} c="#FFC800" /></g><Beads x={29} y={119} n={7} c="#58CC02" />
    </g>
    <g className="xa-count">
      <Limb p={[[101, 114], [92, 132], [80, 112]]} sleeve="#FFB020" t={0.5} />
      <Hand x={76} y={106} r={6.6} rot={-24} skin={SKIN.brown} mirror />
    </g>
    <path d="M136 134l52-6l28 10h-66Z" fill="#fff" /><path d="M136 134l52-6l2 .8l-46 7Z" fill="#DCE6EF" /><path d="M136 134l14 5h66l2-1.5v3h-70l-12-4.5Z" fill="#FF5A5A" />
    <path d="M158 134l34-3.6M166 136.5l34-3" stroke="#A9C6DE" strokeWidth="1.6" strokeLinecap="round" />
    <g className="xa-write">
      <path d="M176 131l12-18" stroke="#1CB0F6" strokeWidth="4" strokeLinecap="round" /><path d="M176 131l2-5.5l2.6 1.6Z" fill="#3A2A22" />
      <Limb p={[[160, 114], [184, 132], [184, 121]]} sleeve="#FFB020" t={0.5} />
      <Hand x={183} y={119} r={6.4} rot={18} skin={SKIN.brown} />
    </g>
  </> },

  // 2b. Marco juega baloncesto.
  basket: { box: MARCO, bg: ['#FFF3E2', '#FFDDB0'], draw: <>
    <rect y="146" width="240" height="34" fill="#F2B56E" /><path d="M0 158h240M0 170h240" stroke="#DE9A4F" strokeWidth="1.5" opacity=".6" />
    <g className="xa-hoop"><rect x="196" y="14" width="36" height="28" rx="3" fill="#fff" /><rect x="205" y="22" width="18" height="13" rx="1.5" fill="none" stroke="#FF4B4B" strokeWidth="2.6" /><path d="M202 42h24" stroke="#FF6B2C" strokeWidth="4" strokeLinecap="round" /><path d="M204 44l3 15h14l3-15M209 44l2 15M219 44l-2 15M205.5 51h17" stroke="#fff" strokeWidth="1.8" fill="none" /></g>
    <ellipse cx="130" cy="166" rx="56" ry="5" fill="rgba(120,60,0,.16)" />
    <g className="xa-dribble">
      <Limb p={[[150, 78], [174, 92], [186, 112]]} back w={11} />
      <Hand x={189} y={118} r={6.6} rot={150} skin={[SKIN.brown[1], darken(SKIN.brown[1], .15)]} />
      <Limb p={[[122, 124], [100, 138], [98, 158]]} w={13} /><Limb p={[[144, 124], [168, 138], [170, 158]]} w={13} back />
      <path d="M98 150v6M170 150v6" stroke="#fff" strokeWidth="13" />
      <path d="M106 156v9a2 2 0 0 1-2 2H82c-3 0-3-6 1-7c4-1 6-2 8-4Z" fill="#2B3E73" /><path d="M80 164h26v2.5a1.5 1.5 0 0 1-1.5 1.5H81a2 2 0 0 1-1-4Z" fill="#FFC800" />
      <path d="M162 156v9a2 2 0 0 0 2 2h22c3 0 3-6-1-7c-4-1-6-2-8-4Z" fill="#2B3E73" /><path d="M188 164h-26v2.5a1.5 1.5 0 0 0 1.5 1.5H187a2 2 0 0 0 1-4Z" fill="#FFC800" />
      <path d="M114 108h38l10 24a3 3 0 0 1-2 4l-15 3l-12-13l-12 13l-15-3a3 3 0 0 1-2-4Z" fill="#2B3E73" /><path d="M106 130l-1.5 5l15 3M160 130l1.5 5l-15 3" stroke="#FFC800" strokeWidth="2.6" fill="none" />
      <rect x="125" y="60" width="16" height="16" rx="5" fill={SKIN.brown[1]} />
      <path d="M116 70h34q-4 8 2 16v24h-38v-24q6-8 2-16Z" fill="#FFC020" /><path d="M142 70h8q-4 8 2 16v24h-10Z" fill="#E08F00" opacity=".45" />
      <path d="M124 69l9 12l9-12" stroke="#2B3E73" strokeWidth="4" strokeLinejoin="round" fill="none" />
      <text x="132" y="103" textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="17" fill="#2B3E73">7</text>
      <Head x={133} y={42} k={1.18} tilt={-5} {...AFRO} mood="joy" />
      <Limb p={[[117, 78], [92, 84], [72, 98]]} w={11} />
      <Hand x={66} y={101} r={6.8} rot={-112} skin={SKIN.brown} mirror />
    </g>
    <g className="xa-ballshadow"><ellipse cx="54" cy="166" rx="15" ry="3.6" fill="rgba(120,60,0,.22)" /></g>
    <g className="xa-ball">
      <circle cx="54" cy="122" r="18" fill="#F58220" /><path d="M66 109a18 18 0 0 1-22 28a19 19 0 0 0 22-28Z" fill="rgba(120,40,0,.18)" />
      <path d="M36 122h36M54 104v36M41 109.5q11 12.5 0 25M67 109.5q-11 12.5 0 25" stroke="#7A3A10" strokeWidth="2" fill="none" />
      <path d="M43 113q4-5 9-5.5" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
    <path className="xa-beep" d="M28 112q-4 9 0 19M20 107q-6 14 0 28" stroke="#C97A34" strokeWidth="2.4" strokeLinecap="round" fill="none" />
  </> },

  // 2c. Marco come.
  comer: { box: MARCO, bg: ['#F0FBEA', '#D3F2C4'], draw: <>
    <rect x="76" y="82" width="92" height="62" rx="14" fill="#FFB84D" /><rect x="86" y="92" width="72" height="46" rx="9" fill="#E89A2A" />
    <path d="M86 150c-2-34 10-48 36-48s38 14 36 48Z" fill="#22B8CF" /><path d="M138 104c14 6 21 20 20 46h-16c2-20 1-34-4-46Z" fill="#0E8FA6" opacity=".5" />
    <path d="M90 122h64l2 10H88Z" fill="#fff" opacity=".9" />
    <rect x="113" y="88" width="18" height="18" rx="6" fill={SKIN.brown[1]} /><path d="M110 103q12 9 24 0" stroke="#0E8FA6" strokeWidth="4" strokeLinecap="round" fill="none" />
    <Head x={122} y={60} k={1.65} tilt={3} cls="xa-munch" {...AFRO} mood="chew" />
    <g transform="translate(-5 1)"><g className="xa-bite">
      <path d="M129 82c6-5 14-5 21 0l-3 9c-6-3-11-3-16-1Z" fill="#FFF3C9" /><path d="M129 82q-2 4 2 8" stroke="#F0DC9A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M145 79c12 3 22 12 27 25l-7 4c-6-9-13-15-22-17Z" fill="#FFD43B" /><path d="M143 91c9 2 16 8 22 17l3-2c-6-9-13-16-23-19Z" fill="#E0AE12" />
      <path d="M147 80c3-8 9-12 17-11c-4 4-7 8-8 14Z" fill="#FFE066" /><path d="M144 90c-1 8 2 14 9 18c0-6-1-11-3-15Z" fill="#F2C21B" />
      <Limb p={[[150, 114], [184, 132], [170, 104]]} sleeve="#22B8CF" t={0.45} />
      <Hand x={167} y={98} r={7} rot={-40} skin={SKIN.brown} />
    </g></g>
    <rect x="12" y="138" width="216" height="14" rx="6" fill="#3F7FE0" /><rect x="12" y="146" width="216" height="7" rx="3.5" fill="#2C62B8" />
    <path d="M30 152h12v28H30ZM198 152h12v28h-12Z" fill="#2C62B8" />
    <ellipse cx="54" cy="137" rx="24" ry="5" fill="#fff" /><ellipse cx="54" cy="135.5" rx="17" ry="3" fill="#DCE6EF" /><circle cx="48" cy="131" r="5" fill="#FF4B4B" /><circle cx="58" cy="131.5" r="4.6" fill="#7ED321" /><path d="M48 126q1-3 4-3" stroke="#58A700" strokeWidth="1.8" fill="none" />
    <Limb p={[[94, 114], [82, 130], [100, 132]]} sleeve="#22B8CF" t={0.55} /><Hand x={106} y={132} r={6.2} rot={80} skin={SKIN.brown} />
    <ellipse cx="138" cy="138" rx="28" ry="5.5" fill="#E33B3B" /><ellipse cx="138" cy="136.5" rx="21" ry="3.4" fill="#FF6B6B" />
    <path d="M118 135c0-9 9-13 20-13s20 4 20 13q-20 5-40 0Z" fill="#E0A052" /><path d="M126 126l5 6M135 124l5 7M145 125l4 6" stroke="#FBE0B0" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M196 116h18l-2.5 22h-13Z" fill="#fff" opacity=".95" /><path d="M197 122h16l-1.8 16h-12.4Z" fill="#FF9F43" /><path d="M200 119l1.5 16" stroke="#fff" strokeOpacity=".7" strokeWidth="2.4" strokeLinecap="round" />
  </> },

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
  pijama: { box: TILE, bg: ['#A9B8EC', '#8FA0DF'], draw: <>
    <ellipse cx="80" cy="112" rx="66" ry="7" fill="#7183C9" />
    <Person x={44} y={42} r={17} style="wavy" hair="#8A5030" mood="smile" shirt="#FFFFFF" pants={SKIN.light[0]} shoes="#7A3B3B" arms={[14, -48]} />
    <path d="M31 78h26l6 16H25Z" fill="#E0384C" /><path d="M50 78h7l6 16H51Z" fill="#B3263A" opacity=".6" /><path d="M36 78l-3 16M44 78v16" stroke="#B3263A" strokeWidth="1.4" />
    <path d="M38 62h12l-6 7Z" fill="#E0384C" />
    <Person x={116} y={42} r={17} style="pony" hair="#23305C" mood="joy" shirt="#8EE3C2" pants="#8EE3C2" shoes="#FF86B8" arms={[52, -12]} skin={SKIN.light} />
    {[[110, 68], [120, 72], [112, 80], [123, 84], [110, 98], [122, 100]].map(([x, y]) => <path key={`${x}${y}`} transform={`translate(${x} ${y}) scale(.36)`} d="M0-6Q1-1 6 0Q1 1 0 6Q-1 1-6 0Q-1-1 0-6Z" fill="#fff" />)}
    <g className="xa-swing">
      <path d="M66 70l8-5q6 5 12 0l9 4l5 11l-7 4l-3-4v18H71V81l-4 4l-7-6Z" fill="#FFD84D" /><path d="M86 65l9 4l5 11l-7 4l-3-4v18h-6Z" fill="#E5A400" opacity=".45" />
      {[[76, 78], [83, 86], [76, 93]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="1.8" fill="#FF7A59" />)}
    </g>
    <Hand x={65} y={74} r={4} rot={40} /><Hand x={96} y={74} r={4} rot={-40} />
  </> },
  despertar: { box: TILE, bg: ['#FFF3D6', '#FFE2A8'], draw: <>
    <rect x="12" y="12" width="52" height="50" rx="4" fill="#fff" /><rect x="16" y="16" width="44" height="42" rx="2" fill="#A6DDFB" />
    <g transform="translate(36 34)"><Sun x={0} y={0} k={0.36} plain /></g><path d="M22 48c0-5 5-7 8-5c3-5 10-4 12 0c5-2 10 1 10 5c0 3-2 5-5 5H27c-3 0-5-2-5-5Z" fill="#fff" /><path d="M38 16v42" stroke="#fff" strokeWidth="2.6" />
    <path d="M10 10h12q4 26-6 54h-6ZM66 10H54q-4 26 6 54h6Z" fill="#4DC4A8" /><rect x="6" y="7" width="64" height="5" rx="2.5" fill="#B07B4F" />
    <path d="M136 46h10a6 6 0 0 1 6 6v58h-16Z" fill="#8F6039" /><rect x="30" y="78" width="12" height="32" rx="4" fill="#8F6039" />
    <rect x="34" y="84" width="108" height="20" rx="5" fill="#fff" /><rect x="34" y="98" width="110" height="9" rx="3" fill="#B07B4F" />
    <path d="M106 84c-2-12 6-18 16-18s16 6 14 18Z" fill="#fff" /><path d="M126 67c8 2 11 8 10 17h-9c2-6 2-12-1-17Z" fill="#DCE6EF" />
    <path d="M80 90c-2-20 4-28 18-28s20 8 18 28Z" fill="#FF9F43" />
    <g className="xa-stretch-l"><Limb p={[[84, 76], [68, 58], [74, 40]]} w={7.5} sleeve="#FF9F43" t={0.6} /><Hand x={75} y={35} r={4.4} rot={10} skin={SKIN.brown} /></g>
    <g className="xa-stretch-r"><Limb p={[[112, 76], [128, 58], [122, 40]]} w={7.5} sleeve="#FF9F43" t={0.6} /><Hand x={121} y={35} r={4.4} rot={-10} skin={SKIN.brown} mirror /></g>
    <Head x={98} y={46} k={0.92} {...AFRO} mood="yawn" />
    <path d="M36 86c18-7 34-7 50 0c14-7 26-5 34 0v14a5 5 0 0 1-5 5H36Z" fill="#3DBE8B" /><path d="M36 98c26 5 54 5 84 0v2a5 5 0 0 1-5 5H36Z" fill="#279B6D" /><path d="M54 88q4 6 2 12M76 86q4 7 2 14M100 86q2 7 0 14" stroke="#279B6D" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </> },
  parque: { box: TILE, bg: ['#BDEBFF', '#DDF6E0'], draw: <>
    <path d="M0 66q40-14 80-4t80-6v64H0Z" fill="#8ADB57" /><path d="M0 88q60-12 160 0v32H0Z" fill="#6CC93A" />
    <path d="M126 92c2-16 2-26-4-36l7-2l4 10l8-12l5 4c-8 12-10 22-8 36Z" fill="#8F6039" />
    <g className="xa-drift"><circle cx="112" cy="34" r="17" fill="#4CAF3A" /><circle cx="150" cy="34" r="18" fill="#4CAF3A" /><circle cx="131" cy="22" r="20" fill="#5FC447" /><circle cx="130" cy="42" r="14" fill="#5FC447" /></g>
    {[[116, 28], [146, 22], [134, 40]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.6" fill="#FF5A5A" />)}
    <path d="M22 36v58M50 36v58" stroke="#C98240" strokeWidth="5" strokeLinecap="round" /><path d="M14 38L36 14L58 38Z" fill="#FF4B4B" /><path d="M36 14L58 38H44Z" fill="#C92F2F" opacity=".5" />
    <rect x="20" y="60" width="32" height="6" rx="2" fill="#E8A25C" /><path d="M22 74h28M22 84h28" stroke="#E8A25C" strokeWidth="3" />
    <path d="M52 62q10 2 18 16t20 18" stroke="#1899D6" strokeWidth="11" strokeLinecap="round" fill="none" /><path d="M52 60q10 2 18 16t20 18" stroke="#4CC4FF" strokeWidth="6" strokeLinecap="round" fill="none" />
    <Person x={36} y={42} r={6.5} style="pony" hair="#5A3A28" mood="happy" shirt="#FFC800" pants="#1899D6" arms={[40, -40]} />
    <g className="xa-slide"><Person x={70} y={58} r={7.5} sit style="boy" hair="#3A2A22" skin={SKIN.tan} mood="happy" shirt="#FF9600" pants="#2B3E73" arms={[140, -140]} armCls={['xa-wave-l', 'xa-wave-r']} /></g>
    <Person x={20} y={82} r={8} {...AFRO} mood="happy" shirt="#FF4B4B" pants="#4B4B4B" arms={[150, -20]} armCls={['xa-wave-l']} cls="xa-bounce" />
    <Person x={108} y={78} r={8.5} style="wavy" hair="#C46A2E" lashes mood="happy" dress shirt="#CE82FF" pants={SKIN.light[0]} arms={[130, -130]} armCls={['xa-wave-l', 'xa-wave-r']} cls="xa-bounce" />
    <Person x={146} y={80} r={8.5} style="boy" hair="#3A2A22" mood="happy" shirt="#1CB0F6" pants="#3C5A80" arms={[60, -30]} />
    <circle className="xa-bob" cx="128" cy="110" r="5" fill="#FF4B91" />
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
