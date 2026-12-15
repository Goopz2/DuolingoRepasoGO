// Genera las ilustraciones de la mascota (un macaco bebé con su peluche, en honor a Punch) a partir de
// piezas compartidas, para que todas las poses sean el mismo personaje.
// Uso: npm run mascot
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../src/assets/illustrations/', import.meta.url));
const PUBLIC = fileURLToPath(new URL('../public/', import.meta.url));

const C = {
  fur: '#A58D7A', furDark: '#86705F', furLight: '#C6B19F',
  skin: '#FFC9B3', skinDark: '#F2A48E', muzzle: '#FFDCCB', ink: '#3A2A22',
  plush: '#FF8A1F', plushDark: '#E36C0A', plushCream: '#FFE9CC',
  green: '#58CC02', greenDark: '#46A302',
  blue: '#1CB0F6', blueDark: '#1899D6', gold: '#FFC800', goldDark: '#E5A400',
  pink: '#FF8F86', red: '#FF4B4B', white: '#FFFFFF', paper: '#FFFFFF', line: '#D7DEE5', purple: '#CE82FF',
  tear: '#7FD4FF', wood: '#FFE3B8'
};

const el = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, color, width, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// Cabeza con mechón despeinado, como un macaco bebé
const HEAD = 'M200 46C206 34 216 26 228 26C224 34 224 40 228 46C292 54 326 98 326 158C326 224 278 254 200 254C122 254 74 224 74 158C74 98 108 54 172 46C168 38 162 34 154 32C170 26 190 32 200 46Z';

const ears = () => `
  ${el(72, 152, 32, 36, C.skinDark)}${el(328, 152, 32, 36, C.skinDark)}
  ${el(74, 152, 23, 27, C.skin)}${el(326, 152, 23, 27, C.skin)}`;

// look: hacia dónde mira cada pupila
function openEyes([dx, dy] = [0, 0], { lid = 0 } = {}) {
  const eye = (cx, inner) => `
    ${el(cx, 146, 39, 42, C.white)}
    ${el(cx + inner + dx, 149 + dy, 25, 28, C.ink)}
    ${el(cx + inner + dx + 9, 138 + dy, 9.5, 10.5, C.white)}
    ${el(cx + inner + dx - 9, 161 + dy, 4.5, 4.5, C.white)}`;
  const lids = lid ? `<clipPath id="e"><ellipse cx="147" cy="146" rx="40" ry="43"/><ellipse cx="253" cy="146" rx="40" ry="43"/></clipPath><g clip-path="url(#e)"><rect x="100" y="100" width="200" height="${lid}" fill="${C.skinDark}"/></g>` : '';
  return `<g class="blink">${eye(147, 5)}${eye(253, -5)}${lids}</g>`;
}
const happyEyes = () => line('M118 156Q147 112 176 156', C.ink, 13) + line('M224 156Q253 112 282 156', C.ink, 13);
const sleepEyes = () => line('M120 146Q147 172 174 146', C.ink, 12) + line('M226 146Q253 172 280 146', C.ink, 12);

const mouths = {
  smile: line('M176 214Q200 236 224 214', C.ink, 8),
  open: path('M168 210Q200 219 232 210Q230 246 200 246Q170 246 168 210Z', C.ink) + path('M182 236Q200 222 218 236Q211 246 200 246Q189 246 182 236Z', C.red),
  small: line('M187 219Q200 226 213 219', C.ink, 8),
  sad: line('M182 225Q200 210 218 225', C.ink, 8),
  side: line('M184 220Q206 226 220 211', C.ink, 8),
  sleep: el(200, 222, 9, 8, C.ink)
};

const BROWS = {
  none: '',
  up: line('M122 88Q142 74 164 82', C.furDark, 11) + line('M236 82Q258 74 278 88', C.furDark, 11),
  focus: line('M120 84Q142 80 168 94', C.furDark, 12) + line('M280 84Q258 80 232 94', C.furDark, 12),
  worried: line('M116 98Q136 80 160 78', C.furDark, 11) + line('M284 98Q264 80 240 78', C.furDark, 11),
  ask: line('M120 76Q142 62 166 74', C.furDark, 11) + line('M236 86Q258 80 280 88', C.furDark, 11)
};

