// Vestuario de Punch y su peluche. Cada conjunto viste a los dos a juego.
// hat, face y neck son dibujos que van pegados a la cabeza o al cuello; shirt y cape siguen la curva del cuerpo.
import { C, el, path, line, star } from './svg.js';
import { CHEST_ART, COSTUMES, HEAD_ART } from './costumes.js';

export const OUTFITS = {
  ...COSTUMES,
  scholar: { p: { face: 'round', shirt: ['tee', '#1CB0F6', '#1899D6'] }, t: { neck: ['bow', '#1CB0F6', '#1577AA'] } },
  winter: { p: { hat: ['beanie', '#CE82FF', '#A560E8'], neck: ['scarf', '#CE82FF', '#A560E8'] }, t: { hat: ['beanie', '#1CB0F6', '#1899D6'], neck: ['scarf', '#1CB0F6', '#1899D6'] } },
  santa: { p: { hat: ['santa', '#FF4B4B', '#D93636'], neck: ['scarf', '#58CC02', '#46A302'] }, t: { hat: ['santa', '#58CC02', '#46A302'], neck: ['bow', '#FF4B4B', '#B92B2B'] } },
  sport: { p: { hat: ['band', '#FF4B4B', '#D93636'], shirt: ['number', '#FF9600', '#E08200'] }, t: { hat: ['band', '#1CB0F6', '#1899D6'] } },
  hero: { p: { cape: ['#FF4B4B', '#D93636'], shirt: ['star', '#1CB0F6', '#1899D6'] }, t: { hat: ['mask', '#1CB0F6', '#1899D6'] } },
  party: { p: { hat: ['party', '#FF86D0', '#FFC800'], neck: ['bow', '#CE82FF', '#8E4FC4'] }, t: { hat: ['party', '#1CB0F6', '#FFC800'] } },
  explorer: { p: { hat: ['safari', '#E5C58F', '#C49A5A'], neck: ['bandana', '#FF4B4B', '#D93636'] }, t: { hat: ['safari', '#E5C58F', '#C49A5A'] } },
  artist: { p: { hat: ['beret', '#FF4B4B', '#D93636'], shirt: ['stripes', '#FFFFFF', '#2B70C9'] }, t: { hat: ['beret', '#2B70C9', '#1F56A0'] } },
  street: { p: { hat: ['cap', '#58CC02', '#46A302'], shirt: ['tee', '#4B5563', '#374151'] }, t: { hat: ['cap', '#FF4B4B', '#D93636'] } },
  grad: { p: { hat: ['grad', '#2B3A67', '#FFC800'], shirt: ['gown', '#2B3A67', '#FFC800'] }, t: { hat: ['grad', '#2B3A67', '#FFC800'] } },
  // Exclusivos de la tienda
  king: { p: { shirt: ['royal', '#6D3BC4', '#6D3BC4'], suit: { arm: '#6D3BC4', leg: '#F4F1FA', foot: '#5A2E12' }, hat: ['crown', '#FFC800', '#E5A400'], cape: ['#CE2B37', '#A01F2A'] }, t: { shirt: ['royal', '#6D3BC4', '#6D3BC4'], suit: { arm: '#6D3BC4', leg: '#F4F1FA', foot: '#5A2E12' }, hat: ['crown', '#FFC800', '#E5A400'] } },
  wizard: { p: { shirt: ['robe', '#5B3FD6', '#5B3FD6'], suit: { arm: '#5B3FD6', leg: '#3F2AA3', foot: '#2B1C78' }, hat: ['wizard', '#5B3FD6', '#FFC800'], cape: ['#5B3FD6', '#3F2AA3'] }, t: { shirt: ['robe', '#1C86D6', '#1C86D6'], suit: { arm: '#1C86D6', leg: '#14599A', foot: '#0E3F70' }, hat: ['wizard', '#1CB0F6', '#FFC800'] } },
  pirate: { p: { shirt: ['corsair', '#FFFFFF', '#FFFFFF'], suit: { arm: '#A01F2A', leg: '#2E3440', foot: '#1E222B' }, hat: ['pirate', '#2E3440', '#FFC800'] }, t: { shirt: ['corsair', '#FFFFFF', '#FFFFFF'], suit: { arm: '#A01F2A', leg: '#2E3440', foot: '#1E222B' }, hat: ['pirate', '#A01F2A', '#FFC800'] } },
  viking: { p: { shirt: ['fur', '#8A5A34', '#8A5A34'], suit: { leg: '#6B4526', foot: '#3F2817' }, hat: ['viking', '#B8C0CC', '#8A5A34'] }, t: { shirt: ['fur', '#8A5A34', '#8A5A34'], suit: { leg: '#6B4526', foot: '#3F2817' }, hat: ['viking', '#B8C0CC', '#8A5A34'] } }
};

