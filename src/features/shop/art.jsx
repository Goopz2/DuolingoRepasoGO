// Avatares exclusivos y banners animados, dibujados en SVG. El movimiento está en styles/shop.css.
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

// Banners: paisajes pintados con scripts/banners.py. Encima solo se mueven capas livianas (styles/banners.css).
const SCENES = import.meta.glob('../../assets/banners/*.webp', { eager: true, import: 'default' });
const FX = { forest: 'rise', ocean: 'rise', sunset: 'twinkle', space: 'twinkle', city: 'twinkle', synth: 'twinkle', dojo: 'petals', aurora: 'glow', dawn: 'rise', constel: 'twinkle', legendary: 'rise' };
export const Banner = ({ id }) => {
  const src = SCENES[`../../assets/banners/${id}.webp`];
  return src ? <span className={`banner banner-${id}`} aria-hidden="true">
    <img src={src} alt="" loading="lazy" decoding="async" draggable="false" />
    <i className={`fx fx-${FX[id]}`} /><i className={`fx fx-${FX[id]} is-two`} />
  </span> : null;
};