function head({ eyes, mouth = 'smile', brows = 'none', tilt = 0, extra = '' } = {}) {
  return `<g transform="rotate(${tilt} 200 235)">
    ${ears()}
    ${path(HEAD, C.fur)}
    ${path('M74 158C74 224 122 254 200 254C278 254 326 224 326 158C318 208 272 236 200 236C128 236 82 208 74 158Z', C.furDark, 'opacity=".5"')}
    ${path('M150 88C178 88 190 106 200 106C210 106 222 88 250 88C286 88 308 114 308 148C308 176 294 196 270 204C262 232 234 246 200 246C166 246 138 232 130 204C106 196 92 176 92 148C92 114 114 88 150 88Z', C.skin)}
    ${el(200, 212, 62, 34, C.muzzle)}
    ${el(112, 198, 16, 10, C.pink, 'opacity=".6"')}${el(288, 198, 16, 10, C.pink, 'opacity=".6"')}
    ${BROWS[brows]}
    ${eyes || openEyes()}
    ${line('M190 194Q193 190 196 194M204 194Q207 190 210 194', C.ink, 6)}
    ${mouths[mouth]}
    ${extra}
  </g>`;
}

const body = ({ feet = true } = {}) => `
  ${feet ? foot(150, 388) + foot(250, 388) : ''}
  ${path('M200 212C268 212 300 270 300 322C300 370 262 390 200 390C138 390 100 370 100 322C100 270 132 212 200 212Z', C.fur)}
  ${path('M100 322C100 370 138 390 200 390C262 390 300 370 300 322C292 358 254 374 200 374C146 374 108 358 100 322Z', C.furDark, 'opacity=".5"')}
  ${path('M200 262C240 262 258 296 258 324C258 358 234 374 200 374C166 374 142 358 142 324C142 296 160 262 200 262Z', C.furLight)}`;
const foot = (cx, cy) => `${el(cx, cy, 42, 22, C.skinDark)}${el(cx, cy - 2, 40, 19, C.skin)}${line(`M${cx - 14} ${cy + 4}v8M${cx} ${cy + 6}v8M${cx + 14} ${cy + 4}v8`, C.skinDark, 5)}`;

