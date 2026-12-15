// Genera las ilustraciones de la mascota (Meto, el oso de anteojos) a partir de
// piezas compartidas, para que todas las poses sean el mismo personaje.
// Uso: npm run mascot
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../src/assets/illustrations/', import.meta.url));
const PUBLIC = fileURLToPath(new URL('../public/', import.meta.url));

const C = {
  fur: '#9A6140', furDark: '#7C4A2E', furLight: '#B27650',
  cream: '#FFE3B8', creamDark: '#F8CB91', ink: '#3A2218',
  green: '#58CC02', greenDark: '#46A302', greenLight: '#89E219',
  blue: '#1CB0F6', blueDark: '#1899D6', gold: '#FFC800', goldDark: '#E5A400',
  pink: '#FF9C8F', red: '#FF4B4B', white: '#FFFFFF', paper: '#FFFFFF', line: '#D7DEE5', purple: '#CE82FF'
};

const el = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, color, width, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

const HEAD = 'M200 50C292 50 330 96 330 160C330 226 280 252 200 252C120 252 70 226 70 160C70 96 108 50 200 50Z';

const ears = () => `
  ${el(106, 78, 39, 39, C.fur)}${el(294, 78, 39, 39, C.fur)}
  ${el(106, 80, 21, 21, C.furDark)}${el(294, 80, 21, 21, C.furDark)}`;

