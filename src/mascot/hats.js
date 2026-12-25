// Lo que va en la cabeza gira con ella. Cada gorro es una lista de piezas y cada pieza sabe cómo se mueve:
//   wrap   forma apoyada en el cráneo: la orilla no cambia y lo de adelante se corre hacia donde mira
//   badge  adorno del frente (estrella, calavera, joya): se corre, se angosta y se esconde al dar la vuelta
//   tip    punta suelta (pompón, borla): se queda arriba y se bambolea
//   swing  pieza que sale de un costado (nudo, cuernos): gira como una manecilla vista desde arriba
//   board  tabla del birrete: un cuadrado de verdad que rota sobre la cabeza
// De frente y sin mirar arriba ni abajo, el dibujo queda igual que siempre.
import { C, n1, pt, el, path, pen, line, star } from './svg.js';
import { onBall, slide } from './turn.js';

const DEG = 180 / Math.PI;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, k) => a + (b - a) * k;
const r3 = (v) => Math.round(v * 1000) / 1000;

// ---------- Piezas ----------
const read = (d) => {
  const out = [];
  let [x, y] = [0, 0];
  for (const [, c, rest] of d.matchAll(/([MLCQHVZ])([^MLCQHVZ]*)/g)) {
    const n = (rest.match(/-?\d*\.?\d+/g) || []).map(Number);
    if (c === 'Z') { out.push({ c, p: [] }); continue; }
    if (c === 'H') { x = n[0]; out.push({ c: 'L', p: [[x, y]] }); continue; }
    if (c === 'V') { y = n[0]; out.push({ c: 'L', p: [[x, y]] }); continue; }
    const p = [];
    for (let i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]);
    [x, y] = p[p.length - 1];
    out.push({ c, p });
  }
  return out;
};
const write = (cmds, f) => cmds.map(({ c, p }) => c + p.map((q) => pt(f(q))).join(' ')).join('');

const wrap = (d, fill, extra = '') => ({ kind: 'wrap', cmds: read(d), attrs: `fill="${fill}" ${extra}` });
const rib = (d, color, w, extra = '') => ({ kind: 'wrap', cmds: read(d), attrs: `${pen(color, w)} ${extra}` });
const badge = (x, y, w, art) => ({ kind: 'badge', x, y, w, art });
const dot = (x, y, r, color) => ({ kind: 'dot', x, y, art: el(0, 0, r, r, color) });
const tip = (x, y, art, by = 0.5) => ({ kind: 'tip', x, y, art, by });
const swing = (from, art) => ({ kind: 'swing', from, art });
const puff = (x, y, r) => el(x, y, r, r, '#DCE6F0') + el(x - r * 0.12, y - r * 0.14, r * 0.84, r * 0.82, '#F4F8FC'); // pompón: blanco con su sombrita, para que se vea también sobre fondo blanco
const HORN = '#F6E2B8';