// El inseparable peluche de orangután
const plush = (x, y, k = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">
  ${line('M-24 50Q-50 74 -46 104', C.plushDark, 23)}${line('M24 50Q50 74 46 104', C.plushDark, 23)}
  ${el(-46, 108, 13, 12, C.plushCream)}${el(46, 108, 13, 12, C.plushCream)}
  ${line('M-18 108Q-30 128 -32 138M18 108Q30 128 32 138', C.plushDark, 27)}
  ${el(-34, 146, 19, 13, C.plushCream)}${el(34, 146, 19, 13, C.plushCream)}
  ${el(0, 80, 37, 43, C.plush)}
  ${path('M-12 -42C-8 -56 2 -58 8 -54C4 -50 6 -46 10 -42Z', C.plushDark)}
  ${el(0, 0, 50, 45, C.plush)}
  ${path('M-50 2C-48 34 -24 45 0 45C24 45 48 34 50 2C44 26 24 35 0 35C-24 35 -44 26 -50 2Z', C.plushDark, 'opacity=".55"')}
  ${el(-18, -9, 18, 18, C.plushCream)}${el(18, -9, 18, 18, C.plushCream)}
  ${el(0, 17, 31, 21, C.plushCream)}
  ${el(-17, -9, 10.5, 11.5, C.ink)}${el(17, -9, 10.5, 11.5, C.ink)}
  ${el(-13, -13, 4, 4, C.white)}${el(21, -13, 4, 4, C.white)}
  ${line('M-5 8v1M5 8v1', C.ink, 5)}${line('M-13 20Q0 30 13 20', C.ink, 4.5)}
</g>`;

const ARM = C.furDark;
const hand = (cx, cy, r = 21) => `${el(cx, cy, r, r * 0.92, C.skinDark)}${el(cx - 1, cy - 2, r - 2.5, r * 0.92 - 2.5, C.skin)}`;
const arm = (d, w = 44) => line(d, ARM, w);
const shadow = (w = 112, y = 408) => el(200, y, w, 11, '#000', 'opacity=".09"');
const star = (cx, cy, r, fill) => {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const q = i % 2 ? r * 0.5 : r;
    p.push(`${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${p.join(' ')}" fill="${fill}" stroke="${fill}" stroke-width="${r * 0.28}" stroke-linejoin="round"/>`;
};

const STYLE = `<style>
.blink,.float,.wave{transform-box:fill-box;transform-origin:center}
.blink{animation:b 5s infinite}
.float{animation:f 2.4s ease-in-out infinite}
.wave{transform-origin:var(--o,50% 100%);animation:w 1.6s ease-in-out infinite}
@keyframes b{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}}
@keyframes f{50%{transform:translateY(-7px)}}
@keyframes w{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(9deg)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`;

const svg = (content, box = '30 24 340 400') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${STYLE}${content}</svg>`
  .replace(/\n\s*/g, '').replace(/ +\/>/g, '/>');

// Ojos a punto de llorar, para la pose del abrazo triste
const tearyEyes = () => openEyes([0, -3]) + el(147, 170, 15, 6, C.tear, 'opacity=".9"') + el(253, 170, 15, 6, C.tear, 'opacity=".9"')
  + path('M286 178C296 192 298 198 298 204A11 11 0 0 1 276 204C276 198 279 190 286 178Z', C.tear);

const poses = {
  // Leyendo, con el peluche sentado al lado
  'meto-study': svg(`
    ${shadow(130)}${plush(338, 240, 1.1, 8)}${body()}
    ${head({ eyes: openEyes([0, 9]), mouth: 'smile' })}
    ${arm('M116 290Q90 318 104 342')}${arm('M284 290Q310 318 296 342')}
    ${path('M200 300C170 280 126 280 96 290Q90 292 90 299V372Q90 380 98 378C130 370 170 372 200 388C230 372 270 370 302 378Q310 380 310 372V299Q310 292 304 290C274 280 230 280 200 300Z', C.green)}
    ${path('M200 300C170 280 126 280 96 290Q90 292 90 299V372Q90 380 98 378C130 370 170 372 200 388Z', C.greenDark)}
    ${star(255, 334, 19, C.gold)}${line('M120 318Q146 313 170 321M120 340Q142 336 160 341', C.white, 8, 'opacity=".55"')}
    ${path('M100 290C130 276 172 280 200 296C228 280 270 276 300 290L300 282C270 266 228 270 200 286C172 270 130 266 100 282Z', C.paper)}
    ${hand(96, 346)}${hand(304, 346)}`, '30 20 372 404'),

  // Examen: concentrado, lápiz en una mano y el peluche bajo el brazo
  'meto-exam': svg(`
    ${shadow(124)}${body()}
    ${plush(98, 268, 1.02, -8)}
    ${arm('M78 338Q84 362 140 356', 38)}${hand(146, 354, 20)}
    ${head({ eyes: openEyes([6, 7]), mouth: 'side', brows: 'focus' })}
    ${arm('M284 292Q322 300 324 276')}
    <g class="wave"><g transform="rotate(14 326 250)">
      <rect x="313" y="186" width="28" height="108" fill="${C.blue}"/><rect x="313" y="186" width="10" height="108" fill="${C.blueDark}"/>
      ${path('M313 294H341L327 322Z', C.wood)}${path('M321 310H333L327 322Z', C.ink)}
      <rect x="313" y="174" width="28" height="14" fill="${C.line}"/>${path('M313 175V168Q313 156 327 156Q341 156 341 168V175Z', C.pink)}
    </g></g>${hand(324, 268, 23)}`, '4 20 376 412'),

  // Triste: abraza fuerte a su peluche
  'meto-empty': svg(`
    ${shadow()}${body()}
    ${head({ eyes: tearyEyes(), mouth: 'sad', brows: 'worried', tilt: 6 })}
    ${plush(160, 284, 0.98, -8)}
    ${arm('M292 292Q318 350 232 344', 40)}${arm('M108 292Q80 354 160 362', 40)}${hand(224, 344)}${hand(168, 362)}`, '28 20 346 424'),

  // Celebrando: salta con el peluche en alto
  'meto-celebrate': svg(`
    ${shadow(86, 428)}
    <g class="float">
      ${plush(350, 74, 0.92, 12)}
      ${arm('M122 284Q70 262 50 208', 46)}${arm('M278 284Q330 270 344 214', 46)}
      ${hand(47, 200, 25)}${hand(346, 204, 25)}
      <g transform="rotate(16 150 380)">${foot(146, 386)}</g><g transform="rotate(-16 250 380)">${foot(254, 386)}</g>
      ${body({ feet: false })}
      ${head({ eyes: happyEyes(), mouth: 'open' })}
    </g>
    ${star(34, 96, 17, C.gold)}${star(382, 262, 16, C.gold)}${star(262, 8, 12, C.gold)}
    <rect x="62" y="22" width="20" height="11" rx="4" fill="${C.blue}" transform="rotate(32 72 28)"/>
    <rect x="12" y="290" width="20" height="11" rx="4" fill="${C.purple}" transform="rotate(-40 22 296)"/>
    <rect x="364" y="316" width="20" height="11" rx="4" fill="${C.green}" transform="rotate(35 374 322)"/>
    ${el(20, 152, 7, 7, C.green)}${el(126, 10, 6, 6, C.purple)}`, '0 -8 416 450'),

  // Saludando, con el peluche en el otro brazo
  'meto-wave': svg(`
    ${shadow(122)}
    <g class="wave" style="--o:0% 100%">${arm('M282 296Q336 282 346 226', 45)}${hand(348, 216, 26)}</g>
    ${body()}
    ${head({ eyes: openEyes(), mouth: 'open', tilt: 3 })}
    ${plush(100, 268, 1.02, -8)}
    ${arm('M80 338Q86 362 144 356', 38)}${hand(150, 354, 20)}`, '4 20 382 412'),

  // Dormido abrazando al peluche: unidades bloqueadas
  'meto-sleep': svg(`
    ${shadow(128)}${body()}
    ${head({ eyes: sleepEyes(), mouth: 'sleep', tilt: -7 })}
    ${plush(238, 284, 0.98, 8)}
    ${arm('M108 292Q82 350 172 344', 40)}${arm('M292 292Q320 354 240 362', 40)}${hand(178, 344)}${hand(232, 362)}
    <g class="float">${line('M334 74h24l-24 30h24', C.blue, 9)}${line('M364 34h18l-18 22h18', C.blue, 7, 'opacity=".7"')}</g>`, '32 20 358 424'),

  // Abrazo feliz: homenaje a Punch
  'meto-hug': svg(`
    ${shadow()}${body()}
    ${head({ eyes: sleepEyes(), mouth: 'smile', tilt: 8 })}
    ${plush(158, 284, 0.98, -8)}
    ${arm('M292 292Q318 350 232 344', 40)}${arm('M108 292Q80 354 160 362', 40)}${hand(224, 344)}${hand(168, 362)}
    <g class="float">${path('M346 84C336 66 310 72 314 94C317 110 336 120 346 130C356 120 375 110 378 94C382 72 356 66 346 84Z', C.red)}</g>`, '28 20 364 424')
};

const FACE = head({ eyes: openEyes().replace('class="blink"', ''), mouth: 'smile' });
const flat = (content, box) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${content}</svg>`.replace(/\n\s*/g, '').replace(/ +\/>/g, '/>');
poses['meto-face'] = flat(FACE, '36 18 328 244');

for (const [name, content] of Object.entries(poses)) writeFileSync(`${OUT}${name}.svg`, content);

// Ícono de la app (instalable): cara sobre verde, dentro de la zona segura de Android
writeFileSync(`${PUBLIC}app-icon.svg`, flat(`<rect width="512" height="512" fill="${C.green}"/><g transform="translate(-24 40) scale(1.4)">${FACE}</g>`, '0 0 512 512'));
console.log(`Mascota: ${Object.keys(poses).length} ilustraciones generadas.`);
