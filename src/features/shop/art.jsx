// Avatares exclusivos y banners animados, dibujados en SVG. El movimiento está en styles/shop.css.
import { PREMIUM } from './scenes';

const eyes = (y, dx = 11, r = 5, c = '#2b2b2b') => [50 - dx, 50 + dx].map((x) => <g key={x} className="av-blink"><ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill={c} /><circle cx={x + 1.6} cy={y - 2} r={r * 0.34} fill="#fff" /></g>);
const smile = (y, w = 8, c = '#2b2b2b') => <path d={`M${50 - w} ${y}Q50 ${y + w * 0.9} ${50 + w} ${y}`} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />;
const cheeks = (y, c = '#ff8f8f', dx = 20) => [50 - dx, 50 + dx].map((x) => <ellipse key={x} cx={x} cy={y} rx="5" ry="3.4" fill={c} opacity=".7" />);

const ART = {
  'x-astro': <>
    <path d="M18 100c0-18 14-26 32-26s32 8 32 26Z" fill="#eef2f7" /><path d="M40 78h20v10H40Z" fill="#ff9600" /><circle cx="50" cy="92" r="4" fill="#1cb0f6" />
    <circle cx="50" cy="46" r="34" fill="#f7f9fc" /><path d="M50 12a34 34 0 0 1 0 68Z" fill="#dfe5ee" />
    <rect x="10" y="38" width="9" height="18" rx="4.5" fill="#ff9600" /><rect x="81" y="38" width="9" height="18" rx="4.5" fill="#e08600" />
    <rect x="22" y="24" width="56" height="44" rx="21" fill="#23315c" /><ellipse cx="50" cy="48" rx="20" ry="18" fill="#f2c9a1" /><path d="M31 42c4-13 34-13 38 0-8-5-30-5-38 0Z" fill="#6b4526" />
    {eyes(49, 8, 3.8)}{smile(56, 5)}{cheeks(55, '#ff8f8f', 14)}
    <path className="av-shine" d="M30 34c3-5 8-7 13-7" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".8" />
  </>,
  'x-ninja': <>
    <path d="M20 100c0-16 13-24 30-24s30 8 30 24Z" fill="#23262b" /><path d="M40 78l10 12 10-12Z" fill="#ff4b4b" />
    <g className="av-ribbon"><path d="M78 36l18-9-5 13ZM79 40l17 5-11 7Z" fill="#ea2b2b" /></g>
    <circle cx="50" cy="48" r="32" fill="#34383f" /><path d="M50 16a32 32 0 0 1 0 64Z" fill="#282b31" />
    <path d="M21 42h58v16c-16 6-42 6-58 0Z" fill="#f2c9a1" /><path d="M19 33c18-7 44-7 62 0v9c-18-6-44-6-62 0Z" fill="#ff4b4b" /><rect x="42" y="29.500" width="16" height="10" rx="3" fill="#cfd6df" />
    <path d="M32 45l11 4M68 45l-11 4" stroke="#2b2b2b" strokeWidth="3" strokeLinecap="round" />{eyes(53, 12, 3.8)}
  </>,
  'x-pirate': <>
    <path d="M18 100c0-17 14-25 32-25s32 8 32 25Z" fill="#fff" /><path d="M22 86h56M19 95h62" stroke="#e0353f" strokeWidth="5" />
    <circle cx="50" cy="52" r="29" fill="#f2c9a1" /><path d="M26 62c4 18 12 24 24 24s20-6 24-24c-8 6-12 2-24 2s-16 4-24-2Z" fill="#8a5a34" />
    <path d="M12 42C18 16 34 8 50 8s32 8 38 34C76 33 62 31 50 31s-26 2-38 11Z" fill="#2e3440" /><path d="M14 41C26 33 38 31 50 31s24 2 36 10" stroke="#ffc800" strokeWidth="3.500" fill="none" />
    <circle cx="50" cy="19" r="5.500" fill="#fff" /><path d="M43 26l14-3M57 26l-14-3" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" />
    <path d="M22 41l56 8" stroke="#23262b" strokeWidth="3" /><ellipse cx="62" cy="51" rx="8.500" ry="8" fill="#23262b" />
    <g className="av-blink"><ellipse cx="39" cy="51" rx="4.600" ry="5.500" fill="#2b2b2b" /><circle cx="40.500" cy="49" r="1.600" fill="#fff" /></g>{smile(68, 7)}<circle cx="78" cy="62" r="3.500" fill="none" stroke="#ffc800" strokeWidth="2.400" />
  </>,
  'x-alien': <>
    <path d="M26 100c0-13 10-20 24-20s24 7 24 20Z" fill="#46a302" /><g className="av-antenna"><path d="M36 24L28 8M64 24l8-16" stroke="#46a302" strokeWidth="4" strokeLinecap="round" /><circle cx="28" cy="8" r="5" fill="#ffc800" /><circle cx="72" cy="8" r="5" fill="#ffc800" /></g>
    <path d="M50 16c22 0 34 13 33 31-1 20-18 38-33 38S18 67 17 47c-1-18 11-31 33-31Z" fill="#7ed321" /><path d="M50 16c22 0 34 13 33 31-1 20-18 38-33 38Z" fill="#6bbd16" />
    {[-1, 1].map((s) => <g key={s} className="av-blink" ><ellipse cx={50 + s * 15} cy="48" rx="9" ry="13" fill="#1d2433" transform={`rotate(${s * 22} ${50 + s * 15} 48)`} /><ellipse cx={50 + s * 15 - 2} cy="42" rx="2.800" ry="4" fill="#fff" /></g>)}{smile(68, 7)}{cheeks(64, '#ffd84d', 25)}
  </>,
  'x-robot': <>
    <path d="M22 100V86a8 8 0 0 1 8-8h40a8 8 0 0 1 8 8v14Z" fill="#8fa3b8" /><circle cx="50" cy="90" r="5" fill="#ff4b4b" className="av-led" /><path d="M50 22V10" stroke="#8fa3b8" strokeWidth="4" /><circle cx="50" cy="9" r="5" fill="#ff4b4b" className="av-led" />
    <rect x="10" y="40" width="10" height="20" rx="4" fill="#8fa3b8" /><rect x="80" y="40" width="10" height="20" rx="4" fill="#7589a0" />
    <rect x="18" y="21" width="64" height="56" rx="15" fill="#cfdae6" /><path d="M50 21h17a15 15 0 0 1 15 15v26a15 15 0 0 1-15 15H50Z" fill="#b9c7d6" /><rect x="26" y="31" width="48" height="28" rx="11" fill="#1d2b3f" />
    <g className="av-blink"><circle cx="39" cy="45" r="6.500" fill="#5be7ff" /><circle cx="61" cy="45" r="6.500" fill="#5be7ff" /></g><circle cx="37" cy="43" r="2" fill="#fff" /><circle cx="59" cy="43" r="2" fill="#fff" />
    <rect x="37" y="64" width="26" height="7" rx="3.500" fill="#1d2b3f" /><path d="M43.500 64v7M50 64v7M56.500 64v7" stroke="#cfdae6" strokeWidth="1.800" />
  </>,
  'x-wizard': <>
    <path d="M16 100c0-17 14-25 34-25s34 8 34 25Z" fill="#5b3fd6" /><circle cx="50" cy="54" r="26" fill="#f2c9a1" />
    <path d="M25 58c-2 24 12 40 25 42 13-2 27-18 25-42-6 8-14 6-25 6s-19 2-25-6Z" fill="#f4f6fa" /><path d="M50 64c11 0 19 2 25-6 2 24-12 40-25 42Z" fill="#e0e6ef" /><path d="M36 64c5-5 11-4 14 0 3-4 9-5 14 0-4 5-10 5-14 2-4 3-10 3-14-2Z" fill="#fff" />
    {eyes(52, 9, 4)}<path d="M33 44q6-4 11 0M56 44q5-4 11 0" stroke="#e0e6ef" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M26 36C34 22 44 6 62 1c6-1 8 4 4 7-3 2-1 6 1 10l8 18Z" fill="#5b3fd6" /><path d="M10 42c10-9 24-12 40-12s30 3 40 12c-12-4-26-5-40-5s-28 1-40 5Z" fill="#4a31b8" /><path className="av-led" d="M48 14l2.400 5 5.500.7-4 3.800 1 5.400-4.900-2.600-4.900 2.600 1-5.400-4-3.800 5.500-.7Z" fill="#ffc800" />
  </>,
  'x-king': <>
    <path d="M14 100c0-17 14-25 36-25s36 8 36 25Z" fill="#ce2b37" /><path d="M24 82c14-8 38-8 52 0l-4 10c-12-6-32-6-44 0Z" fill="#fff" /><path d="M34 84v5M50 82v5M66 84v5" stroke="#23262b" strokeWidth="3" strokeLinecap="round" />
    <circle cx="50" cy="53" r="27" fill="#f2c9a1" /><path d="M24 58c2 18 12 25 26 25s24-7 26-25c-6 7-14 5-26 5s-20 2-26-5Z" fill="#b5651d" />
    <path d="M22 36L17 8l17 12L50 2l16 18L83 8l-5 28C62 29 38 29 22 36Z" fill="#ffc800" /><path d="M22 36c16-7 40-7 56 0l1-6c-17-7-41-7-58 0Z" fill="#e5a400" /><circle cx="50" cy="21" r="4" fill="#ff4b4b" /><circle cx="33" cy="25" r="3" fill="#1cb0f6" /><circle cx="67" cy="25" r="3" fill="#58cc02" />
    <path className="av-shine" d="M28 28l-3-10" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />{eyes(50, 10, 4.2)}{smile(67, 7, '#fff')}{cheeks(57)}
  </>,
  'x-dragon': <>
    <path d="M20 100c0-15 12-23 30-23s30 8 30 23Z" fill="#e0353f" /><path d="M38 100c0-10 4-16 12-16s12 6 12 16Z" fill="#ffd9a0" />
    <path d="M28 30C18 26 14 14 18 4c6 10 14 12 22 14ZM72 30c10-4 14-16 10-26-6 10-14 12-22 14Z" fill="#ffe7b8" /><path d="M42 20l8-14 8 14Z" fill="#ff9600" />
    <path d="M20 50L6 42l6 18ZM80 50l14-8-6 18Z" fill="#b92b34" /><path d="M50 17c20 0 31 13 31 29 0 22-14 36-31 36S19 68 19 46c0-16 11-29 31-29Z" fill="#ff4b4b" /><path d="M50 17c20 0 31 13 31 29 0 22-14 36-31 36Z" fill="#ea3a3f" />
    <ellipse cx="50" cy="66" rx="21" ry="14" fill="#ffb199" /><circle cx="43" cy="61" r="2.400" fill="#8a1f27" /><circle cx="57" cy="61" r="2.400" fill="#8a1f27" />{smile(69, 8, '#8a1f27')}<path d="M43 71l2.500 5 2.500-4ZM57 71l-2.500 5-2.500-4Z" fill="#fff" />
    {[38, 62].map((x) => <g key={x} className="av-blink"><ellipse cx={x} cy="44" rx="7" ry="8" fill="#ffe14d" /><ellipse cx={x} cy="44" rx="2.400" ry="6.500" fill="#2b2b2b" /></g>)}
    <g className="av-fire"><path d="M50 78c-5 5-6 10-3 15 1-3 2-4 3-5 1 1 2 2 3 5 3-5 2-10-3-15Z" fill="#ffc800" /></g>
  </>
};
export const isExclusive = (key) => Boolean(ART[key]);
export const ExclusiveArt = ({ id }) => <svg className="av-art" viewBox="0 0 100 100" aria-hidden="true">{ART[id]}</svg>;