// ---------- Punch: centro 200, cráneo de 74 a 326, frente en y = 84 ----------
const P = {
  beanie: (a, b) => [wrap('M96 92C92 30 140 4 200 4C260 4 308 30 304 92Z', a), rib('M150 22Q138 50 138 80M200 10V78M250 22Q262 50 262 80', b, 5, 'opacity=".6"'), rib('M100 88Q200 52 300 88', b, 30), rib('M100 84Q200 48 300 84', C.white, 5, 'opacity=".35" stroke-dasharray="4 14"'), tip(200, 12, puff(200, -4, 24), 0.7)],
  santa: (a, b) => [wrap('M98 90C96 26 146 -14 216 -22C256 -23 290 -8 304 20C306 44 304 68 302 90Q200 52 98 90Z', a), tip(262, 24, path('M216 -22C292 -26 340 22 346 84C318 44 292 36 268 44Z', a) + path('M268 44C256 28 236 20 214 22C240 30 262 50 276 74Z', b) + puff(346, 92, 24), 0.55), rib('M102 88Q200 50 298 88', '#F4F8FC', 34)],
  band: (a, b) => [swing([304, 92], path('M302 92L338 74L334 98ZM304 98L342 108L322 124Z', b)), wrap('M90 108Q200 52 310 108L304 84Q200 34 96 84Z', a), rib('M96 98Q200 46 304 98', C.white, 5, 'opacity=".8"')],
  party: (a, b) => [wrap('M140 62L206 -56L262 60Q200 84 140 62Z', a), rib('M160 28Q196 20 236 8M182 -12L224 -22', b, 11), tip(206, -50, el(206, -58, 17, 17, b) + [-45, 45].map((r) => `<ellipse cx="206" cy="-58" rx="6" ry="25" fill="${b}" transform="rotate(${r} 206 -58)"/>`).join(''), 1)],
  safari: (a, b) => [wrap('M112 84C112 26 146 0 200 0C254 0 288 26 288 84Z', a), rib('M200 4V36', b, 5, 'opacity=".5"'), rib('M114 70Q200 40 286 70', b, 15), wrap('M52 104C92 70 148 62 200 62C252 62 308 70 348 104C304 92 252 88 200 88C148 88 96 92 52 104Z', a), rib('M60 102Q200 72 340 102', b, 4, 'opacity=".6"')],
  beret: (a, b) => [wrap('M92 78C60 60 78 14 150 4C230 -10 322 10 318 56C316 78 290 78 270 78C214 58 146 62 92 78Z', a), rib('M100 82Q200 50 286 82', b, 14), tip(196, 4, line('M196 4Q194 -12 204 -20', b, 9), 0.5)],
  grad: (a, b) => [wrap('M110 88V44H290V88Q200 54 110 88Z', a), { kind: 'board', y: 20, r: 152, deep: 54, a, b, cord: [114, 18], w: 6, knob: [8, 5], drop: 52, tassel: 'M-8 0H8L12 34H-12Z' }],
  crown: (a, b) => [wrap('M112 86L98 8L152 42L200 -24L248 42L302 8L288 86Q200 50 112 86Z', a), rib('M112 84Q200 48 288 84', b, 13), dot(98, 6, 11, a), dot(200, -26, 11, a), dot(302, 6, 11, a), badge(200, 34, 12, el(200, 34, 12, 14, '#FF4B4B')), badge(146, 50, 8, el(146, 50, 8, 9, '#1CB0F6')), badge(254, 50, 8, el(254, 50, 8, 9, '#58CC02'))],
  wizard: (a, b) => [wrap('M122 74C136 28 168 -14 222 -42C244 -54 266 -42 258 -26C250 -15 238 -20 234 -10C246 14 264 42 280 74Z', a), rib('M122 66Q200 38 280 66', b, 13), wrap('M48 106C92 70 148 62 200 62C252 62 308 70 352 106C304 92 252 88 200 88C148 88 96 92 48 106Z', a), badge(188, 14, 17, star(188, 14, 17, b)), badge(217, -10, 9, star(217, -10, 9, C.white)), badge(236, 34, 9, star(236, 34, 9, C.white))],
  pirate: (a, b) => [wrap('M58 104C66 22 130 -18 200 -18C270 -18 334 22 342 104C296 74 246 66 200 66C154 66 104 74 58 104Z', a), rib('M60 98C106 70 154 62 200 62C246 62 294 70 340 98', b, 8), badge(200, 18, 40, `${el(200, 14, 22, 20, C.white)}<rect x="189" y="26" width="22" height="16" rx="5" fill="${C.white}"/>${el(192, 14, 5.5, 6.5, a)}${el(208, 14, 5.5, 6.5, a)}${line('M162 40L176 34M238 40L224 34', C.white, 7)}`)],
  viking: (a, b) => [swing([112, 40], path('M112 58C66 60 30 30 34 -34C56 2 84 12 124 14Z', HORN)), swing([288, 40], path('M288 58C334 60 370 30 366 -34C344 2 316 12 276 14Z', HORN)), wrap('M98 90C96 26 142 0 200 0C258 0 304 26 302 90Q200 54 98 90Z', a), rib('M200 4V66', b, 15), rib('M100 86Q200 50 300 86', b, 17), ...[[128, 73], [164, 64], [236, 64], [272, 73]].map(([x, y]) => dot(x, y, 4.5, '#FFC800'))],
  sleuth: (a, b) => [wrap('M104 86C100 24 142 0 200 0C258 0 300 24 296 86Z', a), rib('M150 10V72M200 0V68M250 10V72M112 46H288', b, 5, 'opacity=".55"'), wrap('M70 104C96 72 148 64 200 64C252 64 304 72 330 104C290 92 244 88 200 88C156 88 110 92 70 104Z', b), tip(200, 0, el(200, -2, 13, 9, b), 0.2)],
  phones: (a, b) => [{ kind: 'arch', cmds: read('M66 148C60 60 120 26 200 26C280 26 340 60 334 148'), attrs: pen(b, 17) }, { kind: 'arch', cmds: read('M72 130C72 66 126 34 200 34'), attrs: `${pen(C.white, 4)} opacity=".4"` }, { kind: 'pad', x: 62, y: 154, art: `<rect x="40" y="112" width="44" height="84" rx="22" fill="${a}"/>${line('M52 134V172', C.white, 5, 'opacity=".45"')}` }, { kind: 'pad', x: 338, y: 154, art: `<rect x="316" y="112" width="44" height="84" rx="22" fill="${a}"/>${line('M348 134V172', C.white, 5, 'opacity=".45"')}` }]
};
// ---------- Peluche: centro 0, cráneo de 50 × 45, frente en y = -26 ----------
const T = {
  beanie: (a, b) => [wrap('M-42 -22C-44 -58 -20 -70 0 -70C20 -70 44 -58 42 -22Z', a), rib('M-41 -25Q0 -44 41 -25', b, 13), tip(0, -66, puff(0, -73, 11), 0.7)],
  santa: (a, b) => [wrap('M-42 -24C-42 -56 -18 -74 12 -76C30 -76 44 -66 48 -50C48 -40 45 -30 42 -24Q0 -42 -42 -24Z', a), tip(28, -54, path('M12 -76C46 -76 62 -50 64 -22C50 -44 40 -46 30 -42Z', a) + path('M30 -42C24 -50 14 -54 4 -52C18 -46 28 -38 34 -28Z', b) + puff(63, -19, 10), 0.55), rib('M-41 -24Q0 -42 41 -24', '#F4F8FC', 14)],
  band: (a, b) => [swing([44, -20], path('M43 -22L60 -32L58 -20ZM44 -19L62 -14L52 -7Z', b)), wrap('M-46 -15Q0 -40 46 -15L43 -27Q0 -50 -43 -27Z', a)],
  mask: (a, b) => [{ kind: 'strap', attrs: `fill="${b}"` }, { kind: 'mask', attrs: `fill="${a}"` }, { kind: 'holes', attrs: `fill="${C.cream}"` }],
  party: (a, b) => [wrap('M-24 -37.1L2 -76.1L26 -37.1Q0 -28 -24 -37.1Z', a), rib('M-14 -48L14 -54.3', b, 5), tip(2, -74, el(2, -77, 7, 7, b), 1)],
  safari: (a, b) => [wrap('M-34 -26C-34 -56 -18 -68 0 -68C18 -68 34 -56 34 -26Z', a), rib('M-34 -32Q0 -46 34 -32', b, 7), wrap('M-64 -16C-44 -34 -20 -36 0 -36C20 -36 44 -34 64 -16C40 -24 20 -25 0 -25C-20 -25 -40 -24 -64 -16Z', a)],
  beret: (a, b) => [wrap('M-44 -28C-60 -42 -44 -62 -10 -66C30 -70 58 -56 50 -36C46 -28 36 -30 30 -32C6 -42 -22 -40 -44 -28Z', a), tip(2, -66, line('M2 -66Q1 -74 6 -77', b, 4.5), 0.5)],
  grad: (a, b) => [wrap('M-36 -24V-46H36V-24Q0 -42 -36 -24Z', a), { kind: 'board', y: -55, r: 62, deep: 23, a, b, cord: [50, 10], w: 3.4, knob: [3.5, 2.2], drop: 20, tassel: 'M-4 0H4L6 15H-6Z' }],
  crown: (a, b) => [wrap('M-34 -27L-41 -62L-19 -47L0 -76L19 -47L41 -62L34 -27Q0 -43 -34 -27Z', a), rib('M-34 -28Q0 -44 34 -28', b, 6), ...[[-41, -63], [0, -77], [41, -63]].map(([x, y]) => dot(x, y, 5, a)), badge(0, -52, 5, el(0, -52, 5, 6, '#FF4B4B'))],
  wizard: (a, b) => [wrap('M-34 -30C-26 -49.6 -12 -68.3 14 -82.4C24 -87 32 -80.8 28 -76.1C20 -73 18 -69.9 18 -66.8C24 -54.3 30 -43.4 34 -30Z', a), rib('M-33 -33Q0 -44.1 33 -33', b, 6), wrap('M-64 -16C-44 -34 -20 -35.6 0 -35.6C20 -35.6 44 -34 64 -16C40 -24 20 -25 0 -25C-20 -25 -40 -24 -64 -16Z', a), badge(0, -55, 7, star(0, -55, 7, b))],
  pirate: (a, b) => [wrap('M-60 -14C-56 -56 -26 -74 0 -74C26 -74 56 -56 60 -14C40 -32 20 -37 0 -37C-20 -37 -40 -32 -60 -14Z', a), rib('M-58 -18C-40 -34 -20 -39 0 -39C20 -39 40 -34 58 -18', b, 4), badge(0, -57, 9, el(0, -57, 9, 8, C.white) + el(-3.4, -57, 2.3, 2.8, a) + el(3.4, -57, 2.3, 2.8, a))],
  viking: (a, b) => [swing([-34, -48], path('M-38 -38C-60 -38 -72 -54 -68 -82C-58 -64 -46 -60 -32 -58Z', HORN)), swing([34, -48], path('M38 -38C60 -38 72 -54 68 -82C58 -64 46 -60 32 -58Z', HORN)), wrap('M-42 -23C-44 -56 -22 -69 0 -69C22 -69 44 -56 42 -23Q0 -41 -42 -23Z', a), rib('M0 -68V-36', b, 7), rib('M-41 -25Q0 -43 41 -25', b, 8)],
  phones: (a, b) => [{ kind: 'arch', cmds: read('M-53 -4C-54 -44 -28 -58 0 -58C28 -58 54 -44 53 -4'), attrs: pen(b, 7) }, { kind: 'pad', x: -54, y: -1, art: `<rect x="-64" y="-18" width="19" height="34" rx="9.5" fill="${a}"/>` }, { kind: 'pad', x: 54, y: -1, art: `<rect x="45" y="-18" width="19" height="34" rx="9.5" fill="${a}"/>` }],
  // Gorro de dormir
  night: () => [wrap('M-44 -20C-40 -58 0 -72 30 -52C40 -44 44 -32 43 -20Z', C.blue), tip(16, -52, path('M4 -64C34 -70 70 -58 84 -26C62 -42 46 -40 34 -34Z', C.blue) + path('M30 -52C54 -56 74 -44 84 -26C66 -38 50 -40 38 -36Z', C.blueDark) + el(85, -22, 11, 11, C.sky), 1.1), rib('M-43 -20Q0 -36 43 -20', C.sky, 14)]
};

