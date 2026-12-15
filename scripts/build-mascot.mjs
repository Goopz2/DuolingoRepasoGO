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
function openEyes([dx, dy] = [0, 0], { lid = 0, stars = false } = {}) {
  const eye = (cx, inner) => `
    ${el(cx, 146, 39, 42, C.white)}
    <g class="look">${el(cx + inner + dx, 149 + dy, 25, 28, C.ink)}
    ${stars ? star(cx + inner + dx + 3, 146 + dy, 15, C.white) + el(cx + inner + dx - 11, 164 + dy, 4.5, 4.5, C.white)
    : el(cx + inner + dx + 9, 138 + dy, 9.5, 10.5, C.white) + el(cx + inner + dx - 9, 161 + dy, 4.5, 4.5, C.white)}</g>`;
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
  return `<g transform="rotate(${tilt} 200 235)"><g class="nod">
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
  </g></g>`;
}

const body = ({ feet = true } = {}) => `
  ${feet ? foot(150, 388) + foot(250, 388) : ''}
  <g class="breathe">${path('M200 212C268 212 300 270 300 322C300 370 262 390 200 390C138 390 100 370 100 322C100 270 132 212 200 212Z', C.fur)}
  ${path('M100 322C100 370 138 390 200 390C262 390 300 370 300 322C292 358 254 374 200 374C146 374 108 358 100 322Z', C.furDark, 'opacity=".5"')}
  ${path('M200 262C240 262 258 296 258 324C258 358 234 374 200 374C166 374 142 358 142 324C142 296 160 262 200 262Z', C.furLight)}</g>`;
const foot = (cx, cy) => `${el(cx, cy, 42, 22, C.skinDark)}${el(cx, cy - 2, 40, 19, C.skin)}${line(`M${cx - 14} ${cy + 4}v8M${cx} ${cy + 6}v8M${cx + 14} ${cy + 4}v8`, C.skinDark, 5)}`;