const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, (i * 61.8) % 100, (i * 37.3) % 100));
const star = 'M0-5L1.300-1.300 5 0 1.300 1.300 0 5-1.300 1.300-5 0-1.300-1.300Z';
const SCENES = {
  space: <>
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice">
      {list(26, (i, x, y) => <path key={i} className="tw" style={{ animationDelay: `${-i * 0.37}s` }} d={star} fill="#fff" transform={`translate(${x * 4} ${y * 1.6}) scale(${0.35 + (i % 3) * 0.22})`} />)}
      <g className="float"><circle cx="318" cy="46" r="24" fill="#ff9600" /><path d="M318 22a24 24 0 0 1 0 48c9-12 9-36 0-48Z" fill="#e08600" /><ellipse cx="318" cy="47" rx="39" ry="8" fill="none" stroke="#ffd166" strokeWidth="5" transform="rotate(-16 318 47)" /><path d="M295 40a24 24 0 0 1 46 0Z" fill="#ff9600" /></g>
      <circle cx="60" cy="150" r="46" fill="#3c2f8f" /><circle cx="44" cy="130" r="8" fill="#33277d" /><circle cx="76" cy="138" r="11" fill="#33277d" />
    </svg>
    <i className="rocket"><svg viewBox="0 0 60 30"><path className="flame" d="M14 10L0 15l14 5Z" fill="#ffc800" /><path d="M12 5h24c12 0 20 6 22 10-2 4-10 10-22 10H12Z" fill="#fff" /><path d="M46 7c6 2 10 5 12 8-2 3-6 6-12 8Z" fill="#ff4b4b" /><circle cx="34" cy="15" r="5" fill="#1cb0f6" /><path d="M12 5L6 0v8ZM12 25l-6 5v-8Z" fill="#ff4b4b" /></svg></i>
  </>,
  ocean: <>
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice">
      {list(4, (i) => <path key={i} className="ray" style={{ animationDelay: `${-i * 1.3}s` }} d={`M${40 + i * 100} -10l40 0 60 190h-70Z`} fill="#fff" opacity=".1" />)}
      <path d="M0 150q60-18 130-6t150-4 120 2v30H0Z" fill="#f4d58d" /><g className="weed">{[40, 58, 340, 360].map((x, i) => <path key={x} d={`M${x} 156q-10-20 0-38t2-${24 + i * 4}`} stroke="#22b573" strokeWidth="7" fill="none" strokeLinecap="round" />)}</g>
      {list(9, (i, x) => <circle key={i} className="bubble" style={{ animationDelay: `${-i * 0.9}s` }} cx={x * 4} cy="165" r={3 + (i % 3) * 2} fill="none" stroke="#fff" strokeWidth="2" opacity=".7" />)}
    </svg>
    {[['#ff9600', '#fff', 22, 9, 0], ['#ffc800', '#ff9600', 52, 13, -5], ['#ff6b9d', '#fff', 68, 11, -8]].map(([a, b, top, d, w]) => <i key={top} className="fish" style={{ top: `${top}%`, animationDuration: `${d}s`, animationDelay: `${w}s` }}><svg viewBox="0 0 44 26"><path d="M12 13L0 3v20Z" fill={a} /><ellipse cx="26" cy="13" rx="17" ry="11" fill={a} /><path d="M22 3q6 10 0 20h6q6-10 0-20Z" fill={b} /><circle cx="36" cy="10" r="2.600" fill="#23262b" /></svg></i>)}
  </>,
  forest: <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice">
    <circle cx="330" cy="36" r="18" fill="#fff6c9" /><path d="M0 110q70-40 140-14t130-10 130 14v60H0Z" fill="#3f9142" />
    {[20, 70, 118, 250, 300, 352].map((x, i) => <g key={x} className="sway" style={{ animationDelay: `${-i * 0.7}s` }}><path d={`M${x + 12} 150v-16`} stroke="#6b4526" strokeWidth="6" /><path d={`M${x - 10} 138l22-32 22 32ZM${x - 5} 118l17-28 17 28ZM${x} 100l12-22 12 22Z`} fill={i % 2 ? '#2c7a3a' : '#256b33'} /></g>)}
    <path d="M0 142q100-14 200 0t200-4v30H0Z" fill="#58a700" />
    {list(12, (i, x, y) => <circle key={i} className="fly" style={{ animationDelay: `${-i * 0.8}s` }} cx={x * 4} cy={60 + y * 0.8} r="3" fill="#ffe66d" />)}
  </svg>,
  sunset: <>
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice"><circle className="sun" cx="290" cy="104" r="40" fill="#ffe08a" /><path d="M0 118q60-26 120-8t120-8 160 14v50H0Z" fill="#8e3b6f" /><path d="M0 140q90-20 190-6t210-8v40H0Z" fill="#5f2a5c" />
      <g className="birds" stroke="#5f2a5c" strokeWidth="3" fill="none" strokeLinecap="round"><path d="M60 40q6-8 12 0q6-8 12 0M96 56q5-6 10 0q5-6 10 0M110 30q5-6 10 0q5-6 10 0" /></g></svg>
    {[[14, 34, 0], [34, 46, -18], [8, 60, -30]].map(([top, d, w]) => <i key={d} className="cloud" style={{ top: `${top}%`, animationDuration: `${d}s`, animationDelay: `${w}s` }} />)}
  </>,
  candy: <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice">
    <path d="M0 120q50-30 100 0t100 0 100 0 100 0v50H0Z" fill="#ffd1e6" /><path d="M0 140q50-20 100 0t100 0 100 0 100 0v30H0Z" fill="#fff" />
    {[[60, 112, '#7ad7ff'], [330, 104, '#b48cff']].map(([x, y, c]) => <g key={x} className="sway"><path d={`M${x} ${y}v48`} stroke="#fff" strokeWidth="6" strokeLinecap="round" /><circle cx={x} cy={y - 18} r="24" fill={c} /><path d={`M${x} ${y - 18}m-14 0a14 14 0 1 1 14 14a9 9 0 1 1-4-17`} stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /></g>)}
    {list(20, (i, x) => <rect key={i} className="sprinkle" style={{ animationDelay: `${-i * 0.45}s` }} x={x * 4} y="-14" width="5" height="14" rx="2.500" fill={['#ffc800', '#7ad7ff', '#fff', '#b4f06b'][i % 4]} />)}
  </svg>,
  matrix: <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice">
    {list(22, (i) => <text key={i} className="rain" style={{ animationDelay: `${-i * 1.1}s`, animationDuration: `${4 + (i % 5)}s` }} x={8 + i * 18} y="0" fill={i % 4 ? '#58cc02' : '#d7ffb8'}>{['{', '1', '0', 'if', '}', '=', '+', '0'].map((_, k, l) => <tspan key={k} x={8 + i * 18} dy="15" opacity={0.25 + k * 0.1}>{l[(k + i) % l.length]}</tspan>)}</text>)}
  </svg>,
  aurora: <>
    <i className="band" style={{ '--c': '#37f0a5', '--d': '9s' }} /><i className="band" style={{ '--c': '#2bb7ff', '--d': '13s', left: '30%' }} /><i className="band" style={{ '--c': '#b06bff', '--d': '11s', left: '58%' }} />
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice">{list(16, (i, x, y) => <circle key={i} className="tw" style={{ animationDelay: `${-i * 0.5}s` }} cx={x * 4} cy={y * 0.9} r="1.600" fill="#fff" />)}<path d="M0 130l50-44 34 30 46-56 60 66 40-30 52 40 48-52 70 50v40H0Z" fill="#0b1d3a" /><path d="M130 60l-18 22 12 6 8-6 8 8 10-6ZM330 84l-16 17 11 4 7-5 9 4Z" fill="#e8f4ff" /></svg>
  </>
};
Object.assign(SCENES, PREMIUM);
export const Banner = ({ id }) => (SCENES[id] ? <span className={`banner banner-${id}`} aria-hidden="true">{SCENES[id]}</span> : null);