// Une el conjunto con lo que exige la actuación (p. ej. audífonos para bailar).
export function dress(outfit, needs) {
  const base = OUTFITS[outfit] || {};
  if (!needs) return base;
  // Un traje con cabeza propia no se combina con otro sombrero
  const extra = (id) => (base[id]?.head && needs[id]?.hat ? { ...needs[id], hat: undefined } : needs[id]);
  return { p: { ...base.p, ...extra('p') }, t: { ...base.t, ...extra('t') } };
}

// Parte de un traje que va en la cabeza: back, hat o front. El peluche usa el dibujo de Punch, reducido.
export const headArt = (id, name, slot) => {
  const art = HEAD_ART[name]?.[slot];
  return !art ? '' : id === 'p' ? art : `<g transform="scale(.4 .43) translate(-200 -150)">${art}</g>`;
};

// Con estos puestos el mechón queda escondido.
export const coversTuft = (hat) => !!hat && !['band', 'mask', 'party', 'phones'].includes(hat[0]);

// Dibujado en las medidas de la cabeza de Punch (centro 200, cráneo de 74 a 326, frente en y = 84).
const punchHat = {
  beanie: (a, b) => `${path('M96 92C92 30 140 4 200 4C260 4 308 30 304 92Z', a)}${line('M150 22Q138 50 138 80M200 10V78M250 22Q262 50 262 80', b, 5, 'opacity=".6"')}${line('M100 88Q200 52 300 88', b, 30)}${line('M100 84Q200 48 300 84', C.white, 5, 'opacity=".35" stroke-dasharray="4 14"')}${el(200, -4, 24, 24, C.white)}${el(194, -10, 12, 10, b, 'opacity=".25"')}`,
  santa: (a, b) => `${path('M98 90C96 26 146 -14 216 -22C292 -26 340 22 346 84C318 44 292 36 268 44C292 58 304 74 304 90Z', a)}${path('M268 44C256 28 236 20 214 22C240 30 262 50 276 74Z', b)}${line('M102 88Q200 50 298 88', C.white, 34)}${el(346, 92, 24, 24, C.white)}`,
  band: (a, b) => `${path('M90 108Q200 52 310 108L304 84Q200 34 96 84Z', a)}${line('M96 98Q200 46 304 98', C.white, 5, 'opacity=".8"')}${path('M304 92L338 74L334 98ZM306 98L342 108L322 124Z', b)}`,
  party: (a, b) => `${path('M140 62L206 -56L262 60Q200 34 140 62Z', a)}${line('M160 28Q196 20 236 8M182 -12L224 -22', b, 11)}${el(206, -58, 17, 17, b)}${[-9, 9].map((r) => `<ellipse cx="206" cy="-58" rx="6" ry="25" fill="${b}" transform="rotate(${r * 5} 206 -58)"/>`).join('')}`,
  safari: (a, b) => `${path('M112 84C112 26 146 0 200 0C254 0 288 26 288 84Z', a)}${line('M114 70Q200 40 286 70', b, 15)}${path('M52 104C92 70 148 62 200 62C252 62 308 70 348 104C304 92 252 88 200 88C148 88 96 92 52 104Z', a)}${line('M60 102Q200 72 340 102', b, 4, 'opacity=".6"')}${line('M200 4V36', b, 5, 'opacity=".5"')}`,
  beret: (a, b) => `${path('M92 78C60 60 78 14 150 4C230 -10 322 10 318 56C316 78 290 78 270 78C214 58 146 62 92 78Z', a)}${line('M100 82Q200 50 286 82', b, 14)}${line('M196 4Q194 -12 204 -20', b, 9)}`,
  cap: (a, b) => `${path('M98 88C96 30 142 6 200 6C258 6 304 30 302 88Z', a)}${line('M200 8V66M146 20Q134 46 136 72M254 20Q266 46 264 72', b, 4, 'opacity=".5"')}${path('M84 92C110 60 160 50 214 52C276 54 342 74 372 106C378 116 366 120 356 116C300 96 240 86 180 88C140 90 104 96 84 92Z', b)}${star(196, 34, 15, C.white)}`,
  grad: (a, b) => `${path('M110 88V44H290V88Q200 54 110 88Z', a)}${path('M200 -34L352 22L200 74L48 22Z', a)}${path('M200 -34L352 22L200 74L48 22Z', C.white, 'opacity=".12"')}${line('M200 20L312 40V92', b, 6)}${path('M304 90H320L324 124H300Z', b)}${el(200, 20, 8, 5, b)}`,
  crown: (a, b) => `${path('M112 86L98 8L152 42L200 -24L248 42L302 8L288 86Q200 50 112 86Z', a)}${line('M112 84Q200 48 288 84', b, 13)}${[[98, 6], [200, -26], [302, 6]].map(([x, y]) => el(x, y, 11, 11, a)).join('')}${el(200, 34, 12, 14, '#FF4B4B')}${el(146, 50, 8, 9, '#1CB0F6')}${el(254, 50, 8, 9, '#58CC02')}`,
  wizard: (a, b) => `${path('M122 74C138 20 170 -30 226 -66C248 -80 270 -66 262 -50C254 -38 240 -44 236 -34C248 0 264 36 280 74Z', a)}${line('M122 66Q200 38 280 66', b, 13)}${path('M48 106C92 70 148 62 200 62C252 62 308 70 352 106C304 92 252 88 200 88C148 88 96 92 48 106Z', a)}${star(188, 14, 17, b)}${star(226, -22, 10, C.white)}${star(236, 34, 9, C.white)}`,
  pirate: (a, b) => `${path('M58 104C66 22 130 -18 200 -18C270 -18 334 22 342 104C296 74 246 66 200 66C154 66 104 74 58 104Z', a)}${line('M60 98C106 70 154 62 200 62C246 62 294 70 340 98', b, 8)}${el(200, 14, 22, 20, C.white)}<rect x="189" y="26" width="22" height="16" rx="5" fill="${C.white}"/>${el(192, 14, 5.5, 6.5, a)}${el(208, 14, 5.5, 6.5, a)}${line('M162 40L176 34M238 40L224 34', C.white, 7)}`,
  viking: (a, b) => `${path('M112 58C66 60 30 30 34 -34C56 2 84 12 124 14Z', '#FFF3D9')}${path('M288 58C334 60 370 30 366 -34C344 2 316 12 276 14Z', '#FFF3D9')}${path('M98 90C96 26 142 0 200 0C258 0 304 26 302 90Q200 54 98 90Z', a)}${line('M200 4V66', b, 15)}${line('M100 86Q200 50 300 86', b, 17)}${[[128, 73], [164, 64], [236, 64], [272, 73]].map(([x, y]) => el(x, y, 4.5, 4.5, '#FFC800')).join('')}`,
  sleuth: (a, b) => `${path('M104 86C100 24 142 0 200 0C258 0 300 24 296 86Z', a)}${line('M150 10V72M200 0V68M250 10V72M112 46H288', b, 5, 'opacity=".55"')}${path('M70 104C96 72 148 64 200 64C252 64 304 72 330 104C290 92 244 88 200 88C156 88 110 92 70 104Z', b)}${el(200, -2, 13, 9, b)}`,
  phones: (a, b) => `${line('M66 148C60 60 120 26 200 26C280 26 340 60 334 148', b, 17)}${line('M72 130C72 66 126 34 200 34', C.white, 4, 'opacity=".4"')}<rect x="40" y="112" width="44" height="84" rx="22" fill="${a}"/><rect x="316" y="112" width="44" height="84" rx="22" fill="${a}"/>${line('M52 134V172M348 134V172', C.white, 5, 'opacity=".45"')}`
};
// Cabeza del peluche: centro 0, cráneo de 50 × 45, frente en y = -26.
const toyHat = {
  beanie: (a, b) => `${path('M-42 -22C-44 -58 -20 -70 0 -70C20 -70 44 -58 42 -22Z', a)}${line('M-41 -25Q0 -44 41 -25', b, 13)}${el(0, -73, 11, 11, C.white)}`,
  santa: (a, b) => `${path('M-42 -24C-42 -56 -18 -74 12 -76C46 -76 62 -50 64 -22C50 -44 40 -46 30 -42C38 -38 42 -30 42 -24Z', a)}${path('M30 -42C24 -50 14 -54 4 -52C18 -46 28 -38 34 -28Z', b)}${line('M-41 -24Q0 -42 41 -24', C.white, 14)}${el(64, -18, 10, 10, C.white)}`,
  band: (a, b) => `${path('M-46 -15Q0 -40 46 -15L43 -27Q0 -50 -43 -27Z', a)}${path('M44 -22L60 -32L58 -20ZM45 -19L62 -14L52 -7Z', b)}`,
  mask: (a) => `<path d="M-50 -12C-34 -32 -14 -30 0 -22C14 -30 34 -32 50 -12C46 10 26 16 8 8Q0 4 -8 8C-26 16 -46 10 -50 -12ZM-18 -27A18 18 0 1 0 -18 9A18 18 0 1 0 -18 -27ZM18 -27A18 18 0 1 0 18 9A18 18 0 1 0 18 -27Z" fill="${a}" fill-rule="evenodd"/>`,
  party: (a, b) => `${path('M-24 -36L2 -88L26 -36Q0 -48 -24 -36Z', a)}${line('M-14 -52L14 -60', b, 5)}${el(2, -89, 8, 8, b)}`,
  safari: (a, b) => `${path('M-34 -26C-34 -56 -18 -68 0 -68C18 -68 34 -56 34 -26Z', a)}${line('M-34 -32Q0 -46 34 -32', b, 7)}${path('M-64 -16C-44 -34 -20 -36 0 -36C20 -36 44 -34 64 -16C40 -24 20 -25 0 -25C-20 -25 -40 -24 -64 -16Z', a)}`,
  beret: (a, b) => `${path('M-44 -28C-60 -42 -44 -62 -10 -66C30 -70 58 -56 50 -36C46 -28 36 -30 30 -32C6 -42 -22 -40 -44 -28Z', a)}${line('M2 -66Q1 -74 6 -77', b, 4.5)}`,
  cap: (a, b) => `${path('M-42 -24C-44 -56 -22 -68 0 -68C22 -68 44 -56 42 -24Z', a)}${path('M-46 -22C-30 -40 0 -44 26 -40C48 -38 66 -28 76 -14C54 -24 28 -28 0 -26C-18 -26 -34 -20 -46 -22Z', b)}`,
  grad: (a, b) => `${path('M-36 -24V-46H36V-24Q0 -42 -36 -24Z', a)}${path('M0 -78L62 -54L0 -32L-62 -54Z', a)}${path('M0 -78L62 -54L0 -32L-62 -54Z', C.white, 'opacity=".12"')}${line('M0 -54L46 -46V-24', b, 3.4)}${path('M42 -26H50L52 -10H40Z', b)}`,
  crown: (a, b) => `${path('M-34 -27L-41 -62L-19 -47L0 -76L19 -47L41 -62L34 -27Q0 -43 -34 -27Z', a)}${line('M-34 -28Q0 -44 34 -28', b, 6)}${el(0, -52, 5, 6, '#FF4B4B')}${[[-41, -63], [0, -77], [41, -63]].map(([x, y]) => el(x, y, 5, 5, a)).join('')}`,
  wizard: (a, b) => `${path('M-34 -30C-26 -54 -12 -78 14 -96C24 -102 32 -94 28 -88C20 -84 18 -80 18 -76C24 -60 30 -46 34 -30Z', a)}${line('M-33 -33Q0 -47 33 -33', b, 6)}${path('M-64 -16C-44 -34 -20 -36 0 -36C20 -36 44 -34 64 -16C40 -24 20 -25 0 -25C-20 -25 -40 -24 -64 -16Z', a)}${star(0, -58, 8, b)}`,
  pirate: (a, b) => `${path('M-60 -14C-56 -56 -26 -74 0 -74C26 -74 56 -56 60 -14C40 -32 20 -37 0 -37C-20 -37 -40 -32 -60 -14Z', a)}${line('M-58 -18C-40 -34 -20 -39 0 -39C20 -39 40 -34 58 -18', b, 4)}${el(0, -57, 9, 8, C.white)}${el(-3.4, -57, 2.3, 2.8, a)}${el(3.4, -57, 2.3, 2.8, a)}`,
  viking: (a, b) => `${path('M-38 -38C-60 -38 -72 -54 -68 -82C-58 -64 -46 -60 -32 -58Z', '#FFF3D9')}${path('M38 -38C60 -38 72 -54 68 -82C58 -64 46 -60 32 -58Z', '#FFF3D9')}${path('M-42 -23C-44 -56 -22 -69 0 -69C22 -69 44 -56 42 -23Q0 -41 -42 -23Z', a)}${line('M0 -68V-36', b, 7)}${line('M-41 -25Q0 -43 41 -25', b, 8)}`,
  phones: (a, b) => `${line('M-53 -4C-54 -44 -28 -58 0 -58C28 -58 54 -44 53 -4', b, 7)}<rect x="-64" y="-18" width="19" height="34" rx="9.5" fill="${a}"/><rect x="45" y="-18" width="19" height="34" rx="9.5" fill="${a}"/>`
};
export const hatArt = (id, [kind, a, b]) => (id === 'p' ? punchHat : toyHat)[kind](a, b);