// El inseparable peluche de orangután
const plush = (x, y, k = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><g class="sway">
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
</g></g>`;

// El mismo peluche cuando actúa solo: cabeza en (0,0), con brazos y gestos propios
const TOY_EYES = {
  open: ([dx, dy] = [0, 0]) => `<g class="blink">${el(-18, -9, 18, 18, C.plushCream)}${el(18, -9, 18, 18, C.plushCream)}${[-17, 17].map((x) => el(x + dx, -9 + dy, 11, 12, C.ink) + el(x + dx + 4, -13.5 + dy, 4.2, 4.2, C.white) + el(x + dx - 4, -4 + dy, 2, 2, C.white)).join('')}</g>`,
  happy: () => el(-18, -9, 18, 18, C.plushCream) + el(18, -9, 18, 18, C.plushCream) + line('M-28 -5Q-18 -20 -8 -5M8 -5Q18 -20 28 -5', C.ink, 6),
  sleep: () => el(-18, -9, 18, 18, C.plushCream) + el(18, -9, 18, 18, C.plushCream) + line('M-27 -9Q-18 0 -9 -9M9 -9Q18 0 27 -9', C.ink, 5)
};
const TOY_MOUTHS = {
  smile: line('M-13 19Q0 30 13 19', C.ink, 4.5),
  open: path('M-15 15Q0 20 15 15Q14 34 0 34Q-14 34 -15 15Z', C.ink) + path('M-8 30Q0 22 8 30Q4 34 0 34Q-4 34 -8 30Z', C.red),
  side: line('M-9 23Q4 25 11 17', C.ink, 4.5),
  o: el(0, 22, 6, 7, C.ink)
};
const toyHand = (x, y) => el(x, y, 13.5, 12.5, C.plushCream);
const toyArm = (d, w = 23) => line(d, C.plushDark, w);
const TOY_LEGS = {
  stand: `${line('M-18 108Q-28 128 -30 140M18 108Q28 128 30 140', C.plushDark, 27)}${el(-33, 148, 20, 13, C.plushCream)}${el(33, 148, 20, 13, C.plushCream)}`,
  jump: `${line('M-18 106Q-40 120 -50 138M18 106Q42 112 56 104', C.plushDark, 27)}${el(-54, 146, 18, 14, C.plushCream, 'transform="rotate(24 -54 146)"')}${el(66, 100, 14, 18, C.plushCream, 'transform="rotate(12 66 100)"')}`,
  fly: `${line('M-14 108Q-18 134 -16 150M14 108Q18 130 22 144', C.plushDark, 26)}${el(-16, 158, 15, 13, C.plushCream)}${el(23, 152, 15, 13, C.plushCream)}`
};
function toy({ eyes = TOY_EYES.open(), mouth = 'smile', arms = '', front = '', back = '', legs = 'stand', tilt = 0, hat = '' } = {}) {
  return `${back}${arms}${TOY_LEGS[legs]}
  <g class="breathe">${el(0, 80, 38, 44, C.plush)}${el(0, 88, 24, 30, C.plushCream)}${line('M0 64V112', C.plushDark, 3, 'stroke-dasharray="5 7" opacity=".7"')}</g>
  <g transform="rotate(${tilt} 0 40)"><g class="nod">
    ${el(-49, -2, 13, 14, C.plushDark)}${el(49, -2, 13, 14, C.plushDark)}${el(-49, -2, 7, 8, C.plushCream)}${el(49, -2, 7, 8, C.plushCream)}
    ${path('M-12 -42C-8 -58 2 -62 10 -56C4 -52 6 -47 10 -42Z', C.plushDark)}
    ${el(0, 0, 50, 45, C.plush)}
    ${path('M-50 2C-48 34 -24 45 0 45C24 45 48 34 50 2C44 26 24 35 0 35C-24 35 -44 26 -50 2Z', C.plushDark, 'opacity=".55"')}
    ${el(0, 18, 31, 21, C.plushCream)}
    ${eyes}
    ${el(-36, 14, 7, 5, C.pink, 'opacity=".7"')}${el(36, 14, 7, 5, C.pink, 'opacity=".7"')}
    ${line('M-5 8v1M5 8v1', C.ink, 5)}${TOY_MOUTHS[mouth]}${hat}
  </g></g>${front}`;
}

const ARM = C.furDark;
const hand = (cx, cy, r = 21) => `${el(cx, cy, r, r * 0.92, C.skinDark)}${el(cx - 1, cy - 2, r - 2.5, r * 0.92 - 2.5, C.skin)}`;
const arm = (d, w = 44) => line(d, ARM, w);
const twinkle = (cx, cy, r, delay = 0) => `<g class="twinkle" style="animation-delay:${delay}s">${star(cx, cy, r, C.gold)}</g>`;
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
.blink,.float,.wave,.breathe,.nod,.sway,.look,.write,.hop,.shade,.sob,.tear,.zz,.beat,.twinkle,.cape,.drop,.munch{transform-box:fill-box;transform-origin:50% 50%}
.blink{animation:b 4.6s infinite}
.float{animation:f 2.4s ease-in-out infinite}
.wave{transform-origin:var(--o,50% 100%);animation:w var(--t,1.1s) ease-in-out infinite alternate}
.breathe{transform-origin:50% 100%;animation:br 3s ease-in-out infinite}
.nod{transform-origin:50% 90%;animation:n 3s ease-in-out infinite}
.sway{transform-origin:50% 70%;animation:s 3.4s ease-in-out infinite}
.read .look{animation:r 4.2s ease-in-out infinite}
.write{transform-origin:50% 100%;animation:wr .42s ease-in-out infinite alternate}
.hop{transform-origin:50% 100%;animation:h 1.15s cubic-bezier(.3,0,.5,1) infinite}
.shade{animation:sh 1.15s cubic-bezier(.3,0,.5,1) infinite}
.sob{animation:so .5s ease-in-out infinite alternate}
.tear{transform-origin:50% 0;animation:t 2.2s ease-in infinite}
.zz{animation:z 3s ease-in-out infinite}
.beat{animation:be 1.2s ease-in-out infinite}
.twinkle{animation:tw 1.5s ease-in-out infinite}
.cape{transform-origin:50% 0;animation:c .5s ease-in-out infinite alternate}
.drop{animation:d .7s cubic-bezier(.34,1.56,.64,1) .25s both}
.munch{animation:m .5s ease-in-out infinite alternate}
@keyframes b{0%,44%,50%,94%,100%{transform:scaleY(1)}47%,97%{transform:scaleY(.08)}}
@keyframes f{50%{transform:translateY(-9px)}}
@keyframes w{from{transform:rotate(-9deg)}to{transform:rotate(13deg)}}
@keyframes br{50%{transform:scale(1.015,1.03)}}
@keyframes n{50%{transform:translateY(-4px) rotate(1.2deg)}}
@keyframes s{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(3deg)}}
@keyframes r{0%,8%{transform:translateX(-8px)}40%{transform:translateX(8px)}46%{transform:translate(-8px,4px)}84%{transform:translate(8px,4px)}100%{transform:translateX(-8px)}}
@keyframes wr{from{transform:rotate(-4deg) translateY(0)}to{transform:rotate(5deg) translateY(5px)}}
@keyframes h{0%,100%{transform:scale(1.07,.9)}14%{transform:scale(.95,1.07) translateY(-5px)}50%{transform:translateY(-40px)}86%{transform:scale(.97,1.05) translateY(-4px)}}
@keyframes sh{0%,100%{transform:scaleX(1.05)}50%{transform:scaleX(.7);opacity:.05}}
@keyframes so{from{transform:translateY(0)}to{transform:translateY(3px)}}
@keyframes t{0%{transform:scale(.2);opacity:0}25%{transform:none;opacity:1}80%{transform:translateY(46px);opacity:1}100%{transform:translateY(58px);opacity:0}}
@keyframes z{0%{transform:translate(-10px,16px) scale(.6);opacity:0}35%{opacity:1}100%{transform:translate(8px,-16px) scale(1.08);opacity:0}}
@keyframes be{0%,40%,100%{transform:none}18%{transform:scale(1.16)}30%{transform:scale(1.04)}}
@keyframes tw{0%,100%{transform:scale(1)}50%{transform:scale(.55) rotate(24deg);opacity:.6}}
@keyframes c{from{transform:skewX(-5deg) scaleY(.96)}to{transform:skewX(7deg) scaleY(1.05)}}
@keyframes d{from{transform:translateY(-150px) rotate(-18deg);opacity:0}to{transform:none;opacity:1}}
@keyframes m{from{transform:translate(0,0)}to{transform:translate(-5px,-4px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`;

const svg = (content, box = '30 24 340 400') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${STYLE}${content}</svg>`
  .replace(/\n\s*/g, '').replace(/ +\/>/g, '/>');

// Ojos a punto de llorar, para la pose del abrazo triste
const tearyEyes = () => openEyes([0, -3]) + el(147, 170, 15, 6, C.tear, 'opacity=".9"') + el(253, 170, 15, 6, C.tear, 'opacity=".9"')
  + `<g class="tear">${path('M286 178C296 192 298 198 298 204A11 11 0 0 1 276 204C276 198 279 190 286 178Z', C.tear)}</g>`;

const poses = {
  // Leyendo, con el peluche sentado al lado
  'meto-study': svg(`
    ${shadow(130)}${plush(338, 240, 1.1, 8)}${body()}
    <g class="read">${head({ eyes: openEyes([0, 9]), mouth: 'smile' })}</g>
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
    <g class="write"><g transform="rotate(14 326 250)">
      <rect x="313" y="186" width="28" height="108" fill="${C.blue}"/><rect x="313" y="186" width="10" height="108" fill="${C.blueDark}"/>
      ${path('M313 294H341L327 322Z', C.wood)}${path('M321 310H333L327 322Z', C.ink)}
      <rect x="313" y="174" width="28" height="14" fill="${C.line}"/>${path('M313 175V168Q313 156 327 156Q341 156 341 168V175Z', C.pink)}
    </g></g>${hand(324, 268, 23)}`, '4 20 376 412'),

  // Triste: abraza fuerte a su peluche
  'meto-empty': svg(`
    ${shadow()}<g class="sob">${body()}
    ${head({ eyes: tearyEyes(), mouth: 'sad', brows: 'worried', tilt: 6 })}
    ${plush(160, 284, 0.98, -8)}
    ${arm('M292 292Q318 350 232 344', 40)}${arm('M108 292Q80 354 160 362', 40)}${hand(224, 344)}${hand(168, 362)}</g>`, '28 20 346 424'),

  // Celebrando: salta con el peluche en alto
  'meto-celebrate': svg(`
    <g class="shade">${shadow(86, 428)}</g>
    <g class="hop">
      ${plush(350, 74, 0.92, 12)}
      ${arm('M122 284Q70 262 50 208', 46)}${arm('M278 284Q330 270 344 214', 46)}
      ${hand(47, 200, 25)}${hand(346, 204, 25)}
      <g transform="rotate(16 150 380)">${foot(146, 386)}</g><g transform="rotate(-16 250 380)">${foot(254, 386)}</g>
      ${body({ feet: false })}
      ${head({ eyes: happyEyes(), mouth: 'open' })}
    </g>
    ${twinkle(34, 96, 17)}${twinkle(382, 262, 16, .4)}${twinkle(262, 8, 12, .8)}
    <rect x="62" y="22" width="20" height="11" rx="4" fill="${C.blue}" transform="rotate(32 72 28)"/>
    <rect x="12" y="290" width="20" height="11" rx="4" fill="${C.purple}" transform="rotate(-40 22 296)"/>
    <rect x="364" y="316" width="20" height="11" rx="4" fill="${C.green}" transform="rotate(35 374 322)"/>
    ${el(20, 152, 7, 7, C.green)}${el(126, 10, 6, 6, C.purple)}`, '0 -44 416 486'),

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
    <g class="zz">${line('M334 74h24l-24 30h24', C.blue, 9)}</g><g class="zz" style="animation-delay:1.2s">${line('M364 40h18l-18 22h18', C.blue, 7)}</g>`, '32 20 358 424'),

  // Abrazo feliz: homenaje a Punch
  'meto-hug': svg(`
    ${shadow()}${body()}
    ${head({ eyes: sleepEyes(), mouth: 'smile', tilt: 8 })}
    ${plush(158, 284, 0.98, -8)}
    ${arm('M292 292Q318 350 232 344', 40)}${arm('M108 292Q80 354 160 362', 40)}${hand(224, 344)}${hand(168, 362)}
    <g class="beat">${path('M346 84C336 66 310 72 314 94C317 110 336 120 346 130C356 120 375 110 378 94C382 72 356 66 346 84Z', C.red)}</g>`, '28 20 364 424'),

  // Salta a buscar a su peluche (escena de subir de nivel)
  'meto-jump': svg(`
    ${arm('M124 288Q70 250 62 178', 46)}${arm('M276 288Q330 250 338 178', 46)}${hand(60, 168, 26)}${hand(340, 168, 26)}
    <g transform="rotate(26 150 380)">${foot(146, 388)}</g><g transform="rotate(-30 250 380)">${foot(258, 380)}</g>
    ${body({ feet: false })}
    ${head({ eyes: openEyes([0, -8]), mouth: 'open', brows: 'up' })}`, '16 16 368 412'),

  // Nivel nuevo: ojos de estrella, peluche en brazos y puño arriba
  'meto-triunfo': svg(`
    <g class="float">
    <g class="wave" style="--o:0% 100%;--t:.55s">${arm('M280 290Q340 262 346 190', 46)}${hand(347, 178, 27)}</g>
    <g transform="rotate(20 150 380)">${foot(146, 388)}</g><g transform="rotate(-24 250 380)">${foot(258, 382)}</g>
    ${body({ feet: false })}
    ${head({ eyes: openEyes([0, -2], { stars: true }), mouth: 'open', brows: 'up', tilt: -4 })}
    <g transform="translate(88 262) rotate(-12)">${toy({ eyes: TOY_EYES.happy(), mouth: 'open', arms: toyArm('M-24 52Q-58 40 -66 6') + toyHand(-67, 0) + toyArm('M24 52Q44 70 40 90') })}</g>
    ${arm('M108 336Q96 380 150 372', 36)}${hand(156, 370, 21)}
    </g>`, '0 2 396 442'),

  // Racha de aciertos: lentes de sol
  'meto-cool': svg(`
    ${shadow()}${body()}
    ${head({ eyes: openEyes(), mouth: 'smile', tilt: -4, extra: `<g class="drop">${path('M92 118H308V132H92Z', C.ink)}${path('M96 120H190Q194 178 146 182Q98 180 96 120ZM210 120H304Q302 180 254 182Q206 178 210 120Z', C.ink)}${path('M112 130H134L118 160Q110 146 112 130ZM226 130H248L232 160Q224 146 226 130Z', C.white, 'opacity=".32"')}</g>` })}
    ${arm('M108 290Q92 346 218 336', 42)}${hand(236, 330, 21)}${arm('M292 290Q312 350 178 350', 42)}${hand(164, 350, 21)}`, '30 14 340 412'),

  // ---------- El peluche por su cuenta ----------
  'peluche-hola': svg(`
    ${el(0, 164, 62, 7, '#000', 'opacity=".09"')}
    ${toy({ mouth: 'open', tilt: -5, arms: toyArm('M-24 52Q-54 70 -44 98') + toyHand(-41, 102) + `<g class="wave" style="--o:0% 100%;--t:.5s">${toyArm('M24 54Q66 48 78 8') + toyHand(79, 1)}</g>` })}`, '-84 -72 192 248'),

  'peluche-salto': svg(`
    <g class="shade">${el(0, 178, 56, 7, '#000', 'opacity=".09"')}</g>
    <g class="hop">${toy({ eyes: TOY_EYES.happy(), mouth: 'open', legs: 'jump', arms: toyArm('M-24 52Q-64 38 -72 0') + toyHand(-73, -7) + toyArm('M24 52Q64 38 72 0') + toyHand(73, -7) })}</g>
    ${twinkle(-78, -54, 10)}${twinkle(84, -46, 12, .5)}`, '-100 -106 206 296'),

  // Vuela con su capa
  'peluche-vuelo': svg(`
    <g class="float"><g transform="rotate(34)">${toy({ eyes: TOY_EYES.open([2, -4]), mouth: 'open', legs: 'fly', tilt: -20,
    back: `<g class="cape">${path('M-30 42Q0 30 30 42Q44 110 66 168Q44 158 30 176Q12 160 -6 180Q-22 162 -42 174Q-34 108 -30 42Z', C.red)}${path('M-30 42Q0 30 30 42Q34 60 36 76Q0 62 -33 78Z', '#D93636')}</g>`,
    arms: toyArm('M24 54Q60 20 54 -44') + toyHand(54, -54) + toyArm('M-24 54Q-50 78 -46 104') + toyHand(-45, 108) })}</g></g>`, '-166 -92 256 268'),

  // Ánimo: te ofrece un corazón
  'peluche-animo': svg(`
    ${el(0, 164, 62, 7, '#000', 'opacity=".09"')}
    ${toy({ mouth: 'smile', tilt: 6, front: `<g class="beat">${path('M0 78C-12 54 -46 62 -42 92C-39 114 -14 124 0 140C14 124 39 114 42 92C46 62 12 54 0 78Z', C.red)}${line('M-28 84Q-27 76 -20 74', C.white, 6, 'opacity=".75"')}</g>${toyArm('M-34 60Q-62 82 -44 102', 21) + toyHand(-39, 104) + toyArm('M34 60Q62 82 44 102', 21) + toyHand(39, 104)}` })}`, '-76 -70 152 246'),

  // Merienda: sentado con su plátano
  'peluche-platano': svg(`
    ${el(0, 164, 66, 7, '#000', 'opacity=".09"')}
    ${toy({ eyes: TOY_EYES.happy(), mouth: 'o', arms: toyArm('M-24 52Q-56 72 -46 100') + toyHand(-43, 104),
    front: `<g class="munch">${path('M14 20C18 44 40 58 70 50C76 48 78 56 72 60C44 80 6 62 2 26Z', C.gold)}${path('M14 20L2 26L4 14L12 12Z', C.paper)}${path('M8 34C18 58 44 66 70 54C50 72 12 64 8 34Z', C.goldDark, 'opacity=".5"')}${path('M69 50C76 47 79 56 72 60Z', C.ink)}${toyArm('M30 62Q52 78 46 64', 21)}${toyHand(44, 62)}</g>` })}`, '-76 -70 166 246'),

  // Siesta con gorro de dormir
  'peluche-siesta': svg(`
    ${el(0, 164, 66, 7, '#000', 'opacity=".09"')}
    ${toy({ eyes: TOY_EYES.sleep(), mouth: 'o', tilt: 12, arms: toyArm('M-24 52Q-50 74 -24 96') + toyArm('M24 52Q50 74 24 96'), front: toyHand(-16, 98) + toyHand(16, 98),
    hat: `${path('M-42 -24C-34 -62 10 -78 60 -44C40 -44 36 -36 38 -24Z', C.blue)}${line('M-42 -22Q0 -40 40 -22', '#BFE9FF', 14)}${el(64, -38, 11, 11, '#BFE9FF')}` })}
    <g class="zz">${line('M74 -74h15l-15 19h15', C.blue, 6)}</g><g class="zz" style="animation-delay:1.3s">${line('M98 -98h11l-11 14h11', C.blue, 5)}</g>`, '-78 -114 206 290'),

  // Duda: se rasca la cabeza
  'peluche-duda': svg(`
    ${el(0, 164, 62, 7, '#000', 'opacity=".09"')}
    ${toy({ eyes: TOY_EYES.open([3, -4]), mouth: 'side', tilt: -8, arms: toyArm('M-24 52Q-54 70 -44 98') + toyHand(-41, 102), front: `${toyArm('M32 60Q74 40 58 -10', 22)}<g class="munch">${toyHand(52, -18)}</g>` })}
    <g class="float">${line('M72 -72Q74 -88 88 -86Q102 -82 96 -68Q88 -60 88 -50', C.blue, 8)}${el(88, -35, 5, 5, C.blue)}</g>`, '-76 -100 190 276')
};

const FACE = head({ eyes: openEyes(), mouth: 'smile' }).replace(/ class="\w+"/g, '');
const flat = (content, box) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${content}</svg>`.replace(/\n\s*/g, '').replace(/ +\/>/g, '/>');
poses['meto-face'] = flat(FACE, '36 18 328 244');

for (const [name, content] of Object.entries(poses)) writeFileSync(`${OUT}${name}.svg`, content);

// Ícono de la app (instalable): cara sobre verde, dentro de la zona segura de Android
writeFileSync(`${PUBLIC}app-icon.svg`, flat(`<rect width="512" height="512" fill="${C.green}"/><g transform="translate(-24 40) scale(1.4)">${FACE}</g>`, '0 0 512 512'));
console.log(`Mascota: ${Object.keys(poses).length} ilustraciones generadas.`);