// look: hacia dónde mira cada pupila
function openEyes([dx, dy] = [0, 0], { lid = 0 } = {}) {
  const eye = (cx, inner) => `
    ${el(cx, 146, 39, 42, C.white)}
    ${el(cx + inner + dx, 149 + dy, 25, 28, C.ink)}
    ${el(cx + inner + dx + 9, 138 + dy, 9.5, 10.5, C.white)}
    ${el(cx + inner + dx - 9, 161 + dy, 4.5, 4.5, C.white)}`;
  const lids = lid ? `<clipPath id="e"><ellipse cx="147" cy="146" rx="40" ry="43"/><ellipse cx="253" cy="146" rx="40" ry="43"/></clipPath><g clip-path="url(#e)"><rect x="100" y="100" width="200" height="${lid}" fill="${C.creamDark}"/></g>` : '';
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
    ${path('M70 168C74 228 124 252 200 252C276 252 326 228 330 168C318 212 270 234 200 234C130 234 82 212 70 168Z', C.furDark, 'opacity=".55"')}
    ${path('M147 92C179 92 190 112 200 112C210 112 221 92 253 92C287 92 309 116 309 148C309 178 290 200 262 203C256 232 232 248 200 248C168 248 144 232 138 203C110 200 91 178 91 148C91 116 113 92 147 92Z', C.cream)}
    ${el(106, 196, 17, 11, C.pink, 'opacity=".75"')}${el(294, 196, 17, 11, C.pink, 'opacity=".75"')}
    ${BROWS[brows]}
    ${eyes || openEyes()}
    ${path('M200 177C214 177 224 182 224 190C224 200 211 207 200 207C189 207 176 200 176 190C176 182 186 177 200 177Z', C.ink)}
    ${el(194, 185, 7, 3.5, C.white, 'opacity=".45"')}
    ${mouths[mouth]}
    ${extra}
  </g>`;
}

const body = ({ feet = true } = {}) => `
  ${feet ? `${el(150, 388, 42, 23, C.furDark)}${el(250, 388, 42, 23, C.furDark)}` : ''}
  ${path('M200 215C272 215 302 272 302 322C302 370 262 390 200 390C138 390 98 370 98 322C98 272 128 215 200 215Z', C.fur)}
  ${path('M200 262C240 262 260 296 260 326C260 362 236 380 200 380C164 380 140 362 140 326C140 296 160 262 200 262Z', C.cream)}`;

const scarf = (side = 1) => {
  const x = (v) => (side > 0 ? v : 400 - v);
  return `
  ${path(`M${x(240)} 262L${x(286)} 256Q${x(296)} 292 ${x(290)} 326Q${x(288)} 334 ${x(280)} 333L${x(252)} 330Q${x(244)} 329 ${x(245)} 320Q${x(250)} 292 ${x(240)} 262Z`, C.greenDark)}
  ${line('M120 243Q200 284 280 243', C.green, 36)}
  ${line('M140 244Q200 270 260 244', C.greenLight, 7, 'opacity=".8"')}`;
};

const ARM = C.furDark;
const arm = (d, w = 44) => line(d, ARM, w);
const shadow = (w = 112, y = 408) => el(200, y, w, 11, '#000', 'opacity=".09"');
const pads = (cx, cy) => el(cx, cy, 11, 10, C.creamDark);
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

const poses = {
  // Leyendo: libro abierto en las manos
  'meto-study': svg(`
    ${shadow()}${body()}${scarf()}
    ${head({ eyes: openEyes([0, 9]), mouth: 'smile' })}
    ${arm('M116 290Q90 318 104 342')}${arm('M284 290Q310 318 296 342')}
    ${path('M200 300C170 280 126 280 96 290Q90 292 90 299V372Q90 380 98 378C130 370 170 372 200 388C230 372 270 370 302 378Q310 380 310 372V299Q310 292 304 290C274 280 230 280 200 300Z', C.blue)}
    ${path('M200 300C170 280 126 280 96 290Q90 292 90 299V372Q90 380 98 378C130 370 170 372 200 388Z', C.blueDark)}
    ${star(255, 334, 19, C.gold)}${line('M120 318Q146 313 170 321M120 340Q142 336 160 341', C.white, 8, 'opacity=".55"')}
    ${path('M100 290C130 276 172 280 200 296C228 280 270 276 300 290L300 282C270 266 228 270 200 286C172 270 130 266 100 282Z', C.paper)}
    ${el(98, 344, 20, 18, ARM)}${el(302, 344, 20, 18, ARM)}`),

  // Examen: concentrado, con lápiz gigante y hoja
  'meto-exam': svg(`
    ${shadow()}${body()}${scarf(-1)}
    ${head({ eyes: openEyes([6, 7]), mouth: 'side', brows: 'focus' })}
    ${arm('M120 286Q78 300 82 340')}
    <g transform="rotate(-9 130 330)">
      <rect x="84" y="276" width="96" height="112" rx="12" fill="${C.gold}"/><rect x="93" y="288" width="78" height="92" rx="6" fill="#fff"/>
      <rect x="112" y="267" width="40" height="18" rx="7" fill="${C.goldDark}"/>
      ${line('M105 310l6 6 11-13M105 338l6 6 11-13', C.green, 6)}${line('M133 310h26M133 338h26M107 362h50', C.line, 6)}
    </g>
    ${el(90, 346, 21, 19, ARM)}
    ${arm('M284 292Q322 300 320 276')}
    <g class="wave"><g transform="rotate(14 322 250)">
      <rect x="309" y="176" width="28" height="118" fill="${C.blue}"/><rect x="309" y="176" width="10" height="118" fill="${C.blueDark}"/>
      ${path('M309 294H337L323 322Z', C.cream)}${path('M317 310H329L323 322Z', C.ink)}
      <rect x="309" y="164" width="28" height="14" fill="${C.line}"/>${path('M309 165V158Q309 146 323 146Q337 146 337 158V165Z', C.pink)}
    </g></g>${el(320, 266, 23, 21, ARM)}`, '30 24 340 400'),

  // Preocupado: mano en la barbilla y signo de pregunta
  'meto-empty': svg(`
    ${shadow()}${body()}${scarf()}
    ${head({ eyes: openEyes([-7, -8]), mouth: 'sad', brows: 'worried', tilt: -5 })}
    ${arm('M118 292Q84 322 112 348')}${el(118, 348, 22, 20, ARM)}
    ${arm('M284 304Q300 344 258 310Q244 290 238 262', 40)}${el(236, 256, 22, 20, ARM)}
    <g class="float">${line('M334 66Q336 44 354 44Q374 46 372 66Q370 80 354 86V98', C.blue, 13)}${el(354, 118, 8, 8, C.blue)}</g>`, '40 24 345 400'),

  // Celebrando: salto, brazos arriba y confeti
  'meto-celebrate': svg(`
    ${shadow(86, 428)}
    <g class="float">
      ${arm('M122 284Q70 262 50 204', 46)}${arm('M278 284Q330 262 350 204', 46)}
      ${el(47, 196, 26, 25, ARM)}${el(353, 196, 26, 25, ARM)}${pads(46, 194)}${pads(354, 194)}
      <g transform="rotate(16 150 380)">${el(146, 386, 42, 23, C.furDark)}</g><g transform="rotate(-16 250 380)">${el(254, 386, 42, 23, C.furDark)}</g>
      ${body({ feet: false })}${scarf()}
      ${head({ eyes: happyEyes(), mouth: 'open' })}
    </g>
    ${star(40, 96, 17, C.gold)}${star(362, 104, 20, C.gold)}${star(200, 18, 15, C.gold)}
    <rect x="72" y="28" width="20" height="11" rx="4" fill="${C.blue}" transform="rotate(32 82 34)"/>
    <rect x="308" y="26" width="20" height="11" rx="4" fill="${C.red}" transform="rotate(-28 318 32)"/>
    <rect x="12" y="290" width="20" height="11" rx="4" fill="${C.purple}" transform="rotate(-40 22 296)"/>
    <rect x="364" y="296" width="20" height="11" rx="4" fill="${C.green}" transform="rotate(35 374 302)"/>
    ${el(22, 152, 7, 7, C.green)}${el(384, 156, 7, 7, C.blue)}${el(138, 18, 6, 6, C.purple)}${el(262, 20, 6, 6, C.green)}`, '0 -4 400 446'),

  // Saludando: bienvenida y globos de diálogo
  'meto-wave': svg(`
    ${shadow()}
    <g class="wave" style="--o:0% 100%">${arm('M282 296Q336 282 346 226', 45)}${el(348, 216, 27, 26, ARM)}${pads(349, 214)}</g>
    ${body()}${scarf(-1)}
    ${head({ eyes: openEyes(), mouth: 'open', brows: 'none', tilt: 3 })}
    ${arm('M118 290Q82 320 104 350')}`, '44 24 340 400'),

  // Dormido: unidades que todavía están bloqueadas
  'meto-sleep': svg(`
    ${shadow(128)}${body()}${scarf()}
    ${arm('M116 296Q104 344 164 346', 42)}${arm('M284 296Q296 344 236 346', 42)}
    ${head({ eyes: sleepEyes(), mouth: 'sleep', tilt: -7 })}
    <g class="float">${line('M318 84h24l-24 30h24', C.blue, 9)}${line('M350 38h18l-18 22h18', C.blue, 7, 'opacity=".7"')}</g>`, '40 20 345 404')
};

const FACE = head({ eyes: openEyes().replace('class="blink"', ''), mouth: 'smile' });
const flat = (content, box) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${content}</svg>`.replace(/\n\s*/g, '').replace(/ +\/>/g, '/>');
poses['meto-face'] = flat(FACE, '62 34 276 224');

for (const [name, content] of Object.entries(poses)) writeFileSync(`${OUT}${name}.svg`, content);

// Ícono de la app (instalable): cara sobre verde, dentro de la zona segura de Android
writeFileSync(`${PUBLIC}app-icon.svg`, flat(`<rect width="512" height="512" fill="${C.green}"/><g transform="translate(-54 24) scale(1.55)">${FACE}</g>`, '0 0 512 512'));
console.log(`Mascota: ${Object.keys(poses).length} ilustraciones generadas.`);