export const faceArt = {
  round: `${[147, 253].map((x) => `<circle cx="${x}" cy="147" r="49" fill="#fff" opacity=".14"/><circle cx="${x}" cy="147" r="49" fill="none" stroke="#3A2A22" stroke-width="8"/>${line(`M${x - 30} 128Q${x - 24} 114 ${x - 10} 110`, C.white, 5, 'opacity=".7"')}`).join('')}${line('M196 141Q200 136 204 141M98 141L78 134M302 141L322 134', C.ink, 8)}`
};

// Cuello: origen en la base del cuello, a tamaño de Punch. `tail` cuelga y se balancea.
export const neckArt = {
  scarf: (a, b) => ({ body: line('M-54 -6Q0 24 54 -6', a, 32) + line('M-50 2Q0 32 50 2', b, 5, 'opacity=".55"'), tail: `${path('M14 8L48 2L56 74L24 78Z', a)}${line('M24 78L25 88M35 77L36 87M46 75L47 85', b, 5)}${line('M22 56L53 51', C.white, 7, 'opacity=".75"')}`, knot: el(30, 8, 18, 16, b) }),
  bandana: (a, b) => ({ body: path('M-58 -14Q0 16 58 -14Q44 34 0 62Q-44 34 -58 -14Z', a) + [[-24, 14], [0, 34], [22, 14], [0, 12]].map(([x, y]) => el(x, y, 4, 4, C.white, 'opacity=".85"')).join(''), tail: '', knot: line('M-54 -10Q0 18 54 -10', b, 6, 'opacity=".6"') }),
  bow: (a, b) => ({ body: path('M0 14L-36 -8Q-42 14 -36 36ZM0 14L36 -8Q42 14 36 36Z', a) + line('M-26 6L-12 12M26 6L12 12M-26 22L-12 16M26 22L12 16', b, 4), tail: '', knot: el(0, 14, 11, 11, b) })
};

// Adorno del pecho, centrado en la barriga
export const chestArt = {
  ...CHEST_ART,
  tee: () => '',
  number: (a, b) => `<text x="0" y="24" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="62" fill="#fff" stroke="${b}" stroke-width="3">1</text>`,
  star: () => star(0, 2, 30, C.gold),
  stripes: () => '',
  gown: (a, b) => line('M-12 -58L0 -22V58M12 -58L0 -22', b, 7)
};
