// Banners de lujo: escenas completas en varias capas. El movimiento está en styles/premium.css.
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, (i * 61.8) % 100, (i * 37.3) % 100));
const Svg = ({ children, at = 'xMidYMax' }) => <svg viewBox="0 0 400 160" preserveAspectRatio={`${at} slice`}>{children}</svg>;
const windows = (x, y, w, h, seed) => many(Math.floor((w / 8) * (h / 11)), (i) => { const c = Math.floor(w / 8); return (i * 7 + seed) % 5 < 2 ? <rect key={i} className={(i + seed) % 9 ? '' : 'tw'} x={x + 4 + (i % c) * 8} y={y + 6 + Math.floor(i / c) * 11} width="3.6" height="5" fill="#ffd97a" /> : null; });
const tower = (x, w, h, fill, seed) => <g key={x}><rect x={x} y={160 - h} width={w} height={h + 4} fill={fill} />{windows(x, 160 - h, w, h, seed)}</g>;

export const PREMIUM = {
  // Ciudad de noche con un reflector y una figura con capa
  city: <Svg>
    {many(22, (i, x, y) => <circle key={i} className="tw" style={{ animationDelay: `${-i * 0.4}s` }} cx={x * 4} cy={y * 0.7} r={0.8 + (i % 3) * 0.4} fill="#fff" />)}
    <circle cx="308" cy="42" r="25" fill="#ffeebc" /><circle cx="300" cy="36" r="5" fill="#f2dba0" /><circle cx="316" cy="50" r="7" fill="#f2dba0" />
    <g className="beam"><path d="M96 124L30-30H110Z" fill="#fff6c4" opacity=".28" /></g>
    {[[0, 40, 70], [44, 34, 92], [150, 44, 84], [226, 36, 100], [280, 46, 76], [348, 52, 94]].map(([x, w, h], i) => tower(x, w, h, '#2a2f66', i))}
    {[[14, 46, 48], [76, 40, 40], [122, 38, 62], [186, 48, 50], [256, 38, 64], [318, 42, 52], [366, 40, 66]].map(([x, w, h], i) => tower(x, w, h, '#161a3f', i + 3))}
    <g transform="translate(140 98)"><path className="cape" d="M0-12C-12-8-22 2-34-2C-24 8-12 10 2 4Z" fill="#e0353f" /><path d="M-4 0L-3-13Q0-17 4-13L5 0Z" fill="#0b0e26" /><circle cx="1" cy="-19" r="4.4" fill="#0b0e26" /></g>
  </Svg>,
  // Bosque oscuro bajo una tormenta roja, con un portal
  under: <Svg>
    {[[60, 30, 90], [180, 18, 120], [320, 34, 100]].map(([x, y, w], i) => <ellipse key={x} className="fog" style={{ animationDelay: `${-i * 3}s` }} cx={x} cy={y} rx={w} ry="26" fill="#7a1020" opacity=".7" />)}
    <path className="strike" d="M250-4L238 26L250 28L230 62L244 60L228 92" fill="none" stroke="#ffb3a6" strokeWidth="3" strokeLinejoin="round" /><path className="strike is-late" d="M96-4L108 24L98 28L116 56" fill="none" stroke="#ff8a7a" strokeWidth="2.5" strokeLinejoin="round" />
    <g className="rift"><ellipse cx="306" cy="98" rx="24" ry="44" fill="#ff3b2f" opacity=".35" /><ellipse cx="306" cy="98" rx="14" ry="34" fill="#ff6a3d" /><ellipse cx="306" cy="98" rx="7" ry="26" fill="#ffe0a8" /></g>
    {[18, 70, 128, 192, 250, 356, 392].map((x, i) => <path key={x} d={`M${x} 164L${x + 3} 92L${x - 14} 70M${x + 3} 96L${x + 2} ${48 + (i % 3) * 10}M${x + 3} 106L${x + 22} 80L${x + 20} 64M${x + 10} 96L${x + 28} 94`} fill="none" stroke="#12060d" strokeWidth={5 - (i % 2)} strokeLinecap="round" />)}
    <path d="M0 146Q60 130 130 142T270 138T400 144V164H0Z" fill="#12060d" /><path d="M-4 150C60 120 90 160 150 138S250 158 300 140" fill="none" stroke="#2b0c18" strokeWidth="6" />
    {[[150, 0], [174, 3], [196, 1]].map(([x, y]) => <g key={x} transform={`translate(${x} ${136 + y})`} stroke="#12060d" strokeWidth="1.8" fill="none"><circle cx="-6" cy="4" r="4.6" /><circle cx="6" cy="4" r="4.6" /><path d="M-6 4L-1-3H5L6 4M-1-3L1 4" /><path d="M0-4L2-11" strokeWidth="4" strokeLinecap="round" /><circle cx="2.5" cy="-15" r="3" fill="#12060d" /></g>)}
    {many(26, (i, x) => <circle key={i} className="ash" style={{ animationDelay: `${-i * 0.55}s` }} cx={x * 4} cy="-6" r={0.9 + (i % 3) * 0.5} fill="#ffd9cf" />)}
  </Svg>,
  // Puerta roja, monte nevado y pétalos
  dojo: <Svg>
    <circle cx="200" cy="66" r="44" fill="#ff5a4d" /><path d="M60 150L164 52Q200 30 236 52L340 150Z" fill="#6b7fc4" /><path d="M134 80L164 52Q200 30 236 52L266 80L248 76L234 90L216 74L198 92L182 76L164 88L150 78Z" fill="#fff" />
    {[[40, 96, 60], [330, 88, 70]].map(([x, y, w]) => <ellipse key={x} className="fog" cx={x} cy={y} rx={w} ry="10" fill="#fff" opacity=".6" />)}
    <path d="M0 142Q100 122 200 138T400 132V164H0Z" fill="#3c4f94" />
    <g fill="#d92b36"><path d="M266 78H278V152H266ZM326 78H338V152H326ZM262 94H342V102H262Z" /><path d="M246 66Q302 78 358 66L354 80Q302 88 250 80Z" /></g><path d="M244 62Q302 74 360 62L358 69Q302 80 246 69Z" fill="#23262e" /><rect x="298" y="82" width="8" height="14" fill="#ffc93c" />
    <g className="sway"><path d="M-6 160C30 120 24 80 60 48M26 108C50 96 70 96 92 78M40 74C36 56 44 40 40 26" fill="none" stroke="#4a2c2a" strokeWidth="8" strokeLinecap="round" />{[[60, 44, 26], [88, 72, 22], [38, 24, 24], [20, 58, 22], [68, 92, 16], [8, 30, 22]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill={i % 2 ? '#ff9cc2' : '#ffb7d3'} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.5} fill="#ffd3e4" /></g>)}</g>
    <path d="M0 152Q110 140 220 152T400 148V164H0Z" fill="#26346b" />
    {many(22, (i, x) => <g key={i} transform={`translate(${x * 4} 0)`}><path className="petal" style={{ animationDelay: `${-i * 0.6}s` }} d="M0 0C-4-1-5-6-1-8C4-7 4-2 0 0Z" fill={i % 3 ? '#ff9cc2' : '#fff'} /></g>)}
  </Svg>,
  // Sol retro, rejilla en movimiento y palmeras
  synth: <Svg>
    <defs><linearGradient id="syn" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffe14d" /><stop offset=".55" stopColor="#ff5fa8" /><stop offset="1" stopColor="#c02bff" /></linearGradient><clipPath id="synf"><rect y="100" width="400" height="64" /></clipPath></defs>
    {many(20, (i, x, y) => <circle key={i} className="tw" style={{ animationDelay: `${-i * 0.3}s` }} cx={x * 4} cy={y * 0.8} r="1.1" fill="#fff" />)}
    <circle className="sunglow" cx="200" cy="74" r="50" fill="url(#syn)" />{[72, 82, 91, 99].map((y, i) => <rect key={y} x="146" y={y} width="108" height={2 + i} fill="#43127a" />)}
    <path d="M0 100L40 70L66 88L104 58L140 100ZM260 100L300 62L330 84L366 56L400 92V100Z" fill="#2a0b57" stroke="#ff4fd8" strokeWidth="1.5" /><rect y="100" width="400" height="64" fill="#1b0742" />
    <g clipPath="url(#synf)" stroke="#2bf0ff" strokeWidth="1.3">{many(21, (i) => <path key={i} d={`M${200 + (i - 10) * 9} 100L${200 + (i - 10) * 62} 164`} opacity=".8" />)}{many(7, (i) => <path key={`h${i}`} className="grid" style={{ animationDelay: `${-i * 0.4}s` }} d="M-10 100H410" />)}</g><path d="M0 100H400" stroke="#ff4fd8" strokeWidth="2.5" />
    {[[36, 1], [364, -1]].map(([x, d]) => <g key={x} transform={`translate(${x} 150) scale(${d} 1)`}><path d="M0 14Q4-30 14-62" stroke="#12042e" strokeWidth="6" fill="none" />{[-150, -112, -68, -28, 8, 40].map((a) => <path key={a} transform={`translate(14 -62) rotate(${a})`} d="M0 0Q18-13 38-2Q18-4 0 4Z" fill="#12042e" />)}</g>)}
  </Svg>,
  // Estallido de energía con rocas que flotan
  power: <Svg at="xMidYMid">
    <g className="burst">{many(28, (i) => <path key={i} transform={`rotate(${(i * 360) / 28} 270 84)`} d={`M270 84L${266 - (i % 3) * 2}-200H${274 + (i % 3) * 2}Z`} fill={i % 2 ? '#ffd84d' : '#ff9f1a'} opacity=".5" />)}</g>
    <circle className="fr-pulse" cx="270" cy="84" r="62" fill="#fff3a6" opacity=".45" /><circle cx="270" cy="84" r="36" fill="#fff" opacity=".85" />
    <path d="M262 124C254 104 256 88 262 78L254 64L264 66L262 48L270 60L278 44L280 62L290 56L284 72C292 88 292 104 284 124Z" fill="#7a2100" /><path d="M248 124L258 92M296 124L284 92" stroke="#7a2100" strokeWidth="9" strokeLinecap="round" />
    <path d="M0 136L40 122L84 134L132 118L190 132L250 120L310 130L360 118L400 130V164H0Z" fill="#8a2f05" /><path d="M0 148L60 138L130 150L210 138L290 150L350 140L400 148V164H0Z" fill="#5c1d02" />
    {[[40, 78, 1], [92, 46, 0.7], [140, 92, 0.8], [190, 34, 0.6], [350, 40, 0.9], [374, 92, 0.7]].map(([x, y, s], i) => <g key={x} className="rock" style={{ animationDelay: `${-i * 0.7}s` }}><g transform={`translate(${x} ${y}) scale(${s}) rotate(${i * 40})`}><path d="M-14 2L-6-12L10-10L16 4L4 13L-10 11Z" fill="#7a3a12" /><path d="M-6-12L10-10L4-1L-8 1Z" fill="#b4642a" /></g></g>)}
    {many(14, (i, x, y) => <path key={i} className="ki" style={{ animationDelay: `${-i * 0.22}s` }} d={`M${x * 4} ${40 + y}v-${16 + (i % 4) * 8}`} stroke="#fff6c4" strokeWidth="2.6" strokeLinecap="round" />)}
  </Svg>,
  // Volcán, castillo y un dragón que cruza el cielo
  dragonland: <>
    <Svg>
      {[[70, 34, 80], [230, 24, 110], [370, 40, 70]].map(([x, y, w], i) => <ellipse key={x} className="fog" style={{ animationDelay: `${-i * 4}s` }} cx={x} cy={y} rx={w} ry="16" fill="#5c2149" opacity=".7" />)}
      <path d="M210 160L286 62H322L400 160Z" fill="#3a1630" /><path className="lava" d="M286 62H322L314 78L322 96L306 92L302 118L294 88L282 90L292 74Z" fill="#ff7a1a" /><path d="M292 62H316L308 74L300 70Z" fill="#ffe14d" />{many(6, (i) => <circle key={i} className="ember" style={{ animationDelay: `${-i * 0.5}s`, '--dx': `${(i - 3) * 9}px` }} cx={304} cy="60" r={2 + (i % 2)} fill="#ffc93c" />)}
      <g fill="#1d0b22"><path d="M36 160V96H50V104H58V96H72V160ZM72 160V72H80V80H88V72H96V80H104V72H112V160ZM112 160V100H124V108H132V100H146V160Z" /><path d="M66 72L92 34L118 72ZM32 96L54 66L76 96ZM108 100L129 72L150 100Z" /></g><path d="M92 34V20L108 25L92 30Z" fill="#e0353f" />{[[88, 96], [50, 118], [126, 120], [92, 124]].map(([x, y]) => <path key={x + y} className="tw" d={`M${x} ${y + 12}V${y + 4}a4 4 0 0 1 8 0V${y + 12}Z`} fill="#ffc93c" />)}
      <path d="M0 148Q100 132 200 146T400 142V164H0Z" fill="#14071a" />
    </Svg>
    <i className="wyrm"><svg viewBox="0 0 130 80"><path className="wing-far" d="M62 38C58 18 66 4 84 0C80 10 84 16 92 20C84 22 80 30 78 40Z" fill="#8a1f3a" /><path d="M4 48C16 38 26 46 38 42C48 36 62 32 78 36C88 38 94 34 98 28C102 20 112 18 120 22L128 28L118 31C112 38 106 46 94 50C78 56 60 54 46 50C32 52 20 58 4 48Z" fill="#e0353f" /><path d="M46 50C60 54 78 56 94 50C80 48 64 46 46 50Z" fill="#ffb199" /><path d="M104 22L98 10L110 18ZM4 48L-4 40L2 54Z" fill="#ffc93c" /><circle cx="114" cy="25" r="1.8" fill="#23262e" /><g className="wing-near"><path d="M56 40C44 22 46 6 60-6C60 6 68 10 78 10C72 18 74 24 82 28C74 32 72 38 70 44Z" fill="#b5283f" /><path d="M58 38L60-4M64 40L77 11M68 42L81 28" stroke="#7a1830" strokeWidth="2" /></g><path className="fr-flick" d="M126 30C136 28 142 34 150 32C144 38 146 42 150 46C138 46 130 40 124 33Z" fill="#ff9f1a" /></svg></i>
  </>,
  // Solo por nivel
  dawn: <Svg>
    <g className="burst">{many(16, (i) => <path key={i} transform={`rotate(${i * 22.5} 200 120)`} d="M200 120L186-140H214Z" fill="#fff" opacity=".2" />)}</g><circle className="sunglow" cx="200" cy="112" r="40" fill="#fff1a8" />
    <path d="M0 112Q60 78 124 108T250 100T400 104V164H0Z" fill="#7bd389" /><path d="M0 134Q90 108 190 130T400 122V164H0Z" fill="#4cb86a" /><path d="M186 164C190 146 214 142 206 128C200 118 208 112 212 108" fill="none" stroke="#ffe7b0" strokeWidth="11" strokeLinecap="round" />
    {[46, 92, 300, 348].map((x, i) => <g key={x} className="sway" style={{ animationDelay: `${-i}s` }}><path d={`M${x} 146v-18`} stroke="#8a5a34" strokeWidth="5" /><circle cx={x} cy={118} r="15" fill="#2f9a50" /><circle cx={x - 5} cy={113} r="7" fill="#56c074" /></g>)}
    <g className="birds" stroke="#3a6ea5" strokeWidth="2.6" fill="none" strokeLinecap="round"><path d="M60 40q6-8 12 0q6-8 12 0M100 56q5-6 10 0q5-6 10 0" /></g>
  </Svg>,
  constel: <Svg at="xMidYMid">
    {many(46, (i, x, y) => <circle key={i} className="tw" style={{ animationDelay: `${-i * 0.23}s` }} cx={x * 4} cy={y * 1.6} r={0.6 + (i % 4) * 0.4} fill={i % 5 ? '#fff' : '#ffe27a'} />)}
    {[[[40, 96], [74, 60], [112, 78], [150, 44], [186, 66]], [[236, 120], [262, 84], [300, 96], [330, 56], [372, 70]]].map((points, i) => <g key={i}><path className="trace" d={`M${points.map((p) => p.join(' ')).join('L')}`} fill="none" stroke="#9fc4ff" strokeWidth="1.8" />{points.map(([x, y], j) => <g key={j}><circle cx={x} cy={y} r="6" fill="#9fc4ff" opacity=".25" /><circle cx={x} cy={y} r="2.8" fill="#fff" /></g>)}</g>)}
    <g className="comet"><path d="M0 0L-70-26" stroke="#fff" strokeWidth="2.5" opacity=".5" strokeLinecap="round" /><circle r="3.4" fill="#fff" /></g>
  </Svg>,
  legendary: <Svg>
    <g className="burst">{many(24, (i) => <path key={i} transform={`rotate(${i * 15} 200 84)`} d="M200 84L192-180H208Z" fill="#ffd84d" opacity=".26" />)}</g>
    {[0, 1].map((s) => <g key={s} transform={s ? 'translate(400 0) scale(-1 1)' : undefined}><path d="M14 164V30H54V164Z" fill="#c98f12" /><path d="M20 164V30H30V164M38 164V30H48V164" fill="#ffd65c" /><path d="M6 30H62L56 18H12ZM8 152H60V164H8Z" fill="#ffd65c" /><g className="sway"><path d="M66 8H108V92L87 78L66 92Z" fill="#b5283f" /><path d="M66 8H108V18H66Z" fill="#7a1830" /><path d="M87 34l5 10 11 1.5-8 7.5 2 11-10-5.5-10 5.5 2-11-8-7.5 11-1.5Z" fill="#ffd65c" /></g></g>)}
    <g transform="translate(200 84)"><path d="M-34-30H34V-8C34 16 18 28 0 32C-18 28-34 16-34-8Z" fill="#ffc93c" /><path d="M0-30H34V-8C34 16 18 28 0 32Z" fill="#e5a11a" /><path d="M-34-22H-50C-50 2-40 10-28 12M34-22H50C50 2 40 10 28 12" fill="none" stroke="#ffc93c" strokeWidth="7" /><path d="M-8 30H8V46H-8ZM-26 46H26V58H-26Z" fill="#c98f12" /><path d="M0-20l6 12 13 2-9.5 9 2 13-11.5-6-11.5 6 2-13-9.5-9 13-2Z" fill="#fff6c9" /></g>
    {many(24, (i, x) => <rect key={i} className="sprinkle" style={{ animationDelay: `${-i * 0.4}s` }} x={x * 4} y="-14" width="5" height="10" rx="1.5" fill={['#ffd65c', '#ff6b9d', '#7ad7ff', '#b06bff'][i % 4]} />)}
  </Svg>
};
