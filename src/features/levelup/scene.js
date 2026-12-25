// «Subiste de nivel»: una sola toma de 9 s dibujada en vivo. paint(t, view, level) devuelve el dibujo exacto de ese instante.
// Lienzo base de 1080 × 1920; `view` dice qué trozo se ve en cada pantalla (view.js). Al terminar, Punch sigue volando.
// Todo lo que se mueve va con resortes (ver `track`): nada arranca ni frena de golpe.
import { Player } from '../../mascot/engine';
import { solve, PUNCH_POSE } from '../../mascot/rig';
import { paint as paintMascot, markup } from '../../mascot/draw';
import { flyingPunch } from './flight';

export const DUR = 9;
let LEVEL = { from: 1, to: 2 };
let V = { x: 0, y: 0, w: 1080, h: 1920, off: 0, lite: false }; // off: cuánto sobra a cada lado en pantallas anchas
// Momentos de la toma, en segundos. El sonido (public/sounds/level.mp3) usa estos mismos tiempos.
export const T = { rayo: 0.16, brillo: 0.6, corte: 0.95, abre: 1.12, brazos: 1.27, chispa: 1.5, gigante: 2.44, junta: 3.72, cae: 4.12, golpe: 4.4, adelgaza: 4.98, punto: 5.26, cinco: 5.66, vuelve: 5.95, heroe: 6.18 };
const HITS = [T.chispa, 1.67, 1.83, 1.98, 2.11, 2.23]; // cada chorro de energía que llega

const { sin, cos, PI, min, max, abs, exp, floor, hypot, atan2 } = Math;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const mix = (a, b, k) => a + (b - a) * k;
const k01 = (t, a, b) => clamp((t - a) / (b - a));
const io = (k) => k * k * (3 - 2 * k);
const io5 = (k) => k * k * k * (k * (6 * k - 15) + 10); // arranca y frena todavía más suave
const rnd = (n) => { const x = sin(n * 127.1 + 11.7) * 43758.5453; return x - floor(x); };
const n1 = (v) => Math.round(v * 10) / 10;
const n3 = (v) => Math.round(v * 1000) / 1000;
const P = (x, y) => `${n1(x)} ${n1(y)}`;
const g = (inner, { x = 0, y = 0, s = 1, sx = s, sy = s, r = 0, o = 1, more = '' } = {}) => (o <= 0.004 || !inner ? '' : `<g transform="translate(${P(x, y)})${r ? ` rotate(${n1(r)})` : ''}${sx === 1 && sy === 1 ? '' : ` scale(${n3(sx)} ${n3(sy)})`}"${o < 1 ? ` opacity="${n3(o)}"` : ''} ${more}>${inner}</g>`);
const path = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;

// ---------- Resortes ----------
// Cada canal persigue su meta con inercia. Claves: [segundo, metas, rapidez, freno]. Freno 1 llega sin pasarse; menos, rebota.
const HZ = 480; const LEN = DUR * HZ + 8;
function track(base, keys) {
  const data = {}; const speed = {}; const flat = {};
  for (const c of Object.keys(base)) {
    const mine = keys.filter((k) => k[1][c] != null); if (!mine.length) { flat[c] = base[c]; continue; } const X = new Float32Array(LEN); const V = new Float32Array(LEN);
    let x = base[c], v = 0, goal = x, w = 1, z = 1, j = 0;
    for (let i = 0; i < LEN; i += 1) {
      while (j < mine.length && mine[j][0] <= i / HZ) { goal = mine[j][1][c]; w = 2 * PI * (mine[j][2] ?? 3); z = mine[j][3] ?? 0.85; j += 1; }
      X[i] = x; V[i] = v;
      for (let s = 0; s < 4; s += 1) { v += (w * w * (goal - x) - 2 * z * w * v) / (HZ * 4); x += v / (HZ * 4); }
    }
    data[c] = X; speed[c] = V;
  }
  const at = (A, t) => { const u = clamp(t * HZ, 0, LEN - 2); const i = floor(u); return A[i] + (A[i + 1] - A[i]) * (u - i); };
  const f = (t) => { const q = { ...flat }; for (const c in data) q[c] = at(data[c], t); return q; };
  f.v = (c, t) => at(speed[c], t);
  return f;
}