// Medidas de cada cabeza: centro, radio, alto del gorro (punta y orilla), cuánto baja la frente al mirar abajo y cuánto se corren las orejas
const SKULL = {
  p: { c: 200, r: 128, top: -20, rim: 92, nod: 9, ears: 22, art: P },
  t: { c: 0, r: 54, top: -76, rim: -20, nod: 3.6, ears: 9, art: T }
};

const cache = new Map();
export function hatParts(id, hat) {
  const key = `${id}|${hat}`;
  if (!cache.has(key)) cache.set(key, SKULL[id].art[hat[0]](hat[1], hat[2]));
  return cache.get(key);
}

// Atributos de cada pieza para este cuadro. yaw: hacia dónde mira, en grados; ty: arriba (-) o abajo (+); sway: vaivén de lo que cuelga.
// eyes: dónde quedaron los ojos, para el antifaz
export function hatFrame(out, key, id, hat, yaw, ty, sway = 0, eyes = null) {
  const S = SKULL[id];
  const sin = Math.sin(yaw / DEG);
  const front = Math.cos(yaw / DEG) > -0.05;
  const s = clamp(sin, -0.5, 0.5) * (front ? 1 : -1);
  const low = (y) => clamp((y - S.top) / (S.rim - S.top), 0, 1); // 0 en la punta, 1 en la orilla
  // De espaldas la orilla del gorro se ve pareja, sin la curva de la frente
  const push = ([x, y]) => {
    const u = clamp(1 - ((x - S.c) / S.r) ** 2, 0, 1);
    return [x + S.r * s * 0.86 * u * (0.25 + 0.75 * low(y)), y + ty * S.nod * u * (0.35 + 0.65 * low(y))];
  };
  hatParts(id, hat).forEach((p, i) => {
    const k = `${key}${i}`;
    if (p.kind === 'wrap') out[k] = { d: write(p.cmds, push) };
    else if (p.kind === 'badge' || p.kind === 'dot') {
      const b = p.kind === 'badge' ? onBall(p.x - S.c, p.w, S.r * (0.72 + 0.28 * low(p.y)), yaw) : { on: front || Math.abs(p.x - S.c) > S.r * 0.6, k: 1 };
      if (p.kind === 'badge' && Math.cos(yaw / DEG) < 0.45) b.on = false; // de perfil ya no se alcanza a ver
      const [x, y] = push([p.x, p.y]);
      out[k] = p.kind === 'dot' ? { transform: `translate(${pt([x, y])})`, display: b.on ? 'inline' : 'none' }
        : { transform: `translate(${n1(S.c + b.x - p.x * b.k)} ${n1(y - p.y)}) scale(${r3(b.k)} 1)`, display: b.on ? 'inline' : 'none' };
    } else if (p.kind === 'tip') {
      const [x, y] = push([p.x, p.y]);
      const side = p.x - S.c; // la punta que cae a un lado se acorta al girar hacia el otro
      const k1 = Math.abs(side) > 12 ? clamp(1 + Math.sign(side) * sin * 0.36, 0.8, 1.12) : 1;
      out[k] = { transform: `translate(${pt([x, y])}) rotate(${n1(sway * p.by)}) scale(${r3(k1)} 1) translate(${pt([-p.x, -p.y])})` };
    } else if (p.kind === 'swing') {
      // Nace en el costado: al girar hacia él se va para atrás, y hacia el otro lado pasa al frente
      const dir = Math.sign(p.from[0] - S.c);
      const arm = Math.abs(p.from[0] - S.c);
      const x = S.c + dir * arm * Math.cos(yaw / DEG) ;
      const k1 = Math.cos(yaw / DEG) * (1 - 0.35 * dir * sin);
      out[k] = { transform: `translate(${n1(x)} ${n1(p.from[1] - dir * sin * S.nod * 0.8)}) scale(${r3(k1)} 1) translate(${-p.from[0]} ${-p.from[1]})` };
    } else if (p.kind === 'board') {
      const y0 = p.y + ty * S.nod * 0.5;
      const at = (g, r = 1) => [S.c + p.r * r * Math.sin((g + yaw) / DEG), y0 - p.deep * r * Math.cos((g + yaw) / DEG)];
      const top = `M${[0, 90, 180, 270].map((g) => pt(at(g))).join('L')}Z`;
      // El cordón sale del botón, pasa por la orilla y la borla cuelga
      // Al girar un poco se queda a su lado, para no caer sobre el ojo; en la vuelta entera sí acompaña a la tabla
      const g0 = Math.atan2(p.cord[0] / p.r, -p.cord[1] / p.deep) * DEG - 38 * sin;
      const edge = at(g0, 1.08 / (Math.abs(Math.sin(g0 / DEG)) + Math.abs(Math.cos(g0 / DEG))));
      const sag = sway * 0.6;
      const hang = [edge[0] - Math.sin(sag / DEG) * p.drop, edge[1] + Math.cos(sag / DEG) * p.drop];
      out[`${k}a`] = { d: top };
      out[`${k}b`] = { d: top };
      out[`${k}c`] = { d: `M${pt([S.c, y0])}L${pt(edge)}L${pt(hang)}` };
      out[`${k}d`] = { transform: `translate(${pt(hang)}) rotate(${n1(sag)})` };
      out[`${k}e`] = { cx: S.c, cy: n1(y0) };
    } else if (p.kind === 'arch') out[k] = { d: write(p.cmds, ([x, y]) => [x - sin * S.ears * (id === 'p' ? 1 : 1) * low(y), y - ty * S.nod * 0.7 * low(y)]) };
    else if (p.kind === 'pad') {
      const dir = Math.sign(p.x - S.c);
      const k1 = 1 - (id === 'p' ? 0.32 : 0.2) * Math.max(0, dir * sin);
      out[k] = { transform: `translate(${n1(p.x - sin * S.ears - p.x * k1)} ${n1(-ty * S.nod * 0.7)}) scale(${r3(k1)} 1)` };
    } else if (p.kind === 'mask') out[k] = { d: front ? maskShape(yaw, ty, eyes) : '' };
    else if (p.kind === 'holes') out[k] = { d: front ? eyes.filter((e) => e.rx > 1).map((e) => oval(e)).join('') : '' };
    else if (p.kind === 'strap') out[k] = { d: strapShape(yaw, ty) };
  });
}

