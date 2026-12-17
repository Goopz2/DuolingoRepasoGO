// Aspecto legendario «Barón Eclipse y Luna»: personajes originales de Repaso GO.
// Cambia el cuerpo entero (no es ropa sobre el mono) y tiene sus propias actuaciones en clips-eclipse.js.
// Medidas: cabeza de Punch con centro en 200 y cráneo de 74 a 326; cabeza del peluche con centro en 0.
// u: identificador único del SVG, para los degradados.
import { el, path, line, star } from './svg.js';

const W = '#FFFFFF';
const AMBER = '#FFB62E';
const EDGE = '#F08A1D';
const TEAL = '#5FF2E0';
const flip = (s, x = 400) => `${s}<g transform="translate(${x} 0) scale(-1 1)">${s}</g>`;
const both = (s) => `${s}<g transform="scale(-1 1)">${s}</g>`;
const grad = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const glow = (id, stops) => `<radialGradient id="${id}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;

export const defs = (u) => grad(`${u}plate`, [[0, '#A497E0'], [0.14, '#5B4D95'], [0.4, '#2C2454'], [0.52, '#5E5099'], [0.6, '#2A2250'], [1, '#110B24']])
  + grad(`${u}limb`, [[0, '#140E2A'], [0.26, '#8A7AC6'], [0.36, '#4A3D7D'], [0.62, '#2C2454'], [0.78, '#4F4288'], [1, '#110B24']], 'x1="0" y1="0" x2="1" y2=".25"')
  + grad(`${u}gold`, [[0, '#FFF0B8'], [0.4, '#FFC247'], [1, '#C8690F']])
  + grad(`${u}cape`, [[0, '#2A1C5C'], [0.55, '#45207A'], [1, '#8A2B7D']])
  + grad(`${u}lining`, [[0, '#E0314F'], [0.5, '#8C1440'], [1, '#3A0A2C']])
  + grad(`${u}robe`, [[0, '#39509F'], [0.6, '#22306F'], [1, '#171F4E']])
  + grad(`${u}hair`, [[0, '#FFFFFF'], [0.5, '#DCD8FA'], [1, '#A79FE0']])
  + glow(`${u}eye`, [[0, '#FFFBE0'], [0.38, '#FFE066'], [0.8, '#FF9A1F'], [1, '#E0600D']])
  + glow(`${u}aura`, [[0, '#FFC65C', 0.95], [0.45, '#FF8A2B', 0.5], [1, '#C0389A', 0]])
  + glow(`${u}hex`, [[0, '#D9FFF8', 0.9], [0.4, TEAL, 0.5], [1, '#2F7BFF', 0]]);

// Las manos que sujetan libros y demás objetos también van con guantelete.
export const recolor = [['#FFC9B3', '#5B4C96'], ['#F2A48E', '#241C48']];

// Eclipse: disco oscuro con corona de luz
const eclipse = (u, r) => `${el(0, 0, r * 2.3, r * 2.3, `url(#${u}aura)`)}${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => `<path transform="rotate(${a})" d="M${-r * 0.16} ${-r * 0.9}L0 ${-r * (i % 2 ? 1.55 : 1.95)}L${r * 0.16} ${-r * 0.9}Z" fill="${AMBER}"/>`).join('')}${el(0, 0, r * 1.1, r * 1.1, '#FFE9A6')}${el(0, 0, r * 0.93, r * 0.93, '#130C26')}${path(`M${-r * 0.62} ${-r * 0.42}A${r * 0.76} ${r * 0.76} 0 0 1 ${r * 0.12} ${-r * 0.74}`, 'none', `stroke="#6C59B0" stroke-width="${r * 0.13}" stroke-linecap="round"`)}`;

export const punch = {
  eye: { ball: (u) => `url(#${u}eye)`, pupil: path('M0 -21C8 -9 8 9 0 21C-8 9 -8 -9 0 -21Z', '#4A1503') + el(0, 0, 3.6, 9, W, 'opacity=".9"'), lid: '#1A1330', lash: '#0B0718', arc: AMBER },
  limb: (u) => `url(#${u}limb)`,
  torso: '#1B1436',

  // Yelmo. El disco flotante entre los cuernos va aparte (crown) porque se enciende con la magia.
  back: (u) => flip(`${path('M96 116C22 88 -8 12 40 -52C40 -4 72 32 146 48Z', `url(#${u}plate)`)}${path('M40 -52C40 -4 72 32 146 48L138 62C62 48 22 6 40 -52Z', `url(#${u}gold)`)}${line('M46 64C32 46 26 26 28 4', '#CFC4F5', 6, 'opacity=".6"')}${line('M62 34L34 52M84 52L62 78M44 8L18 16', AMBER, 5)}`),
  crown: (u) => `<g transform="translate(200 -8)">${eclipse(u, 21)}</g>`,
  helm: (u) => `${path('M200 32C298 32 342 94 338 166L324 228L270 280L200 310L130 280L76 228L62 166C58 94 102 32 200 32Z', `url(#${u}plate)`)}
    ${path('M62 166L76 228L130 280L200 310L270 280L324 228L338 166C326 214 296 244 252 262L200 282L148 262C104 244 74 214 62 166Z', '#080414', 'opacity=".5"')}
    ${line('M100 84C122 56 152 46 184 44', '#E4DCFF', 8, 'opacity=".75"')}${line('M84 110C88 101 91 96 95 91', '#E4DCFF', 8, 'opacity=".6"')}
    ${flip(`${path('M66 196L96 206L132 262L128 278L78 230Z', `url(#${u}plate)`)}${line('M68 198L96 207L131 262', '#080414', 4)}${line('M79 214L97 224L116 254', AMBER, 3.5, 'opacity=".9"')}`)}
    ${path('M200 30L226 38L214 96L200 112L186 96L174 38Z', `url(#${u}gold)`)}${path('M200 48L209 66L200 88L191 66Z', '#A0122F')}${path('M200 48L209 66L200 66Z', '#FF9AA8')}
    ${flip(`${path('M54 150L78 144L88 176L78 208L54 202L46 176Z', `url(#${u}gold)`)}${path('M62 162L74 159L79 176L74 194L62 190L58 176Z', '#A0122F')}${path('M62 162L74 159L66 176Z', '#FF9AA8')}`)}`,
  // Visor hundido: se corre un poco al girar la cabeza
  visor: (u) => path('M74 112C112 82 168 90 200 122C232 90 288 82 326 112C332 166 312 212 264 216C236 218 214 204 200 188C186 204 164 218 136 216C88 212 68 166 74 112Z', '#060210'),
  brow: (u, side) => `<g transform="scale(${side === 'L' ? 1 : -1} 1)">${path('M-74 24C-68 -20 -34 -34 2 -26L62 16L56 56L22 42C-10 24 -40 18 -74 24Z', `url(#${u}plate)`)}${line('M-72 24C-40 18 -10 24 22 42L55 55', AMBER, 5)}${line('M-52 -4C-38 -18 -18 -22 0 -17L34 6', '#E4DCFF', 5, 'opacity=".7"')}</g>`,
  nose: (u) => `${path('M200 106L217 154L211 206L200 222L189 206L183 154Z', `url(#${u}plate)`)}${path('M200 106L217 154L211 206L200 222Z', '#080414', 'opacity=".55"')}${line('M200 114L188 154L193 202', '#E4DCFF', 4, 'opacity=".65"')}`,
  // Rejillas de la mandíbula: brillan cuando habla o se ríe
  jaw: (u) => `${path('M160 226L200 214L240 226L232 280L200 318L168 280Z', `url(#${u}plate)`)}${line('M160 226L168 280L200 318L232 280L240 226', `url(#${u}gold)`, 6)}${path('M172 234L200 226L228 234L222 274L200 298L178 274Z', '#080414')}`,
  vents: () => [0, 1, 2].map((i) => line(`M${183 + i * 3} ${240 + i * 15}L200 ${251 + i * 15}L${217 - i * 3} ${240 + i * 15}`, i ? '#FF7A2B' : AMBER, 6)).join(''),
  // Placa que corta el ojo por abajo: la mirada queda rasgada
  cheek: (u) => flip(`${path('M64 148L104 150L160 170L192 192L188 226L134 224C94 216 70 190 64 148Z', `url(#${u}plate)`)}${line('M66 149L104 151L160 171L191 192', AMBER, 5)}${line('M92 168L132 182', '#E4DCFF', 5, 'opacity=".55"')}`),
  // Cuello alto, detrás de la cabeza
  ruff: (u) => both(`${path('M-20 26C-84 20 -136 -22 -166 -104C-150 -100 -140 -92 -130 -84C-130 -100 -126 -112 -118 -124C-92 -84 -60 -40 -20 -20Z', `url(#${u}lining)`)}${line('M-24 26C-86 19 -137 -24 -166 -104C-150 -100 -140 -92 -130 -84C-130 -100 -126 -112 -118 -124', `url(#${u}gold)`, 6)}${line('M-40 6C-84 -10 -116 -44 -138 -84', '#FF8FA0', 3.5, 'opacity=".45"')}`),

  collar: (u) => `${both(path('M-8 10C-30 -8 -52 -18 -84 -34C-82 -2 -62 22 -30 34Z', `url(#${u}plate)`) + line('M-10 10C-32 -7 -54 -18 -84 -34C-82 -2 -62 22 -30 34', AMBER, 4.5))}${path('M0 4L17 22L0 48L-17 22Z', `url(#${u}gold)`)}${path('M0 12L10 23L0 39L-10 23Z', '#A32BD0')}${path('M0 12L10 23H0Z', '#F0B8FF')}`,
  chest: (u) => `${both(`${path('M-4 -36C-28 -42 -52 -36 -68 -20C-66 6 -50 24 -24 28L-4 18Z', `url(#${u}plate)`)}${line('M-66 -18C-64 7 -49 23 -24 27L-5 18', '#080414', 4)}${line('M-58 -24C-42 -33 -26 -35 -12 -32', '#E4DCFF', 4.5, 'opacity=".6"')}${path('M-5 26L-38 36L-30 54L-5 48Z', `url(#${u}plate)`)}${line('M-37 36L-30 54L-5 48', '#080414', 3.5)}`)}`,
  // Núcleo y grietas de energía: laten con el mismo brillo que la boca
  core: (u) => `${el(0, -8, 34, 34, `url(#${u}aura)`)}${both(line('M-14 -8L-30 -16L-42 -8L-58 -14M-12 2L-26 12L-34 8', AMBER, 3.5))}${path('M0 -28L17 -8L0 16L-17 -8Z', `url(#${u}gold)`)}${path('M0 -19L10 -8L0 7L-10 -8Z', '#FFF6D0')}`,
  belt: (u) => `${path('M-19 -14H19L26 2L0 24L-26 2Z', `url(#${u}gold)`)}${el(0, 1, 11, 11, '#130C26')}${path('M-7 -4A9 9 0 1 0 8 5A8 8 0 1 1 -7 -4Z', AMBER)}`,
  skirt: (u) => both(`${path('M-4 -4L-34 -6L-40 40L-12 56L-3 46Z', `url(#${u}plate)`)}${line('M-39 40L-12 55L-3 46', AMBER, 4)}${path('M-36 -6L-72 -10L-88 28L-44 46Z', `url(#${u}plate)`)}${line('M-87 28L-44 45', AMBER, 4)}${line('M-64 -2L-74 20', '#B3A5E6', 4, 'opacity=".5"')}`),
  shoulder: (u) => `<g transform="scale(1.24)">${path('M-40 22C-48 -14 -26 -42 6 -42C34 -40 46 -16 40 18C18 4 -16 6 -40 22Z', `url(#${u}plate)`)}${line('M-39 21C-15 5 18 3 39 17', AMBER, 5)}${path('M-30 2C-32 -18 -14 -32 6 -32C24 -31 32 -18 31 -2C14 -10 -12 -8 -30 2Z', '#5E5099')}${line('M-20 -14C-14 -24 -2 -29 8 -28', '#FFFFFF', 4.5, 'opacity=".75"')}${[[-26, -28, -30], [0, -42, -4], [24, -32, 26]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${path('M-8 6L0 -24L8 6Z', `url(#${u}gold)`)}</g>`).join('')}</g>`,
  cuff: (u, d) => `${path(`M-27 -46L27 -46L21 -4Q0 4 -21 -4Z`, `url(#${u}plate)`)}${path(`M${d * 22} -44L${d * 46} -34L${d * 22} -16Z`, `url(#${u}gold)`)}${line('M-26 -45H26', AMBER, 6)}${line('M-20 -6Q0 2 20 -6', AMBER, 4)}${line('M-14 -38L-11 -14', '#B3A5E6', 4, 'opacity=".6"')}`,
  knee: (u) => `${path('M0 -28L24 -8L17 20L0 30L-17 20L-24 -8Z', `url(#${u}plate)`)}${line('M0 -28L24 -8L17 20L0 30L-17 20L-24 -8Z', AMBER, 3.5)}${path('M0 -14L9 0L0 14L-9 0Z', `url(#${u}gold)`)}`,
  boot: (u, d) => `${path(`M-27 -30C-28 -14 -30 0 -28 16H${28 + (d > 0 ? 18 : 0)}C${30 + (d > 0 ? 18 : 0)} 0 30 -14 27 -30Z`, `url(#${u}plate)`, d > 0 ? '' : 'transform="scale(-1 1)"').replace('transform="scale(-1 1)"', '')}${path(`M${-d * 26} 16C${-d * 30} -2 ${d * 4} -12 ${d * 26} -6C${d * 44} 0 ${d * 52} 8 ${d * 56} 17Z`, `url(#${u}plate)`)}${line(`M${-d * 26} 15H${d * 55}`, AMBER, 5)}${line(`M${d * 10} -8Q${d * 18} 3 ${d * 15} 14M${d * 27} -5Q${d * 35} 5 ${d * 33} 14`, '#120B26', 3.5)}${line('M-25 -29H25', AMBER, 5)}`
};

// Magia de Punch: un eclipse sobre la palma con fragmentos que lo orbitan
export const orb = (u) => eclipse(u, 25);
export const shard = () => `${path('M0 -11L6 0L0 11L-6 0Z', AMBER)}${path('M0 -11L6 0H0Z', '#FFF3C4')}`;
export const wave = () => `<circle r="60" fill="none" stroke="${AMBER}" stroke-width="7"/><circle r="50" fill="none" stroke="#FF6FB0" stroke-width="3"/>`;
export const bolt = () => `<path d="M0 0L14 -18L8 -24L30 -50" ${'fill="none"'} stroke="${EDGE}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0L14 -18L8 -24L30 -50" fill="none" stroke="#FFF1BE" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;

export const throne = (u) => `${path('M-118 0V-196C-118 -268 -84 -310 -66 -346C-44 -312 -28 -330 0 -384C28 -330 44 -312 66 -346C84 -310 118 -268 118 -196V0Z', '#1A1233')}${path('M-92 -18V-190C-92 -246 -66 -276 -54 -298C-36 -278 -20 -296 0 -334C20 -296 36 -278 54 -298C66 -276 92 -246 92 -190V-18Z', '#3A1F63')}${line('M-118 -4V-196C-118 -268 -84 -310 -66 -346C-44 -312 -28 -330 0 -384C28 -330 44 -312 66 -346C84 -310 118 -268 118 -196V-4', `url(#${u}gold)`, 7)}${[[-58, -70], [0, -70], [58, -70], [-30, -120], [30, -120], [-58, -170], [58, -170]].map(([x, y]) => el(x, y, 5, 5, AMBER, 'opacity=".75"')).join('')}`;
export const throneArms = (u) => both(`${path('M-150 0V-92C-150 -108 -138 -114 -122 -114H-98C-88 -114 -84 -106 -84 -96V0Z', `url(#${u}plate)`)}${line('M-150 -90C-150 -108 -138 -114 -122 -114H-98C-88 -114 -84 -106 -84 -96', `url(#${u}gold)`, 7)}${path('M-117 -78L-104 -58L-117 -34L-130 -58Z', `url(#${u}gold)`)}${path('M-117 -68L-110 -58L-117 -46L-124 -58Z', '#A32BD0')}`);

// ---------- Luna ----------
export const toy = {
  arm: '#22306F',
  leg: '#F4F1FF',
  torso: '#22306F',
  eye: { pupil: `${el(0, 0, 11, 12, '#1C2A63')}${el(0, 2.5, 7.6, 7.6, '#2FB9C9')}${el(0, 1, 4.6, 5.4, '#0E1638')}` },
  back: (u) => `${path('M-66 22A74 74 0 1 1 66 22A68 68 0 1 0 -66 22Z', `url(#${u}gold)`)}${star(0, -74, 7, '#FFF6D6')}${[[-38, -62], [38, -62]].map(([x, y]) => el(x, y, 3.4, 3.4, '#FFF6D6')).join('')}${path('M-52 -10C-66 14 -64 44 -46 54C-34 58 -26 50 -22 42H22C26 50 34 58 46 54C64 44 66 14 52 -10Z', `url(#${u}hair)`)}${line('M-54 14C-56 30 -52 42 -46 48M54 14C56 30 52 42 46 48', '#8F86D0', 3)}`,
  hat: (u) => `${both(`${el(-43, -43, 15, 14, `url(#${u}hair)`)}${line('M-50 -46Q-44 -54 -36 -48', W, 3.5, 'opacity=".9"')}`)}${path('M-52 -4C-56 -42 -28 -58 0 -58C28 -58 56 -42 52 -4C46 -20 38 -28 26 -30L14 -22L4 -32L-10 -24L-20 -32L-34 -24C-44 -18 -48 -12 -52 -4Z', `url(#${u}hair)`)}${line('M-34 -40C-24 -50 -10 -53 2 -52', W, 4, 'opacity=".9"')}${line('M-45 -24Q0 -50 45 -24', `url(#${u}gold)`, 4)}${path('M-6 -50A11 11 0 1 0 9 -38A9 9 0 1 1 -6 -50Z', '#FFE08A', 'transform="translate(-1 2)"')}`,
  mark: () => star(-35, 10, 4, TEAL),
  collar: (u) => `${path('M-58 -4Q0 -30 58 -4L50 22Q0 44 -50 22Z', '#F4F1FF')}${line('M-50 21Q0 43 50 21', `url(#${u}gold)`, 6)}${star(0, 18, 13, '#FFC247')}`,
  chest: (u) => `${both(line('M-14 -30C-26 0 -34 30 -42 58', `url(#${u}gold)`, 6))}${[[-40, 4, 6], [42, 14, 6], [0, 6, 8], [0, 40, 6], [-28, 44, 5], [30, 46, 5]].map(([x, y, r]) => star(x, y, r, '#BFD4FF')).join('')}`,
  hem: (u) => line('M-84 34Q0 62 84 34', `url(#${u}gold)`, 8),
  cuff: (u) => `${path('M-11 -19L11 -19L20 2Q0 9 -20 2Z', '#F4F1FF')}${line('M-20 1Q0 8 20 1', `url(#${u}gold)`, 4)}`,
  boot: (u, d) => `${path(`M${-d * 13} -14H${d * 11}L${d * 12} -4C${d * 24} -3 ${d * 30} 3 ${d * 28} 11H${-d * 13}Z`, '#3E56AE')}${line(`M${-d * 13} -13H${d * 11}`, `url(#${u}gold)`, 4.5)}${star(d * 10, 3, 3.6, '#FFC247')}`
};

// Círculo mágico de Luna: gira detrás de ella
export const runes = (u) => `${el(0, 0, 112, 112, `url(#${u}hex)`, 'opacity=".55"')}<circle r="92" fill="none" stroke="${TEAL}" stroke-width="4"/><circle r="78" fill="none" stroke="${TEAL}" stroke-width="2" stroke-dasharray="4 9"/>${[0, 60, 120, 180, 240, 300].map((a, i) => `<g transform="rotate(${a}) translate(0 -92)">${i % 2 ? star(0, 0, 9, '#E9FFFB') : path('M-4 -9A9.500 9.500 0 1 0 8 3A8 8 0 1 1 -4 -9Z', '#E9FFFB')}</g>`).join('')}`;
export const wisp = () => `${el(0, 0, 9, 9, TEAL, 'opacity=".35"')}${star(0, 0, 4.6, '#E9FFFB')}`;