// ---------- Formas ----------
// Contorno por tramos: [x, y, b] es un bulto (b: qué tan redondo; negativo, hacia adentro) y [cx, cy, x, y] una curva suave
function blob([x0, y0], segs) {
  let d = `M${P(x0, y0)}`, x = x0, y = y0;
  for (const s of segs) {
    if (s.length === 3) { const r = (hypot(s[0] - x, s[1] - y) / 2) * abs(s[2]); d += `A${n1(r)} ${n1(r)} 0 0 ${s[2] > 0 ? 1 : 0} ${P(s[0], s[1])}`; [x, y] = s; } else { d += `Q${P(s[0], s[1])} ${P(s[2], s[3])}`; [x, y] = [s[2], s[3]]; }
  }
  return `${d}Z`;
}
// Nube con borde de luz: la silueta en claro y, adentro, la misma silueta corrida, más oscura
function nube(id, d, rim, body, [dx, dy] = [10, 46], more = '') {
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>${path(d, rim, `stroke="${rim}" stroke-width="12" stroke-linejoin="round" ${more}`)}<g clip-path="url(#${id})">${path(d, body, `transform="translate(${dx} ${dy})" stroke="${body}" stroke-width="10" stroke-linejoin="round"`)}</g>`;
}
const LOBE = { // nubes sueltas, centradas en su base
  a: blob([-330, 40], [[-250, -80, 1.05], [-60, -130, 1.02], [130, -100, 1.03], [300, 30, 1.12], [160, 20, 20, 70], [-120, 96, 1.2], [-330, 40, 1.15]]),
  b: blob([-280, 60], [[-190, -40, 1.05], [20, -110, 1.01], [210, -50, 1.05], [290, 70, 1.08], [120, 30, -60, 64], [-190, 74, 1.3], [-280, 60, 1.3]]),
  c: blob([-150, 30], [[-90, -40, 1.05], [40, -60, 1.02], [150, 30, 1.06], [40, 14, -60, 40], [-150, 30, 1.2]])
};
const BAJA = { // las de abajo: salen por el borde de la pantalla
  l: blob([-200, 330], [[-120, 140, 1.05], [90, 50, 1.02], [330, 36, 1.02], [500, 140, 1.12], [390, 180, 350, 300], [250, 440, 1.08], [20, 470, 1.05], [-200, 330, 1.1]]),
  r: blob([1290, 330], [[1250, 430, 1.1], [1010, 460, 1.05], [860, 350, 1.06], [810, 230, 740, 175], [790, 96, 1.1], [930, 80, 1.03], [1180, 90, 1.02], [1290, 330, 1.05]])
};
const star4 = (r, k = 0.34) => `M0 ${n1(-r)}Q${P(r * k * 0.45, -r * k * 0.45)} ${n1(r)} 0Q${P(r * k * 0.45, r * k * 0.45)} 0 ${n1(r)}Q${P(-r * k * 0.45, r * k * 0.45)} ${n1(-r)} 0Q${P(-r * k * 0.45, -r * k * 0.45)} 0 ${n1(-r)}Z`;
// Gota de energía: dos círculos de distinto tamaño unidos por sus tangentes
function gota([x1, y1], r1, [x2, y2], r2) {
  const d = hypot(x2 - x1, y2 - y1); if (d <= abs(r1 - r2) + 0.5) { const [x, y, r] = r1 > r2 ? [x1, y1, r1] : [x2, y2, r2]; return `M${P(x - r, y)}A${n1(r)} ${n1(r)} 0 1 1 ${P(x + r, y)}A${n1(r)} ${n1(r)} 0 1 1 ${P(x - r, y)}Z`; }
  const a = atan2(y2 - y1, x2 - x1); const b = Math.acos((r1 - r2) / d); const p = (x, y, r, an) => P(x + cos(an) * r, y + sin(an) * r); const big = b < PI / 2 ? 1 : 0;
  return `M${p(x1, y1, r1, a + b)}A${n1(r1)} ${n1(r1)} 0 ${big} 1 ${p(x1, y1, r1, a - b)}L${p(x2, y2, r2, a - b)}A${n1(r2)} ${n1(r2)} 0 ${1 - big} 1 ${p(x2, y2, r2, a + b)}Z`;
}
// Curva cerrada y suave por varios puntos
const lazo = (pts) => { const n = pts.length; const m = (i) => { const a = pts[i % n], b = pts[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; let d = `M${P(...m(n - 1))}`; for (let i = 0; i < n; i += 1) d += `Q${P(...pts[i])} ${P(...m(i))}`; return `${d}Z`; };

// ---------- Moneda ----------
const Y = { neon: '#FFF100', luz: '#FFFBB8', cara: '#FFB700', clara: '#FFD75A', canto: '#D97400', hondo: '#E08A00' };
const BANANA = 'M-46 -30C-50 -44 -34 -54 -26 -42C-14 -6 14 14 50 10C62 9 66 24 54 30C10 54 -38 26 -46 -30Z';
// sq: qué tan de frente se ve (1, del todo); rot: hacia dónde se inclina; canto: grosor
function coin(id, r, { sq = 1, rot = 0, spin = 0, canto = 0.15, aura = 0, wob = 0, hot = 0 } = {}) {
  const e = r * (canto + 0.16 * (1 - sq)); const [a, b] = [r, r * sq]; const tall = b + e / 2;
  const hull = (R, k = 0) => `M${P(-a - R, -e / 2)}A${n1(a + R)} ${n1(b + R)} 0 0 1 ${P(a + R, -e / 2)}V${n1(e / 2 + k)}A${n1(a + R)} ${n1(b + R)} 0 0 1 ${P(-a - R, e / 2 + k)}Z`;
  const face = `<ellipse cy="${n1(-e / 2)}" rx="${n1(a)}" ry="${n1(b)}"`;
  return g(`${aura ? path(hull(aura * (1 + 0.12 * wob)), Y.neon, `stroke="${Y.neon}" stroke-width="${n1(r * 0.03)}"`) : ''}${path(hull(0), Y.canto)}${face} fill="${Y.cara}"/>
    <clipPath id="${id}"><ellipse cy="${n1(-e / 2 + b * 0.02)}" rx="${n1(a * 0.84)}" ry="${n1(b * 0.82)}"/></clipPath><ellipse cy="${n1(-e / 2 + b * 0.02)}" rx="${n1(a * 0.84)}" ry="${n1(b * 0.82)}" fill="${Y.hondo}" opacity=".35"/>
    <g clip-path="url(#${id})"><g transform="translate(0 ${n1(-e / 2)}) scale(${n3(r / 100)} ${n3((r / 100) * sq)}) rotate(${n1(spin)})"><rect x="-100" y="-100" width="200" height="200" fill="${Y.cara}"/><g fill="${Y.clara}"><path d="M-130 -10L10 -150L-150 -150ZM-104 60L60 -104L124 -40L-40 124Z"/><path d="M4 140L140 4L160 160Z"/></g></g></g>
    <g transform="translate(0 ${n1(-e / 2)}) scale(${n3(r / 100)} ${n3((r / 100) * sq)}) rotate(${n1(spin)})">${path(BANANA, Y.canto, 'transform="translate(-6 12) scale(1.08)" opacity=".38"')}${path(BANANA, '#fff', 'transform="translate(-6 5) scale(1.08)" stroke="#fff" stroke-width="5" stroke-linejoin="round"')}</g>
    ${hot ? `<linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="${Y.neon}" stop-opacity="0"/><stop offset="1" stop-color="${Y.neon}"/></linearGradient><ellipse rx="${n1(a)}" ry="${n1(tall)}" fill="url(#${id}h)" opacity="${n3(hot)}"/>` : ''}`, { r: rot });
}
const monedita = (id, s, t, i) => g(coin(id, 40, { sq: 0.3 + 0.62 * abs(sin(t * 7.5 + i * 1.7)), rot: 40 * sin(t * 4 + i * 2.1), spin: t * 260 + i * 80, canto: 0.32 }), { s });

// ---------- Punch ----------
const both = (x, y, o) => ({ lx: x, ly: y, rx: x, ry: y, ...(o == null ? {} : { lo: o, ro: o }) });
const CUELGA = { flx: 24, frx: 20, fly: -8, fry: 2, flr: 66, frr: 74 }; // pies colgando en el aire
const FREE = { ...PUNCH_POSE, zl: 2, zr: 2, es: 0 };
const curl = { eo: 0, ea: -1, y: -70, st: 0.9, ...both(-18, 48, 0.3), ty: 0.6, hy: 8, ms: 0.6, flx: 22, frx: 20, fly: -20, fry: -12, flr: 64, frr: 72 };
const CARGA = track({ ...FREE, ...curl }, [
  [T.corte + 0.04, { st: 1, y: -84, ...both(96, 70, 1) }, 3, 0.7],
  [T.abre - 0.13, { st: 0.92, y: -70, ...both(104, 40, 1) }, 4, 0.9], // toma impulso
  [T.abre, { st: 1.08, y: -100, hy: 0, ty: 0, br: 0.2, ...both(110, -30, 1), mo: 0.2, ms: 1, ...CUELGA }, 3.2, 0.6],
  [T.abre + 0.02, { eo: 1, ea: 1 }, 6, 0.9],
  [T.abre + 0.12, { br: -0.8, ba: -0.4 }, 4, 0.8],
    [T.brazos, { st: 1.05, y: -104, br: -1.3, ba: -0.7, eo: 0.86, ...both(38, -146, 1), ty: 0.2, hy: 3, ms: 1.05, mo: 0.35 }, 3.4, 0.62],
  [T.chispa, { br: -1.6, ba: -1, eo: 0.62, st: 1, y: -96, ...both(42, -142, 1), mo: 0.45, mw: 1.15, ms: 0.75 }, 2.6, 0.7],
  [T.gigante, { st: 0.92, y: -84, ...both(52, -112, 1) }, 2, 0.8],
  [T.junta, { st: 1.1, y: -110, ...both(22, -136, 1) }, 2.6, 0.8],
  [T.cae, { st: 0.88, y: -72, ...both(100, 50, 1), mo: 1 }, 5, 0.8]
]);
// Voltereta: chiquito y hecho bolita. Después entra el dibujo del vuelo (vuelo.js), que se estira desde ahí
const VUELTA = track({ ...FREE, ...curl }, [
  [T.punto + 0.16, { st: 1, ...both(70, 10, 0.8), eo: 1, ea: 1, ha: 0, hy: 0, ty: 0, mo: 0.5, ...CUELGA }, 3, 0.7],
  [T.vuelve - 0.12, { jr: 12, st: 0.84, ...both(-10, 40, 0.1), ha: -8, ty: 0.4, hy: 8, eo: 0, br: -0.6 }, 4, 0.9]
]);
const HEROE = track({ ojos: 0, brazoR: 66, largoR: 0.42, brazoL: -46, largoL: 0.45, copete: -14, boca: 0.45, ceja: -10, brillo: 0, miraX: -6, miraY: 8, pieL: 30, pieR: 26 }, [
  [T.vuelve + 0.1, { brazoR: 0, largoR: 1, pieL: 0, pieR: 0 }, 2.8, 0.56], [T.vuelve + 0.14, { brazoL: 0, largoL: 1, boca: 1.08, copete: 0 }, 2.7, 0.55],
  [T.vuelve + 0.13, { ojos: 1, ceja: 8 }, 4.4, 0.8], [T.vuelve + 0.24, { miraX: 0, miraY: 0, ceja: 0 }, 2.4, 0.7], [T.vuelve + 0.32, { brillo: 1 }, 3, 0.5]
]);
const DOLL = new Player('rest'); const REST = { ...DOLL.pose };
function figure(q, uid, t, tuft = 0, ears = 0) {
  const s = DOLL.sim;
  s.pTuft.v = tuft; s.pEarL.v = ears; s.pEarR.v = ears;
  const pose = { ...REST, 's.shade': 0, 's.prop': 0 };
  for (const k of Object.keys(PUNCH_POSE)) pose[`p.${k}`] = q[k] ?? 0;
  pose['p.jx'] = 0; pose['p.jy'] = q.jy || 0;
  return markup(paintMascot(solve(pose, s, t), 'punch', {}, ''), uid).replace(/<ellipse data-k="s\.shade[PT]"[^>]*><\/ellipse>/g, '');
}
// Luz sobre el personaje: la misma figura, más clara y tibia, vista a través de una máscara
const lit = (fig, uid, mask, o) => (o <= 0.01 ? '' : `<g mask="url(#${mask})" opacity="${n3(o)}" style="filter:brightness(1.26) saturate(1.2)">${fig.replaceAll(uid, `${uid}z`)}</g>`);
const blink = (t, ...at) => at.reduce((v, a) => min(v, io(clamp(abs(t - a - 0.08) / 0.08))), 1);

// ---------- Letreros ----------
const txt = (s, x, y, size, { fill = '#fff', a = 'middle', o = 1, ls = 0 } = {}) => `<text x="${n1(x)}" y="${n1(y)}" font-size="${n1(size)}" text-anchor="${a}" letter-spacing="${ls}" fill="${fill}"${o < 1 ? ` opacity="${n3(o)}"` : ''}>${s}</text>`;
// Ficha de experiencia, con el mismo rayo de la app
const FICHA = `<rect x="-112" y="-88" width="224" height="176" rx="48" fill="#fff"/><rect x="-100" y="-76" width="200" height="152" rx="37" fill="#FF9600"/><path d="M-100 34H100V39A37 37 0 0 1 63 76H-63A37 37 0 0 1 -100 39Z" fill="#E98500"/><g transform="translate(0 -3) scale(5.4) translate(-12 -12)"><path d="M13.2 1.8 4.5 13h6.1l-1 9.2L19.5 10h-6.1Z" fill="#fff" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></g>`;
const NUM = { y: 1316, size: 248 };
// La ficha y el número van centrados, tenga una o dos cifras
function spots() { const wide = 145 * String(LEVEL.to).length; const start = 540 - (224 + 70 + wide) / 2; return { chip: start + 112, digit: start + 294 + wide / 2, wide }; }
const BAR = { x: 157, y: 1548, w: 766, h: 64 };
function bar(t, f, { o = 1, side = 1, glow = 0 } = {}) {
  const { x, y, w, h } = BAR; const W = max(56, (w - 10) * f); const cx = x + 5 + W - 33; const cy = y + h / 2; const tw = 1 + 0.12 * sin(t * 8);
  return `<g opacity="${n3(o)}">${glow ? `<rect x="${x - 44}" y="${y - 34}" width="${w + 88}" height="${h + 68}" rx="66" fill="#fff"/>` : ''}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="32" fill="#fff"/><rect x="${x + 5}" y="${y + 5}" width="${n1(W)}" height="${h - 10}" rx="27" fill="url(#barra)"/><rect x="${x + 60}" y="${cy - 5}" width="${n1(max(0, W - 110))}" height="10" rx="5" fill="url(#hilo)"/>
    ${glow ? '' : `<circle cx="${n1(cx)}" cy="${cy}" r="${n1(62 * tw)}" fill="url(#brillito)"/>`}${g(path(star4(25, 0.5), '#fff'), { x: cx, y: cy, s: tw })}${side ? `<g opacity="${n3(side)}">${txt(LEVEL.from, x - 62, y + 48, 46)}${txt(LEVEL.to, x + w + 62, y + 48, 46)}</g>` : ''}</g>`;
}

// ---------- Fondo ----------
const lerpHex = (a, b, k) => `#${[1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('')}`;
function sky(t) {
  const n = io(k01(t, T.adelgaza, T.punto + 0.3)); // al final ya está entre las estrellas
  const [a, b, c, d] = [lerpHex('#0B2560', '#0A1F55', n), lerpHex('#1246AE', '#103E9F', n), lerpHex('#1A6BE8', '#1968E4', n), lerpHex('#2C86F5', '#45A0F5', n)];
  return `<linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".42" stop-color="${b}"/><stop offset=".8" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`;
}
const stops = (...s) => s.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('');
const DEFS = `<radialGradient id="halo">${stops([0, '#D8F6FF', 0.95], [0.45, '#7FD0FF', 0.7], [1, '#3F9BFF', 0])}</radialGradient><radialGradient id="brillito">${stops([0, '#fff', 0.95], [0.4, '#FFF9B0', 0.55], [1, '#fff', 0])}</radialGradient><radialGradient id="calido">${stops([0, Y.neon, 0.9], [0.4, '#FFE85A', 0.5], [1, '#FFE85A', 0])}</radialGradient>
<linearGradient id="barra" x1="0" y1="0" x2="1" y2="0">${stops([0, '#4FBE00'], [0.55, '#8FDB12'], [1, '#F2F53A'])}</linearGradient><linearGradient id="hilo" x1="0" y1="0" x2="1" y2="0">${stops([0, '#fff', 0], [1, '#fff', 0.95])}</linearGradient>
<linearGradient id="viento" x1="0" y1="0" x2="1" y2="0">${stops([0, '#BFE0FF', 0], [0.7, '#D6ECFF', 0.5], [1, '#D6ECFF', 0])}</linearGradient><linearGradient id="tapa" x1="0" y1="0" x2="0" y2="1">${stops([0, '#071A47', 0.72], [0.5, '#0B2560', 0.34], [1, '#0B2560', 0])}</linearGradient>
<linearGradient id="calor" x1="0" y1="0" x2="0" y2="1">${stops([0.46, '#D3F8FF', 1], [0.6, '#8FE0FF', 0.8], [0.76, '#4AA6FF', 0.4], [1, '#3E9BFF', 0])}</linearGradient><linearGradient id="estela" x1="0" y1="0" x2="0" y2="1">${stops([0, '#6DB6FF', 0], [0.45, '#6DB6FF', 0.7], [0.75, '#CFE7FF', 1], [1, '#fff'])}</linearGradient>
<linearGradient id="pie" x1="0" y1="0" x2="0" y2="1">${stops([0, '#fff', 0], [1, '#FFFBC4', 1])}</linearGradient><linearGradient id="iris" x1="0" y1="0" x2="0" y2="1">${stops([0.2, '#1E1410'], [1, '#A8702A'])}</linearGradient>
<radialGradient id="luzA" gradientUnits="userSpaceOnUse" cx="0" cy="-370" r="260">${stops([0.2, '#fff'], [0.62, '#aaa'], [0.8, '#222'], [1, '#000'])}</radialGradient><mask id="mA" maskUnits="userSpaceOnUse" x="-400" y="-600" width="800" height="800"><rect x="-400" y="-600" width="800" height="800" fill="url(#luzA)"/></mask>
<linearGradient id="luzB" gradientUnits="userSpaceOnUse" x1="40" y1="-190" x2="190" y2="20">${stops([0.45, '#000'], [1, '#fff'])}</linearGradient><mask id="mB" maskUnits="userSpaceOnUse" x="-400" y="-600" width="900" height="800"><rect x="-400" y="-600" width="900" height="800" fill="url(#luzB)"/></mask>
<filter id="aura" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/><feComponentTransfer in="b" result="m"><feFuncA type="linear" slope="26" intercept="-0.7"/></feComponentTransfer><feFlood flood-color="${Y.neon}"/><feComposite in2="m" operator="in" result="c"/><feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="soloFilo" x="-10%" y="-10%" width="120%" height="120%"><feOffset in="SourceAlpha" dy="9" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="r"/><feFlood flood-color="#FFC979"/><feComposite in2="r" operator="in"/></filter>
<filter id="blur1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26"/></filter><filter id="blur2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>`;

// ---------- Escena 1: un pico de luz atraviesa el túnel de nubes ----------
const N1 = {
  lejos: blob([-90, 1330], [[-60, 1040, 1.05], [190, 950, 1.02], [420, 905, 1.03], [585, 948, 1.12], [470, 1000, 410, 1110], [345, 1250, 1.08], [200, 1345, 1.08], [-90, 1330, 1.2]]),
  arribaI: blob([-120, 560], [[30, 420, 1.05], [285, 385, 1.01], [470, 470, 1.05], [622, 604, 1.12], [470, 560, 330, 632], [205, 706, 1.1], [60, 820, 1.08], [-120, 800, 1.2]]),
  arribaD: blob([498, 862], [[712, 806, 1.03], [980, 758, 1.01], [1200, 900, 1.05], [1200, 1230, 1200, 1230], [1000, 1220, 880, 1080], [760, 880, 498, 862]]),
  arco: blob([556, 948], [[792, 1012, 1.03], [955, 1108, 1.04], [1200, 1230, 1.05], [1200, 1560, 1200, 1560], [930, 1530, 1.05], [775, 1420, 1.08], [748, 1215, 1.06], [690, 1040, 556, 948]]),
  cuenco: blob([-120, 1010], [[120, 1050, 1.02], [215, 1215, 1.05], [262, 1420, 1.03], [286, 1560, 1.06], [530, 1530, 1.02], [775, 1488, 1.01], [985, 1590, 1.05], [900, 1810, 1.04], [690, 1770, 1.1], [600, 2700, 600, 2700], [-120, 2700, -120, 2700]]),
  frente: blob([70, 2060], [[120, 1800, 1.03], [300, 1620, 1.03], [560, 1740, 1.02], [700, 1772, 1.06], [860, 1858, 1.05], [1030, 2060, 1.03], [1030, 2700, 1030, 2700], [70, 2700, 70, 2700]])
};
// Anillo de nube alrededor del pico
const RING = `${blob([-330, 60], [[-268, -80, 1.04], [-210, -196, 1.03], [-62, -258, 1.02], [92, -232, 1.04], [236, -176, 1.04], [300, -48, 1.04], [338, 76, 1.05], [236, 224, 1.04], [60, 262, 1.02], [-130, 250, 1.02], [-290, 190, 1.05], [-330, 60, 1.08]])}M-226 40C-226 150 -120 214 6 210C140 206 236 130 230 28C224 -66 128 -132 0 -132C-130 -132 -226 -64 -226 40Z`;
const G1 = track({ up: 0, ring: 0, front: 0, tw: 0, turn: -90, push: 0 }, [[0, { push: 1 }, 0.42, 1], [T.rayo - 0.06, { up: 1 }, 2, 0.8], [T.rayo + 0.1, { front: 1 }, 2.3, 0.72], [T.rayo + 0.17, { ring: 1 }, 2, 0.62], [T.brillo - 0.03, { tw: 1, turn: 0 }, 2.6, 0.55]]);
const PAN = track({ p: 0 }, [[0.72, { p: 1 }, 2.15, 1]]); // la cámara sube siguiendo a la estrella
const tipY = (t) => mix(2050, 1085, G1(t).up);
function gate(t) {
  const { up, ring, front, push } = G1(t); const pan = PAN(t).p; if (pan > 0.995) return ''; const Z = 1 + 0.13 * push + 0.16 * pan;
  // Cada capa crece y baja a su ritmo: las cercanas, más
  const layer = (inner, d) => g(inner, { x: 540 * (1 - (1 + (Z - 1) * d)), y: 1250 * (1 - (1 + (Z - 1) * d)) + pan * 2300 * (0.72 + 0.3 * d), s: 1 + (Z - 1) * d });
  const tip = tipY(t); const cone = (l, r, fill, top = 0) => path(`M540 ${n1(tip + top)}Q${P(mix(540, l, 0.42), mix(tip, 2100, 0.55))} ${P(l, 2100)}H${r}Q${P(mix(540, r, 0.42), mix(tip, 2100, 0.55))} 540 ${n1(tip + top)}Z`, fill);
  const veins = [-46, -8, 40].map((x, i) => `<path d="M${n1(540 + x * 0.55)} ${n1(tip + 330 + i * 40)}L${n1(540 + x * 1.25)} ${n1(tip + 760)}" stroke="#D9F0FA" stroke-width="7" stroke-linecap="round" stroke-dasharray="150 60 90 400" stroke-dashoffset="${n1(-((t * 700 + i * 130) % 700))}"/>`).join('');
  const peak = up > 0.004 ? `${cone(270, 540, '#9FD3FF')}${cone(540, 830, '#B4E6F2')}${cone(392, 668, '#fff', 6)}<g opacity="${n3(k01(up, 0.6, 1))}">${veins}</g>` : '';
  const glow = up > 0.004 ? `<ellipse cx="540" cy="1900" rx="${n1(420 * up)}" ry="${n1(330 * up)}" fill="#CFEBFF" opacity=".35" ${V.lite ? '' : 'filter="url(#blur1)"'}/>` : '';
  const halo = ring > 0.02 ? g(`<g fill-rule="evenodd"><path d="${RING}" fill="#96CDFF" stroke="#DCE9FF" stroke-width="24" stroke-linejoin="round"/></g>`, { x: 540, y: mix(1700, 1452, ring), s: 0.2 + 0.86 * ring, r: 2 * sin(t * 1.6) }) : '';
  const half = (top) => `<clipPath id="mit${top}"><rect x="-200" y="${top ? 0 : 1392}" width="1500" height="${top ? 1395 : 900}"/></clipPath><g clip-path="url(#mit${top})">${halo.replaceAll('id="', `id="${top}`)}</g>`;
  const fore = front > 0.01 ? g(path(N1.frente, '#C4E2FF', 'stroke="#fff" stroke-width="30" stroke-linejoin="round"') + path(blob([330, 2060], [[470, 1986, 1.2], [560, 1970, 700, 2060]]), '#fff'), { y: 460 * (1 - front) }) : '';
  const { off } = V; const wd = 1 + off / 900; // a lo ancho, cada nube crece un poco y se pega a su orilla
  const left = (d) => ({ x: -off - 120 + 120 * wd - 60 * (wd - 1), y: d * (1 - wd * 0.5 - 0.5), sx: wd, sy: 0.5 + wd * 0.5 }); const right = (d) => ({ x: off + 1200 - 1200 * wd, y: d * (1 - wd * 0.5 - 0.5), sx: wd, sy: 0.5 + wd * 0.5 });
  return layer(g(nube('na', N1.arribaI, '#A3C7F0', '#72AEEC', [-14, 52]), left(600)), 0.9) + layer(g(nube('nb', N1.arribaD, '#A9CDF5', '#7ABAFB', [16, 48]), right(1000)), 0.7) + layer(g(nube('nc', N1.lejos, '#6A9BDB', '#4A8BDC', [-10, 54]), left(1150)), 0.5) + layer(g(nube('nd', N1.arco, '#B7D8F7', '#84BFF8', [-16, 56]), right(1300)), 1) + layer(g(nube('ne', N1.cuenco, '#A9CBF2', '#7AB8FA', [-24, 46]), left(2050)), 1.25)
    + layer(glow + half(0) + peak + half(1), 1.45) + layer(fore, 1.9);
}
// La estrellita guía: nace en la punta, sube con la cámara y de ella sale Punch
function guide(t) {
  const { tw, turn, push } = G1(t); if (tw < 0.01) return ''; const pan = PAN(t).p; const Z = 1 + 0.13 * push * 1.45; const out = io(k01(t, T.corte - 0.02, T.corte + 0.2));
  const y = mix(1250 * (1 - Z) + (tipY(t) - 112) * Z, 1290, io(k01(pan, 0, 0.9))) - 14 * sin(t * 5) * (1 - pan); const s = tw * (1 + 0.07 * sin(t * 13)) * mix(1, 2.6, pan) * (1 + 2.4 * out);
  return g(`<circle r="150" fill="url(#halo)" opacity=".55"/>${path(star4(74), '#fff')}${path(star4(36, 0.5), Y.neon, `opacity="${n3(1 - clamp(out * 4))}"`)}`, { x: 540, y, s, r: turn + pan * 90, o: 1 - out });
}

// ---------- Escenas 2 y 3: junta energía y la moneda se vuelve gigante ----------
const CAM = track({ z: 1.14, far: 0, ps: 0, py: 1420, r: 0, sq: 0.5, spin: -260, fierce: 0, ui: 0, num: 0, fill: 0 }, [
  [T.corte, { ps: 1, py: 1360 }, 2.9, 0.66], [T.brazos, { z: 1 }, 1.05, 1],
  ...HITS.map((h, i) => [h, { r: [34, 56, 88, 128, 172, 212][i], sq: [0.5, 0.9, 0.62, 0.86, 0.78, 0.9][i] }, 3, 0.5]),
  [T.chispa, { spin: 0, fierce: 1 }, 0.8, 1], [T.gigante - 0.08, { far: 1, r: 700, sq: 0.95 }, 2.5, 1],
  [T.gigante + 0.03, { ui: 1 }, 3.2, 0.64], [T.gigante + 0.11, { num: 1 }, 3.2, 0.62], [T.gigante + 0.06, { fill: 1 }, 2, 0.95]
]);
const DROPS = [ // [llega, ángulo de donde viene, demora]
  [HITS[0], 28, 0.42], [HITS[1], 205, 0.46], [HITS[2], 322, 0.46], [HITS[3], 140, 0.5], [HITS[4], 262, 0.48], [HITS[5], 48, 0.5], [2.33, 170, 0.46], [2.41, 305, 0.46]];
function gotaMoneda(r, c, k, t) {
  const yb = BAR.y + 24; const suck = io(k01(k, 0.72, 1)); const W = mix(r * 0.8, 300, io(min(1, k * 1.25))) * (1 - 0.12 * suck), H = mix(r * 2.3, 640, io(min(1, k * 1.2))) * (1 - 0.94 * suck);
  const w = W + mix(60, 52, k), h = mix(H + 110, 1180, io(min(1, k * 1.3))) * (1 - 0.9 * suck); const pt = mix(0.62, 0.2, io(k01(k, 0, 0.6)));
  const drop = `M${P(540 - w, yb)}C${P(540 - w, yb - h * 0.62)} ${P(540 - w * pt, yb - h)} ${P(540, yb - h)}C${P(540 + w * pt, yb - h)} ${P(540 + w, yb - h * 0.62)} ${P(540 + w, yb)}Q${P(540, yb + mix(260, 30, min(1, k * 2)))} ${P(540 - w, yb)}Z`;
  return `<clipPath id="corte"><rect y="-900" width="1080" height="${n1(900 + yb + 60 * (1 - min(1, k * 2)))}"/></clipPath><ellipse cx="540" cy="${n1(yb - h * 0.45)}" rx="${n1(w + 330)}" ry="${n1(h * 0.55 + 330)}" fill="url(#halo)" opacity="${n3(0.95 - 0.5 * suck)}"/><g clip-path="url(#corte)">${path(drop, Y.neon)}${g(coin('mg', r, { sq: 1, spin: c.spin, canto: 0.12, hot: 0.55 }), { x: 540, y: yb - H * 0.46, sx: W / r, sy: H / (2.12 * r) })}</g>`;
}
function charge(t, mid = '') {
  const N = spots();
  const { off } = V; const c = CAM(t); const far = clamp(c.far); const lite = V.lite || far > 0.92; // de lejos, los brillos de Punch no se notan
  const pan = PAN(t).p; const near = 1 - far;
  const tense = io(k01(t, T.gigante + 0.3, T.cae)); const up = io5(k01(t, T.junta - 0.1, T.cae)); const TC = T.golpe - 0.08; const fk = k01(t, T.cae, TC); const fall = fk ** 2.3;
  const land = k01(t, TC, T.golpe + 0.045); // toca la barra, se estira como gota y se mete en ella
  const jit = (n, a) => a * tense * (sin(t * (47 + n * 9) + n) + 0.6 * sin(t * (71 + n * 7) + 2 * n)) * (t < T.golpe ? 1 : 0);
  const float = 12 * sin(t * 4.6) * near;
  const ps = mix(1.5 * clamp(c.ps, 0, 1.3), 0.19, far ** 0.8); const px = 540 + jit(1, 3); const py = mix(c.py + float, 902 - 40 * up, far) + fall * 700;
  const r = max(0, c.r); const cy = mix(690 - r * 0.42 + float * 0.6, -28 - 74 * up, far) + fall * 1000;
  const q = CARGA(t); q.lean += 1.6 * sin(t * 3.1); q.flr += 7 * sin(t * 5.2); q.frr += 7 * sin(t * 5.2 + 1.1);
  const tuft = clamp(-CARGA.v('y', t) * 0.05 + 4 * sin(t * 6), -22, 22);
  const glint = io(k01(c.fierce, 0.25, 0.7)); const fig = figure(q, 'QaQ', t, tuft, tuft * 0.4).replace(/(<g data-k="p\.pupil[LR]"[^>]*>)([\s\S]*?<rect[^>]*(?:\/>|><\/rect>))/g, (_, a, b) => `${a}${b}${glint > 0.01 ? `<circle cx="1" cy="6" r="${n1(5.5 * glint)}" fill="${Y.neon}"/>` : ''}`);
  const punch = g(`<g style="filter:brightness(${n3(1 - 0.2 * c.fierce)}) saturate(${n3(1 + 0.12 * c.fierce)})">${fig}</g>${lite ? '' : lit(fig, 'QaQ', 'mA', c.fierce)}${!lite && c.fierce > 0.02 ? `<g opacity="${n3(c.fierce)}" filter="url(#soloFilo)">${fig.replaceAll('QaQ', 'QaQy')}</g>` : ''}`, { x: px, y: py + 190 * ps, s: ps, sx: ps * (1 - 0.12 * fall), sy: ps * (1 + 0.5 * fall), o: (1 - io(k01(t, T.cae + 0.05, T.cae + 0.14))) * clamp(c.ps * 4) });
  // Nubes de abajo, que entran bajando porque la cámara sube
  const drift = 70 * io(k01(t, T.corte, 2.5)); const inY = -2300 * (1 - pan) + drift;
  const low = near > 0.01 ? g(nube('la', BAJA.l, '#E3F0FF', '#BFE0FA', [8, 60]), { y: 1650 + inY, x: -40 - off * 0.8 }) + g(nube('lb', BAJA.r, '#EAF6FF', '#BBDDF6', [-8, 56]), { y: 1690 + inY * 1.1, x: 30 + off * 0.8 }) + g(nube('lc', LOBE.b, '#2F63C4', '#2A59B6', [0, 40]), { x: 930 + off * 0.5, y: 900 + inY * 0.62, s: 0.62 }) + g(nube('ld', LOBE.a, '#2F63C4', '#2A59B6', [0, 40]), { x: 110 - off * 0.5, y: 1180 + inY * 0.7, s: 0.6 }) : '';
  // Ondas de aire: cintas de grosor desigual que se abren y se deshacen
  const wave = [T.chispa, HITS[2], HITS[4]].map((h, i) => { const k = k01(t, h, h + 0.85); if (k <= 0 || k >= 1) return ''; const e = 1 - (1 - k) ** 2.6; const R = 50 + 760 * e; const pt = (f, amp, ph) => Array.from({ length: 11 }, (_, j) => { const a = (j / 11) * 2 * PI + i * 1.3 + 0.35 * e; const z = f * (1 + amp * sin(j * 2.4 + ph) + amp * 0.6 * sin(j * 4.1 + ph * 2)); return [cos(a) * R * z, sin(a) * R * z]; });
    return g(`<path fill-rule="evenodd" d="${lazo(pt(1, 0.07, i * 2 + 1))}${lazo(pt(mix(0.8, 0.965, e), 0.075, i * 2 + 1.5))}" fill="#7FB0F2"/>`, { x: 540, y: cy, o: 0.5 * (1 - k) ** 0.7 * near }); }).join('');
  // Chorros de energía: llegan, se pegan a la bolita y ella se los traga
  let glued = '', fly = '';
  DROPS.forEach(([hit, ang, len], i) => {
    const k = k01(t, hit - len, hit); const eat = k01(t, hit, hit + 0.2); if (k <= 0 || eat >= 1) return;
    const a = ((ang + 34 * (1 - io(k)) * (i % 2 ? 1 : -1)) * PI) / 180; const R0 = r * 1.05 + 10; const head = mix(1250, R0, k ** 1.7); const tail = eat > 0 ? mix(R0 + 210, R0 * 0.6, io(eat)) : head + mix(170, 230, k);
    const at = (R, da = 0) => [540 + cos(a + da) * R, cy + sin(a + da) * R];
    if (eat > 0) glued += path(gota(at(R0 * 0.5), 26, at(tail), mix(36, 14, eat)), Y.neon); else { const [mx, my] = at((head + tail) / 2); fly += `<ellipse rx="${n1((tail - head) / 2 + 22)}" ry="${n1(mix(30, 25, k))}" transform="translate(${P(mx, my)}) rotate(${n1((a * 180) / PI)})" fill="${Y.neon}"/>`; }
  });
  for (let i = 0; i < 9; i += 1) { const end = T.chispa + 0.12 + i * 0.09; const k = k01(t, end - 0.62, end); if (k <= 0 || k >= 1) continue; const e = k ** 1.8; const a = rnd(i + 5) * 2 * PI + (1 - k) * (i % 2 ? 0.9 : -0.9); const R = mix(1150, r * 0.7, e); fly += g(monedita(`mm${i}`, mix(1.25, 0.5, e), t, i), { x: 540 + cos(a) * R, y: cy + sin(a) * R * 1.1 }); }
  const pulse = HITS.reduce((v, h) => max(v, t >= h ? exp(-(t - h) * 9) * k01(t, h, h + 0.03) : 0), 0);
  const ball = land > 0 ? (land < 1 ? gotaMoneda(r, c, land, t) : '') : r > 2 ? g(`<circle r="${n1(r * mix(1.95, 1.5, far) + 30)}" fill="url(#halo)" opacity="${n3(0.85 * near + 0.5 * far)}"/>${glued ? g(glued, { x: -540, y: -cy }) : ''}${coin('mg', r, { sq: clamp(c.sq, 0.3, 1), rot: mix(16 * sin(t * 6), 0, max(far, k01(t, 2.17, 2.42))), spin: c.spin, aura: mix(9 + r * 0.05 + 14 * pulse, 62, far) + 26 * tense, wob: sin(t * 9), canto: mix(0.2, 0.13, far), hot: 0.18 * far + 0.75 * fall })}`, { x: 540 + jit(2, 4), y: cy + jit(3, 4), sx: 1 - 0.2 * fall, sy: 1 + 0.16 * fall }) : '';
  let mark = '';
  if (c.ui > 0.01) { const hide = 1 - io(k01(t, T.golpe - 0.1, T.golpe - 0.02)); mark = `<g opacity="${n3(hide)}">${g(FICHA, { x: N.chip, y: NUM.y, s: c.ui })}${g(txt(LEVEL.from, 0, 0, NUM.size), { x: N.digit, y: NUM.y + 88 * c.num, s: max(0.01, c.num) })}</g>${t < T.golpe ? bar(t, 0.88 * c.fill, { o: clamp(c.ui * 1.4) }) : ''}`; }
  // Plano lejano: la estela retorcida del despegue y las nubes que quedaron abajo
  const fo = far * (1 - io(k01(t, T.golpe - 0.06, T.golpe + 0.1))); const s2 = 9 * sin(t * 1.4); const rise = 260 * near;
  const wide = far > 0.01 ? `<rect x="${n1(V.x - 90)}" y="-300" width="${n1(V.w + 180)}" height="1900" fill="url(#calor)" opacity="${n3(far * (0.88 + 0.12 * tense) * (1 - io(land)))}"/><g opacity="${n3(fo)}">${g(nube('wa', LOBE.a, '#4F92EE', '#3F85EA', [6, 44]), { x: 960 + off * 0.5 + 10 * sin(t), y: 1330 + rise, s: 1.05 })}${g(nube('wb', LOBE.b, '#5A9CF0', '#4C90EC', [6, 44]), { x: 60 - off * 0.55 - 10 * sin(t), y: 1470 + rise, s: 1.2 })}
    <path d="M556 960C566 1080 520 1180 ${P(536 + s2, 1290)}C548 1400 470 1480 ${P(446 - s2, 1600)}C420 1730 440 1850 492 1990H596C530 1860 500 1740 ${P(508 - s2, 1620)}C522 1500 588 1400 ${P(572 + s2, 1290)}C556 1190 588 1080 556 960Z" fill="url(#estela)"/>${g(nube('wc', LOBE.a, '#7DB8F6', '#69AAF3', [6, 44]), { x: 170, y: 1700 + rise * 1.2, s: 1 })}
    ${g(nube('wd', BAJA.l, '#D3E8FF', '#A9D2FA', [6, 50]), { x: -120 - off * 0.8, y: 1720 + rise * 1.6, s: 1 })}${g(nube('we', LOBE.b, '#E3F1FF', '#B4D9FB', [6, 50]), { x: 700 + off * 0.75, y: 1890 + rise * 1.8, s: 1.15 })}</g>` : '';
  const z = c.z; return g(`${low}${mid ? g(mid, { x: -540 * (1 - z) / z, y: -1430 * (1 - z) / z, s: 1 / z }) : ''}${wide}${wave}${fly}${mark}${far > 0.4 ? punch + ball : `${ball}${punch}`}`, { x: 540 * (1 - z), y: 1430 * (1 - z), s: z });
}

// ---------- Escena 4: ¡PUM! columna de luz ----------
const B = track({ grow: 0, wide: 0, thin: 0, foot: 0, drop: 0, r1: 0, r2: 0, r3: 0, y1: 0, y2: 0, y3: 0, side: 0, floor: 0 }, [
  [T.golpe + 0.07, { wide: 1 }, 2.6, 0.74], [T.golpe + 0.03, { grow: 1 }, 5.6, 1], [T.golpe + 0.02, { floor: 1, side: 1 }, 2, 0.8],
  [T.golpe + 0.02, { r1: 1, y1: 1 }, 4, 0.78], [T.golpe + 0.04, { r2: 1, y2: 1 }, 3.5, 0.74], [T.golpe + 0.07, { r3: 1, y3: 1 }, 3.1, 0.74],
  [T.adelgaza, { thin: 1 }, 3.4, 1], [T.adelgaza + 0.12, { foot: 1 }, 3.6, 1], [T.punto - 0.08, { drop: 1 }, 3, 1], [T.adelgaza, { floor: 0, side: 0 }, 1.6, 1]
]);
// Anillo visto desde abajo: la mitad de arriba pasa por delante de la columna y la de abajo, por detrás
function halo(id, { y, w, flat, band, puffs, s, o, tone }) {
  if (s < 0.05 || o < 0.01) return ['', '']; const W = w * s, H = W * flat, iw = W * (1 - band * 0.55), ih = H * (1 - band * 1.25), dy = H * band * 0.45;
  const plate = `<path fill-rule="evenodd" d="M${P(-W, 0)}A${n1(W)} ${n1(H)} 0 0 1 ${P(W, 0)}A${n1(W)} ${n1(H)} 0 0 1 ${P(-W, 0)}ZM${P(-iw, dy)}A${n1(iw)} ${n1(ih)} 0 0 0 ${P(iw, dy)}A${n1(iw)} ${n1(ih)} 0 0 0 ${P(-iw, dy)}Z" fill="#FFFDBE"/>`;
  const on = (u) => [u * W, -H * Math.sqrt(max(0, 1 - u * u)) + 5]; let d = `M${P(...on(-1))}`; let p = on(-1);
  puffs.forEach(([u, lift, b]) => { const e = on(u); const n = [e[0], e[1] - lift * s]; const r = (hypot(n[0] - p[0], n[1] - p[1]) / 2) * b; d += `A${n1(r)} ${n1(r)} 0 0 1 ${P(...n)}`; p = n; });
  const cloud = path(`${d}L${P(...on(1))}A${n1(W)} ${n1(H)} 0 0 0 ${P(...on(-1))}Z`, tone, `stroke="${tone}" stroke-width="8" stroke-linejoin="round"`);
  return [g(`<clipPath id="${id}b"><rect x="-900" y="0" width="1800" height="500"/></clipPath><g clip-path="url(#${id}b)">${plate}</g>`, { x: 540, y, o }), g(`${cloud}<clipPath id="${id}f"><rect x="-900" y="-500" width="1800" height="501.5"/></clipPath><g clip-path="url(#${id}f)">${plate}</g>`, { x: 540, y, o })];
}
function blast(t) {
  const b = B(t); const u = t - T.golpe; const thin = clamp(b.thin); const shake = exp(-u * 5.5) * 16 * io(k01(u, 0, 0.05)); const [ox, oy] = [shake * sin(t * 62), shake * cos(t * 51)];
  const by = BAR.y + BAR.h / 2; const half = mix(mix(170, 474, b.wide), 17, thin) + 4 * sin(t * 24) * (1 - thin); const foot = mix(BAR.w / 2 + 46, 58, clamp(b.foot)); const pill = mix(66, 58, clamp(b.foot));
  const drop = clamp(b.drop); const top = mix(mix(by - 40, -420, b.grow), by - 30, drop); const gone = io(k01(t, T.punto + 0.12, T.punto + 0.34)); const neck = max(top, mix(by - 90, by - 760, max(io(k01(thin, 0.05, 0.9)), 1 - clamp(b.wide))));
  const col = (d) => `M${P(540 - half - d, top)}Q${P(540, top - half * 0.7 - d)} ${P(540 + half + d, top)}L${P(540 + half + d, neck)}C${P(540 + half + d, mix(neck, by, 0.72))} ${P(540 + mix(max(half, foot), half, 0.35) + d, by - pill)} ${P(540 + max(half, foot) + d, by)}Q${P(540 + max(half, foot) + d, by + pill + d)} ${P(540 + max(half, foot) - pill, by + pill + d)}H${n1(540 - max(half, foot) + pill)}Q${P(540 - max(half, foot) - d, by + pill + d)} ${P(540 - max(half, foot) - d, by)}C${P(540 - mix(max(half, foot), half, 0.35) - d, by - pill)} ${P(540 - half - d, mix(neck, by, 0.72))} ${P(540 - half - d, neck)}Z`;
  const up = (yy) => mix(by - 60, yy, 1); const rise = -60 * k01(u, 0, 1.4) - 620 * thin * thin; const open = 1 + 0.42 * thin; const fade = 1 - io(k01(thin, 0.72, 1));
  const R = [
    halo('h1', { y: mix(by - 60, 400 + rise, b.y1), w: 640, flat: 0.17, band: 0.52, puffs: [[-0.72, 90, 1.1], [-0.18, 150, 1.03], [0.4, 130, 1.03], [0.78, 80, 1.05], [1, 0, 1.1]], s: (0.72 + 0.28 * b.r1) * open, o: fade * clamp(b.y1 * 6), tone: '#B9D9F7' }),
    halo('h2', { y: mix(by - 60, 900 + rise * 0.8, b.y2), w: 566, flat: 0.15, band: 0.4, puffs: [[-0.72, 40, 1.15], [0.04, 74, 1.06], [0.68, 44, 1.03], [1, 0, 1.3]], s: (0.72 + 0.28 * b.r2) * open, o: fade * clamp(b.y2 * 6), tone: '#B1D4F5' }),
    halo('h3', { y: mix(by - 60, 1262 + rise * 0.6, b.y3), w: 530, flat: 0.13, band: 0.16, puffs: [[-0.66, 26, 1.15], [-0.28, 34, 1.06], [0.06, 28, 1.05], [0.42, 24, 1.05], [1, 0, 2.6]], s: (0.72 + 0.28 * b.r3) * open, o: fade * clamp(b.y3 * 6), tone: '#B1D4F5' })];
  // Tapa de nubarrón arriba, detrás del título
  const lid = V.off > 60 ? 0 : clamp(b.grow) * (1 - io(k01(thin, 0.3, 0.9))); const cap = lid > 0.01 ? g(`${path(blob([-60, -60], [[60, 210, -1.06], [250, 262, -1.05], [480, 250, -1.04], [660, 236, -1.04], [830, 170, -1.05], [1150, -20, -1.03], [1150, -400, 1150, -400], [-60, -400, -60, -400]]), '#4B91D3')}<path d="M868 150C960 150 1020 80 1012 -20C1052 60 1010 196 900 206C850 210 812 190 800 160C820 176 844 156 868 150Z" fill="#B4D6F5"/><path d="M70 226C120 262 190 262 236 232C214 296 104 300 70 226Z" fill="#B4D6F5"/>`, { x: 540, y: -30 - 420 * (1 - lid) + 8 * sin(t * 2), s: 1 }).replace('translate(540', 'translate(0') : '';
  let caps = ''; [[-300, 0, 1], [40, 0.37, 1.15], [260, 0.62, 0.9], [-120, 0.81, 1.05]].forEach(([x, ph, v]) => { const k = ((u * 0.95 * v + ph) % 1); const y = mix(by + 120, -300, k); caps += `<rect x="${n1(540 + (x * half) / 474 - 40)}" y="${n1(y)}" width="80" height="${n1(230 * (1 - 0.3 * thin))}" rx="40" fill="${Y.neon}" opacity="${n3((1 - io(k01(thin, 0.4, 0.9))) * k01(u, 0.05, 0.2))}"/>`; });
  const lines = [-0.8, -0.62, -0.22, 0.12, 0.2, 0.55, 0.78].map((x, i) => `<rect x="${n1(540 + x * half - 8)}" y="${n1(-500 + ((t * 900 + i * 260) % 500))}" width="17" height="${n1(900 + 700 * rnd(i))}" rx="8" fill="#E2F3FB"/>`).join('');
  const floorL = b.floor > 0.01 ? `<ellipse cx="540" cy="${by + 60}" rx="760" ry="230" fill="#7FE0FF" opacity="${n3(0.75 * b.floor)}" ${V.lite ? '' : 'filter="url(#blur1)"'}/>${Array.from({ length: 22 }, (_, i) => { const a = PI * (0.03 + 0.94 * (i / 21)); const k = ((t * 1.5 + rnd(i)) % 1); const r0 = mix(400, 900, k); const c = cos(a), s = sin(a) * 0.42; const L = 60 + 130 * k; return `<path d="M${P(540 + c * r0, by + 40 + s * r0)}L${P(540 + c * (r0 + L), by + 40 + s * (r0 + L))}" stroke="#A9DDFA" stroke-width="${n1(8 + 14 * k)}" stroke-linecap="round" opacity="${n3(0.8 * sin(PI * k) * b.floor)}"/>`; }).join('')}` : '';
  const side = b.side > 0.01 ? ['l', 'r'].map((k, i) => g(path(BAJA[k], '#D5EBFF', 'stroke="#fff" stroke-width="30" stroke-linejoin="round"'), { x: i ? 190 + V.off * 0.7 : -190 - V.off * 0.7, y: mix(2020, 1650, clamp(b.side, 0, 1.1)) })).join('') : '';
  // Chispazo: burbujas que saltan de la barra antes de la columna
  const pop = k01(u, 0, 0.42); const bub = pop > 0 && pop < 1 ? [[-330, 46], [-200, 84], [-70, 60], [110, 104], [250, 70], [350, 44]].map(([x, r], i) => `<circle cx="${n1(540 + x * (1 + 0.35 * pop))}" cy="${n1(by - 30 - 260 * sin(PI * min(1, pop * 0.9)) * (0.6 + 0.5 * rnd(i)))}" r="${n1(r * sin(PI * pop ** 0.7))}" fill="${Y.neon}"/>`).join('') : '';
  const glow = 0.95 - 0.2 * thin; const hold = 1 - gone; const barO = 1 - io(k01(thin, 0.1, 0.55));
  const light = b.grow > 0.01 && drop < 0.97 ? `${path(col(34), '#FFF56A', V.lite ? 'opacity=".5"' : `opacity="${n3(glow)}" filter="url(#blur1)"`)}${path(col(7), '#FFFDC2')}<clipPath id="col"><path d="${col(0)}"/></clipPath>${path(col(0), '#fff')}<g clip-path="url(#col)">${lines}${caps}<rect x="0" y="${by - 260}" width="1080" height="330" fill="url(#pie)" opacity="${n3(0.8 * (1 - thin))}"/></g>` : '';
  const dot = drop > 0.02 && hold > 0.01 ? `<circle cx="540" cy="${n1(by)}" r="${n1(120 * hold)}" fill="url(#brillito)" opacity=".8"/><circle cx="540" cy="${n1(by)}" r="${n1(mix(58, 34, drop) * hold)}" fill="#fff"/>` : '';
  const flash = exp(-u * 16) * 0.14 * k01(u, 0, 0.02);
  return g(`${floorL}${R.map((x) => x[0]).join('')}${bub}${drop < 0.97 ? light : ''}${dot}${cap}${R.map((x) => x[1]).join('')}${barO > 0.01 ? g(bar(t, mix(0.88, 1, io(k01(u, 0, 0.18))), { o: barO, side: 0, glow: 1 }), { y: 12 * exp(-u * 7) * sin(u * 34) }) : ''}${side}`, { x: ox, y: oy }) + (flash > 0.01 ? `<rect x="${n1(V.x)}" y="${n1(V.y)}" width="${n1(V.w)}" height="${n1(V.h)}" fill="#BDEFFF" opacity="${n3(flash)}"/>` : '');
}

// ---------- Escenas 5 y 6: arriba, entre las estrellas ----------
const H = track({ x: 540, y: 1330, s: 0.1, rot: 0, hover: 0, tail: 0, num: 0, roll: 0, kick: 0, wind: 0 }, [
  [T.punto - 0.08, { y: 830, s: 0.26 }, 2, 0.75], [T.cinco - 0.1, { x: 560, y: 880, rot: 20 }, 2, 0.9], [T.cinco + 0.04, { x: 340, y: 520, s: 0.3, rot: 210 }, 2.1, 0.9],
  [T.vuelve - 0.02, { x: 536, y: 770, s: 1.42, rot: 360 }, 2.4, 0.74], [T.vuelve + 0.02, { wind: 1, tail: 1 }, 2.4, 0.8], [T.heroe + 0.05, { hover: 1 }, 0.9, 1],
  [T.punto + 0.02, { num: 1 }, 2.6, 0.62], [T.cinco - 0.1, { roll: 1 }, 2.4, 0.68], [T.cinco + 0.02, { kick: 1 }, 2.4, 0.4]
]);
const BITS = [blob([-70, 30], [[-46, -60, 1.05], [50, -50, 1.05], [64, 30, 1.2], [-70, 30, 1.2]]), blob([-110, 20], [[-50, -50, 1.05], [40, -34, 1.1], [120, 40, 1.05], [60, 64, 1.1], [10, 26, 1.2], [-110, 20, 2.2]]), blob([-120, 34], [[-70, -14, 1.08], [40, -34, 1.02], [120, 10, 1.05], [80, 40, 1.2], [-120, 34, 3]]), blob([-90, 20], [[-20, -30, 1.05], [60, 0, 1.1], [90, 40, 1.1], [20, 44, 1.3], [-90, 20, 1.6]])];
function heights(t) {
  const N = spots();
  const h = H(t); const night = io(k01(t, T.adelgaza + 0.1, T.punto)); const fly = clamp(h.wind); const v = max(0, t - T.vuelve); const hov = h.hover; const w = 2 * PI * 0.42; const bob = sin((t - T.heroe) * w) * hov;
  let s = ''; const SW = V.w + 160; const loop = (a, n) => ((a % n) + n) % n; for (let i = 0; i < 40 + V.off / 45; i += 1) { const z = 0.5 + rnd(i + 60); const tw = 0.6 + 0.4 * sin(t * (1.5 + 2 * rnd(i)) + i); const run = io(k01(v, 0, 1)) * 90 * z + max(0, v - 0.5) * 22 * z; const X = V.x - 80 + loop(rnd(i) * SW - run, SW), yy = loop(rnd(i + 30) * 1180 + run * 0.7, 1180); const o = tw * night * mix(1, 0.4, fly) * (1 - k01(yy, 900, 1180)) * k01(yy, 0, 90); s += i % 3 ? `<rect x="-7" y="-7" width="14" height="14" rx="2" transform="translate(${P(X, V.y + yy)}) rotate(45) scale(${n3(0.45 + 0.5 * z)})" fill="#EAF4FF" opacity="${n3(o)}"/>` : `<circle cx="${n1(X)}" cy="${n1(V.y + yy)}" r="${n1(4 + 4 * z)}" fill="#DCEBFF" opacity="${n3(o * 0.9)}"/>`; }
  // Lo que quedó de los anillos: pedacitos de nube que se abren y se borran
  const co = io(k01(t, T.punto - 0.2, T.punto + 0.02)) * (1 - io(k01(t, T.cinco - 0.2, T.cinco + 0.2))); const dr = 1 - exp(-max(0, t - T.punto + 0.2) * 2.4);
  const bits = co > 0.01 ? [[0, 350, 380, 1.1], [1, 850, 400, 1], [2, 340, 620, 1.05], [3, 750, 690, 1], [2, 200, 350, 0.4], [0, 1000, 350, 0.45]].map(([k, x, y, z]) => g(path(BITS[k], '#B4D8F8'), { x: 540 + (x - 540) * (0.72 + 0.34 * dr), y: y + 60 * (1 - dr) + 10 * dr, s: z * (0.7 + 0.3 * dr), o: co })).join('') : '';
  // Viento: rayas que vienen de lejos y se afinan hacia Punch
  let wind = ''; if (fly > 0.02) for (let i = 0; i < 9; i += 1) { const per = 1.1 + 0.7 * rnd(i + 9); const ph = v / per + rnd(i + 2); const k = ph % 1; const n = floor(ph); const a = rnd(i * 7 + n * 3 + 1) * 2 * PI; const e = io(k); const R = mix(1250 + V.off * 0.8, 430, e); const L = mix(640, 200, k); wind += g(path(`M0 -5L${n1(L)} ${n1(-15 - 9 * rnd(i))}V${n1(15 + 9 * rnd(i))}L0 5Z`, 'url(#viento)'), { x: 500 + cos(a) * R, y: 800 + sin(a) * R, r: (a * 180) / PI, o: sin(PI * k) * fly * (1 - 0.85 * k01(sin(a), 0.35, 0.75)) }); }
  const big = clamp((h.s - 0.5) / 0.75); const flut = hov * (sin(t * 13) + 0.5 * sin(t * 21)); const sway = (ph) => hov * sin((t - T.heroe) * w - ph);
  const x = h.x + 8 * hov * sin((t - T.heroe) * w * 0.6), y = h.y + 15 * bob; let who = '';
  if (h.s <= 0.36 || t < T.vuelve - 0.05) { // chiquito, dando vueltas
    who = `<circle cx="${n1(x)}" cy="${n1(y - 20)}" r="150" fill="url(#calido)" opacity="${n3(0.75 * io(k01(t, T.punto - 0.06, T.punto + 0.15)))}"/>${g(g(`<g filter="url(#aura)">${figure(VUELTA(t), 'QbQ', t)}</g>`, { y: 190 }), { x, y, s: max(0.01, h.s), r: h.rot % 360, o: io(k01(t, T.punto - 0.06, T.punto + 0.04)) })}`;
  } else { // en grande: el dibujo de vuelo.js mide 1024 y su centro es (512, 512)
    const e = HEROE(t); const eyes = t < 9 ? blink(t, 7.15, 8.35) : blink((t - 9) % 6.3, 0.9, 3.7, 3.98); const p = flyingPunch('PvP', { ...e, borde: Y.neon, ojos: clamp(e.ojos * eyes, 0, 1), brazoR: e.brazoR + 2.6 * sway(0.2), brazoL: e.brazoL + 5 * sway(1) + 1.2 * flut, copete: e.copete + 2.6 * flut - clamp(H.v('y', t) * 0.01, -14, 14), orejas: 1.6 * sway(0.8), pieL: e.pieL + 9 * hov * sin(t * 8), pieR: e.pieR + 9 * hov * sin(t * 8 + 1.6), miraX: e.miraX + 2 * sway(2), boca: e.boca + 0.05 * sway(1.4), brillo: e.brillo * (1 + 0.14 * sin(t * 6)) });
    // Estela maciza: el contorno se estira hacia atrás y remata en tres picos
    const tl = clamp(h.tail, 0, 1.2) * big; const wv = (i, a) => a * sin(t * 9 + i * 2.1); const pt = (a, b) => P(mix(430, a, tl), mix(560, b, tl));
    const tail = `<path d="M430 210L${pt(210, 270)}L${pt(-74 + wv(0, 9), 742 + wv(0, 7))}L${pt(18, 734)}L${pt(-24 + wv(1, 14), 838 + wv(1, 9))}L${pt(96, 800)}L${pt(110 + wv(2, 12), 892 + wv(2, 8))}L${pt(300, 868)}L520 860Z" fill="#FFFB66" stroke="#FFFB66" stroke-width="22" stroke-linejoin="round"/>`;
    who = g(g(`${tail}${p}`, { x: -512 * 0.6, y: -512 * 0.6, s: 0.6 }), { x, y, s: h.s, r: h.rot % 360 });
  }
  // Chispas y rayitos amarillos que se le van quedando atrás
  const bolt = 'M0 0Q46 2 60 14L96 52Q104 60 136 62L132 72Q98 74 86 64L50 26Q40 14 0 0Z'; let sp = ''; if (hov > 0.02) for (let i = 0; i < 7; i += 1) { const per = 1.5 + 0.7 * rnd(i); const ph = (t - T.heroe) / per + rnd(i + 40); const k = ph % 1; const n = floor(ph); const a = (i === 0 ? (n % 2 ? 0.12 : 0.72) + 0.12 * rnd(n) : rnd(i * 5 + n * 11) * 2) * PI; const X = 560 + cos(a) * 470 - 150 * k; const YY = 740 + sin(a) * 420 + 100 * k; const o = sin(PI * k) ** 0.7 * min(1, hov * 2); const kind = i === 0 ? 0 : 1 + (i % 2); sp += g(kind === 0 ? path(bolt, Y.neon) : `<circle r="42" fill="url(#calido)" opacity=".5"/>${kind === 1 ? path(star4(25, 0.75), Y.neon) : `<circle r="15" fill="${Y.neon}"/>`}`, { x: X, y: YY, s: (kind === 0 ? 0.42 : 0.55) + 0.5 * sin(PI * k), r: kind === 0 ? 150 + 60 * rnd(i + n) + 25 * k : 60 * k, o }); }
  // Número: el 4 baja rodando y entra el 5
  let num = ''; if (h.num > 0.01) { const kick = 1 + 0.13 * sin(PI * clamp(h.kick, 0, 1)) + 0.05 * (h.kick > 1 ? h.kick - 1 : 0); const Z = NUM.size; const lift = 26 * (1 - h.num);
    num = `<clipPath id="ruleta"><rect x="${N.digit - N.wide / 2 - 58}" y="${NUM.y - 128}" width="${N.wide + 116}" height="252"/></clipPath>${g(g(FICHA, { x: 0, s: mix(1, kick, 0.5), r: 5 * sin(PI * 2 * clamp(h.kick, 0, 1)) * (1 - clamp(h.kick)) }), { x: N.chip, y: NUM.y + lift, s: h.num })}`;
    num += g(`<g clip-path="url(#ruleta)">${txt(LEVEL.from, N.digit, NUM.y + 88 + 270 * h.roll, Z)}${txt(LEVEL.to, N.digit, NUM.y + 88 - 270 * (1 - h.roll), Z)}</g>`, { x: N.digit * (1 - h.num * kick), y: NUM.y * (1 - h.num * kick) + lift, s: h.num * kick });
    const c = k01(t, T.cinco, T.cinco + 0.75); if (c > 0 && c < 1) { const e = 1 - (1 - c) ** 3; let rays = ''; for (let i = 0; i < 12; i += 1) { const a = (i / 12) * 2 * PI + 0.2; const R = 120 + 150 * e; const L = 46 * sin(PI * c ** 0.6); rays += g(`<rect x="-6.5" y="${n1(-L / 2)}" width="13" height="${n1(L)}" rx="6.5" fill="${i % 2 ? Y.neon : '#fff'}"/>`, { x: N.digit + cos(a) * R, y: NUM.y + sin(a) * R, r: (a * 180) / PI + 90, o: min(1, (1 - c) * 2.5) }); } num = rays + num; } }
  return s + bits + wind + who + sp + num;
}

// Sombra de arriba, para que el cielo tenga fondo
function top(t) {
  const lid = io(k01(t, T.golpe + 0.05, T.golpe + 0.25)) * (1 - io(k01(t, T.adelgaza + 0.1, T.punto - 0.1))); const gold = t < T.golpe ? CAM(t).far : 0;
  return `<rect x="${n1(V.x)}" y="${n1(V.y)}" width="${n1(V.w)}" height="330" fill="url(#tapa)" opacity="${n3(1 - (0.35 + 0.6 * clamp(V.off / 300)) * gold - 0.4 * lid)}"/>`;
}
export function paint(t, view, level) {
  V = view; LEVEL = level; let s = '';
  if (t < T.corte + 0.5) s += gate(t);
  if (t > T.corte - 0.4 && t < T.golpe + 0.1) s += charge(t, t < T.corte + 0.25 ? guide(t) : '');
  else if (t < T.corte) s += guide(t);
  if (t >= T.adelgaza) s += heights(t);
  if (t >= T.golpe && t < T.punto + 0.4) s = t >= T.adelgaza ? blast(t) + s : s + blast(t);
  s = t < T.punto ? s + top(t) : top(t) + s; // en el vuelo, la sombra queda detrás de Punch
  return `<defs>${sky(t)}${DEFS}</defs><rect x="${n1(V.x)}" y="${n1(V.y)}" width="${n1(V.w)}" height="${n1(V.h)}" fill="url(#cielo)"/>${s}`;
}