// ---------- Antifaz ----------
// Va entre la cara y los ojos: una tela entera, con un aro parejo alrededor de cada ojo. Así nunca queda un hilito
// que aparezca y desaparezca cuando el ojo llega a la orilla
const MASK = read('M-50 -12C-34 -32 -14 -30 0 -22C14 -30 34 -32 50 -12C46 10 26 16 8 8Q0 4 -8 8C-26 16 -46 10 -50 -12Z');
const RIM = 3.4;
const oval = ({ x, y, rx, ry }, more = 0) => `M${pt([x - rx - more, y])}A${n1(rx + more)} ${n1(ry + more)} 0 1 1 ${pt([x + rx + more, y])}A${n1(rx + more)} ${n1(ry + more)} 0 1 1 ${pt([x - rx - more, y])}Z`;
const maskShape = (yaw, ty, eyes) => write(MASK, ([x, y]) => [slide(x, 54, yaw), y + ty * 3.6]) + eyes.filter((e) => e.rx > 1).map((e) => oval(e, RIM)).join('');
// La cinta da la vuelta a la cabeza y asoma por los dos lados, más por el que se aleja de la cara
function strapShape(yaw, ty) {
  const back = Math.cos(yaw / DEG) < 0;
  const y = (x) => -11 + ty * 3.6 * (1 - (x / 54) ** 2) * (back ? -1 : 1);
  const bow = back ? 5 : 1.5;
  return (back ? [[-51, 51]] : [[-51, slide(-44, 54, yaw)], [slide(44, 54, yaw), 51]]).map(([a, b]) => {
    if (b - a < 0.2) return '';
    const m = (a + b) / 2;
    return `M${pt([a, y(a) - 4])}Q${pt([m, y(m) - 4 + bow])} ${pt([b, y(b) - 4])}L${pt([b, y(b) + 4])}Q${pt([m, y(m) + 4 + bow])} ${pt([a, y(a) + 4])}Z`;
  }).join('');
}

// Plantilla: una etiqueta por pieza, con su nombre para moverla después
export function hatMarkup(key, id, hat, N) {
  return hatParts(id, hat).map((p, i) => {
    const k = `${key}${i}`;
    if (p.cmds || ['mask', 'holes', 'strap'].includes(p.kind)) return N('path', k, p.attrs);
    if (p.kind === 'board') return N('path', `${k}a`, `fill="${p.a}"`) + N('path', `${k}b`, `fill="${C.white}" opacity=".12"`) + N('path', `${k}c`, pen(p.b, p.w)) + N('path', `${k}d`, `d="${p.tassel}" fill="${p.b}"`) + N('ellipse', `${k}e`, `rx="${p.knob[0]}" ry="${p.knob[1]}" fill="${p.b}"`);
    return N('g', k, '', p.art);
  }).join('');
}
