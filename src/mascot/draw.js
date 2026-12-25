// Dibujo de la mascota. paint(): esqueleto → atributos SVG por cuadro. markup(): plantilla SVG inicial.
// Punch es una sola pieza redondeada (cabeza y cuerpo juntos), con brazos de fideo y pies sueltos: pocas formas
// planas, sin contorno, que se doblan enteras. El peluche se arma igual, con la cabeza aparte y cola.
import { PUNCH, TOY, PROP, clamp, mix, mix2, turn, toWorld } from './rig.js';
import { C, n1, pt, el, path, pen, line, star } from './svg.js';
import { faceArt, neckArt, chestArt, coversTuft } from './wear.js';
import { hatFrame, hatMarkup } from './hats.js';
import { ART, BOOK, toyGrip } from './props.js';
import { onBall, slide, headYaw, bodyYaw } from './turn.js';
import { centerline, limb, curve as smooth, castShadow, underShade } from './limb.js';

const DEG = 180 / Math.PI;
const place = (p, a = 0, k = 1) => `translate(${pt(p)})${a ? ` rotate(${n1(a)})` : ''}${k !== 1 ? ` scale(${Math.round(k * 1000) / 1000})` : ''}`;
const show = (v) => ({ display: v ? 'inline' : 'none' });

// Mitad del ancho del cuerpo a lo largo de la columna (0 cadera, 1 cuello). Sirve para el cuerpo y para la ropa.
const BODY = {
  p: { sides: [[0, 105], [0.3, 104], [0.6, 101], [0.9, 98], [1.08, 97]], low: 59, round: 60, belly: [0.23, 0.47, 53] },
  t: { sides: [[0, 45], [0.3, 44.5], [0.6, 42], [0.9, 38], [1.12, 34]], low: 30, round: 27, belly: [0.28, 0.46, 24] }
};
const wide = (id, t) => { const L = BODY[id].sides; let i = 0; while (i < L.length - 2 && L[i + 1][0] < t) i += 1; const [a, b] = [L[i], L[i + 1]]; return mix(a[1], b[1], clamp((t - a[0]) / (b[0] - a[0]), 0, 1)); };
const spot = (sp, t, x) => { const { p, a } = sp.at(t); const o = turn(x * sp.fat, 0, a); return [p[0] + o[0], p[1] + o[1]]; };
// La base queda flotando sobre los pies. Al agacharse o sentarse se aplasta, sin hundirse en el piso.
const depth = (id, S, q) => { const y = -q.y; const k = S.len / 118; return clamp(y - mix(1, 30, clamp((y / k - 44) / 34, 0, 1)) * k, 20 * k, BODY[id].low) / (S.len * q.st); };
// Cráneo de Punch, en las medidas de su cabeza: media vuelta de punta a punta
const DOME = [[109, -62], ...[0, 22, 45, 67, 90, 113, 135, 158, 180].map((g) => [Math.cos(g / DEG) * 108, -92 - Math.sin(g / DEG) * 103]), [-109, -62]];
// Vuelta de abajo: un óvalo suave, sin esquinas. Cada punto: [altura sobre la base, ancho] de 0 a 1.
const BOWL = [90, 74, 58, 43, 29, 15, 0].map((g) => [1 - Math.sin(g / DEG) ** 0.87, Math.cos(g / DEG) ** 0.87]);
function bodyPath(id, S, sk) {
  const { sp, q } = sk;
  const len = S.len * q.st;
  const low = depth(id, S, q);
  const w = BODY[id].sides[0][1];
  const right = [];
  const left = [];
  const row = (t, x) => { right.push(spot(sp, t, x)); if (x > 1) left.unshift(spot(sp, t, -x)); };
  const h = Math.min(BODY[id].round / len, low + 0.3);
  for (const [y, x] of BOWL) row(-low + h * y, w * x);
  for (const [t, x] of BODY[id].sides) if (t > -low + h + 0.12) row(t, x);
  // De derecha a izquierda por arriba: el cráneo gira con la cabeza y arrastra los costados
  const big = S.head * (1 + q.hz);
  const top = id === 'p' ? DOME.map(([x, y]) => { const o = turn(x * big, y * big, sk.headAng); return [sk.head[0] + o[0], sk.head[1] + o[1]]; }) : [];
  return smooth([...right, ...top, ...left]);
}
// Sombra de la base: todo lo que queda bajo esta curva, recortado con la silueta del cuerpo. Se afina hacia los lados.
function bowlShade(id, S, sk, thick) {
  const { sp, q } = sk;
  const len = S.len * q.st;
  const low = depth(id, S, q);
  const h = Math.min(BODY[id].round / len, low + 0.3);
  const w = BODY[id].sides[0][1] + 3 * (S.len / 118);
  const side = (dir) => BOWL.map(([y, x]) => spot(sp, -low + thick / len + (h * 1.06 - thick / len) * y, dir * w * x));
  const line = [...side(-1).reverse(), ...side(1).slice(1)];
  return `${smooth(line, false)}L${pt(spot(sp, -low - 0.4, w * 1.2))}L${pt(spot(sp, -low - 0.4, -w * 1.2))}Z`;
}
// Barriga en forma de huevo: [centro, medio alto, medio ancho]
const ROUND = { p: 105, t: 45 }; // la panza como bola
const bellyPath = (id, sp, yaw) => { const [c, h, w] = BODY[id].belly; return smooth(Array.from({ length: 24 }, (_, i) => { const g = (i * 15) / DEG; const v = Math.sin(g); return spot(sp, c + h * v, slide(Math.cos(g) * w * (1 - 0.13 * v), ROUND[id], yaw)); })); };

// Donde el brazo sale del cuerpo, una curva tangente a los dos: sin muesca en la axila ni escalón en el hombro
function web(sk, c, dir, w, up, id = 'p', z = 1) { // z: tamaño del personaje respecto a Punch
  const { sp } = sk;
  const low = spot(sp, -0.2, dir * wide(id, 0));
  const top = spot(sp, 1.15, dir * wide(id, 1));
  const len = Math.hypot(top[0] - low[0], top[1] - low[1]);
  const u = [(top[0] - low[0]) / len, (top[1] - low[1]) / len];
  const n = [-u[1] * dir, u[0] * dir]; // hacia afuera del cuerpo
  const out = (q) => (q[0] - low[0]) * n[0] + (q[1] - low[1]) * n[1];
  const cross = (P) => { for (let i = 1; i < P.length; i += 1) { const [x, y] = [out(P[i - 1]), out(P[i])]; if (x <= 0 && y > 0) return { i, p: mix2(P[i - 1], P[i], -x / (y - x)) }; } return null; };
  const mid = cross(c);
  if (!mid) return '';
  const k = clamp(Math.max(...c.map(out)) / (40 * z), 0, 1);
  let d = '';
  for (const s of [-1, 1]) {
    const edge = c.map((q, i) => { const p0 = c[Math.max(0, i - 1)]; const p1 = c[Math.min(c.length - 1, i + 1)]; const l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1; return [q[0] - ((p1[1] - p0[1]) / l) * (w / 2 - 0.1) * s, q[1] + ((p1[0] - p0[0]) / l) * (w / 2 - 0.1) * s]; });
    const hit = cross(edge);
    if (!hit) continue;
    const { p } = hit;
    const way = Math.sign((p[0] - mid.p[0]) * u[0] + (p[1] - mid.p[1]) * u[1]) || 1;
    // La curva avanza por la orilla del brazo mientras siga derecha: si dobla hacia el cuerpo, se queda corta
    const dirOf = (i) => { const [q0, q1] = [c[Math.max(0, i - 1)], c[Math.min(c.length - 1, i + 1)]]; const l = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) || 1; return [(q1[0] - q0[0]) / l, (q1[1] - q0[1]) / l]; };
    const go = dirOf(hit.i);
    const rise0 = (p[0] - low[0]) * u[0] + (p[1] - low[1]) * u[1]; // altura en el costado: la curva no pasa del cuello ni de la base
    const max = way > 0 ? clamp(len * 0.88 - rise0 - 4 * z, 0, up) : clamp(rise0 - 24 * z, 0, 34 * z);
    let r = 0;
    let at = p;
    let stop = hit.i;
    for (let i = hit.i; i < edge.length; i += 1) {
      stop = i;
      const g = dirOf(i);
      const turnIn = clamp((go[0] * g[0] + go[1] * g[1] - 0.8) / 0.2, 0, 1); // 1 derecho, 0 ya dobló
      const goal = max * k * (0.45 + 0.55 * turnIn);
      const l = Math.hypot(edge[i][0] - at[0], edge[i][1] - at[1]);
      if (r + l >= goal) { if (goal > r) { at = mix2(at, edge[i], (goal - r) / l); r = goal; } break; }
      if ((edge[i][0] - at[0]) * g[0] + (edge[i][1] - at[1]) * g[1] < 0) break;
      at = edge[i]; r += l;
    }
    if (r < 1) continue;
    // El vértice de la curva está donde se cruzan la orilla del cuerpo y la dirección del brazo: así toca a los dos sin quiebre
    const seg = Math.hypot(edge[stop][0] - edge[stop - 1][0], edge[stop][1] - edge[stop - 1][1]) || 1;
    const g = mix2(dirOf(stop - 1), dirOf(stop), clamp(Math.hypot(at[0] - edge[stop - 1][0], at[1] - edge[stop - 1][1]) / seg, 0, 1));
    const rise = g[0] * n[0] + g[1] * n[1];
    const s1 = rise > 0.12 * Math.hypot(...g) ? out(at) / rise : 0;
    const q = s1 ? [at[0] - g[0] * s1, at[1] - g[1] * s1] : p;
    const A = [q[0] + u[0] * way * r - n[0] * 0.6, q[1] + u[1] * way * r - n[1] * 0.6];
    const core = [mid.p[0] - n[0] * 12 * z, mid.p[1] - n[1] * 12 * z];
    const tail = [A[0] + (u[0] * way * 9 - n[0] * 1.6) * z, A[1] + (u[1] * way * 9 - n[1] * 1.6) * z]; // se pierde dentro del cuerpo, sin escalón
    d += `M${pt([A[0] - n[0] * 6 * z, A[1] - n[1] * 6 * z])}L${pt(tail)}L${pt(A)}Q${pt(q)} ${pt(at)}L${pt(mix2(at, mid.p, 0.2))}L${pt(core)}Z`;
  }
  return d;
}
// El traje llega hasta esta curva, paralela al óvalo de la cara; de ahí para abajo cubre todo el cuerpo
function neckline({ head, headAng, sp }) {
  const a = mix(sp.at(1).a, headAng, 0.5);
  const q = (x, y) => { const o = turn(x, y, a); return pt([head[0] + o[0], head[1] + o[1]]); };
  return `M${q(-300, -21)}L${q(-118, -21)}C${q(-118, 0)} ${q(-65, 17)} ${q(0, 17)}C${q(65, 17)} ${q(118, 0)} ${q(118, -21)}L${q(300, -21)}L${q(300, 400)}L${q(-300, 400)}Z`;
}

// Boca paramétrica: ancho, sonrisa y apertura en una sola forma. Cerrada es una rayita con labio; al abrirse el
// labio se va y queda el hueco solo, con las puntas redondas. Devuelve también dónde empieza y termina el hueco.
const LIP = { p: 8, t: 4.4 };
const lipOf = (id, open) => LIP[id] * (1 - clamp((open - 0.05) / 0.27, 0, 1));
function mouth(cx, cy, half, smile, open, unit, soft) {
  const y0 = cy - smile * 5 * unit;
  const up = cy + smile * 13 * unit * (1 - 0.55 * Math.min(1, open * 2));
  const low = y0 + ((up - y0) * 2) / 3 + open * 43 * unit;
  const hx = half * (1 / 3 + 0.6 * Math.min(1, open * 1.6));
  const span = { top: (y0 + up) / 2, end: 0.25 * y0 + 0.75 * low };
  const [L, U, R, A, B] = [[cx - half, y0], [cx, up], [cx + half, y0], [cx + hx, low], [cx - hx, low]];
  if (soft < 0.02) return { ...span, d: `M${pt(L)}Q${pt(U)} ${pt(R)}C${pt(A)} ${pt(B)} ${pt(L)}Z` };
  const cut = soft * Math.min(half * 0.85, 9 * unit); // cuánto se come cada punta
  const q = Math.min(0.42, cut / (2 * half));
  const c = Math.min(0.3, cut / (3 * Math.hypot(half - hx, low - y0) + 0.01));
  const quad = (i, j) => mix2(mix2(L, U, i), mix2(U, R, i), j);
  const cube = (i, j, k) => { const e = [mix2(R, A, i), mix2(A, B, i), mix2(B, L, i)]; return mix2(mix2(e[0], e[1], j), mix2(e[1], e[2], j), k); };
  return { ...span, d: `M${pt(quad(q, q))}Q${pt(quad(q, 1 - q))} ${pt(quad(1 - q, 1 - q))}Q${pt(R)} ${pt(cube(c, c, c))}C${pt(cube(c, c, 1 - c))} ${pt(cube(c, 1 - c, 1 - c))} ${pt(cube(1 - c, 1 - c, 1 - c))}Q${pt(L)} ${pt(quad(q, q))}Z` };
}
// Medidas de cada cara. par y mpar: cuánto se corren ojos y boca al girar la cabeza.
const HEADS = {
  p: { eye: [166, 234, 137], rx: 30, ry: 37, inner: 5, pr: [14.5, 22], look: [11, 12], par: 14, arc: [22, 21], hl: [-7, -13, 8], mouth: [200, 202, 31, 1.2], mpar: 18, c: 200, ball: [108, 121], mask: 90, muzzle: 60, brow: [37, 88, 22] },
  t: { eye: [-17, 17, -7], rx: 14.5, ry: 17.5, inner: 2, pr: [7, 10.5], look: [5.2, 5], par: 6, arc: [10, 10], hl: [-3.4, -6, 3.9], mouth: [0, 19, 14.5, 0.58], mpar: 7, c: 0, ball: [54, 58], mask: 44, muzzle: 29 }
};

function face(out, id, q, clock) {
  const H = HEADS[id];
  const [left, right, ey] = H.eye;
  const y = ey + q.ty * H.par * 0.6;
  const yaw = headYaw(q);
  const [ballR, noseR] = H.ball;
  // Coloca un grupo entero de la cara: se corre y se angosta desde el centro de la cabeza
  const lay = (b, dy) => ({ transform: `translate(${n1(H.c + b.x - H.c * b.k)} ${n1(dy)})${b.k === 1 ? '' : ` scale(${Math.round(b.k * 1000) / 1000} 1)`}`, ...show(b.on) });
  const flat = (p, k, s = 1) => `translate(${pt(p)}) scale(${Math.round(k * s * 1000) / 1000} ${Math.round(s * 1000) / 1000})`;
  const eyes = [];
  for (const [side, cx0, dir] of [['L', left, 1], ['R', right, -1]]) {
    const b = onBall(cx0 - H.c, H.rx, ballR, yaw);
    const cx = H.c + b.x;
    const open = clamp(q.eo * (1 - clamp(-dir * q.wk, 0, 1)), 0, 1.15);
    const closed = open < 0.14;
    const rx = H.rx * b.k;
    const ry = H.ry * Math.max(1, open);
    const ball = { cx: n1(cx), cy: n1(y), rx: n1(rx), ry: n1(ry) };
    eyes.push({ x: cx, y, rx: b.on ? rx : 0, ry });
    // El párpado baja sobre el ojo, siguiendo su curva
    const edge = y - ry + 2 * ry * (1 - open);
    const sag = ry * 0.5 * (0.5 - open);
    const slant = dir * q.ba * ry * 0.3; // triste: cae por fuera; concentrado: por dentro
    const rim = `${pt([cx + rx + 3, edge - slant])}Q${pt([cx, edge + sag])} ${pt([cx - rx - 3, edge + slant])}`;
    out[`${id}.lid${side}`] = { ...show(open < 0.98), d: `M${pt([cx - rx - 3, y - ry - 3])}L${pt([cx + rx + 3, y - ry - 3])}L${rim}Z` };
    out[`${id}.lash${side}`] = { ...show(open < 0.9), d: `M${rim}` };
    out[`${id}.eye${side}`] = show(!closed && b.on);
    out[`${id}.ball${side}`] = ball;
    out[`${id}.clip${side}`] = ball;
    out[`${id}.pupil${side}`] = { transform: flat([cx + (dir * H.inner + q.ex * H.look[0]) * b.k, y + 2 + q.ey * H.look[1]], b.k, q.pu) };
    if (q.ec) out[`${id}.pupil${side}`].transform = place([cx + dir * (H.inner + q.ec * H.look[0]) + q.ex * H.look[0] * (1 - q.ec), y + 2 + q.ey * H.look[1]], 0, q.pu);
    const love = q.eh > 0.5 && !closed && b.on;
    const whirl = !love && q.ed > 0.5 && !closed && b.on;
    out[`${id}.love${side}`] = { ...show(love), transform: place([cx, y], 0, (H.ry / 43) * (1 + 0.09 * Math.sin(clock * 7))) };
    out[`${id}.whirl${side}`] = { ...show(whirl), transform: place([cx, y], (clock * 300 * dir) % 360, H.ry / 41) };
    out[`${id}.star${side}`] = show(q.es > 0.5);
    out[`${id}.spark${side}`] = show(q.es <= 0.5);
    const aw = H.arc[0] * b.k;
    const ah = H.arc[1];
    const bow = q.ea >= 0 ? -1 : 1;
    out[`${id}.arc${side}`] = { ...show(closed && b.on), d: `M${pt([cx - aw, y - bow * ah * 0.3])}Q${pt([cx, y + bow * ah * 1.2])} ${pt([cx + aw, y - bow * ah * 0.3])}` };
  }
  const [mx, my, mw, unit] = H.mouth;
  const snout = onBall(0, H.muzzle, noseR, yaw);
  const plate = onBall(0, H.mask, ballR, yaw);
  const lips = onBall(0, mw, noseR, yaw);
  const at = [mx + lips.x, my + q.ty * H.mpar * 0.62];
  const open = Math.max(0, q.mo);
  const lip = lipOf(id, open);
  const bare = 1 - lip / LIP[id];
  const { d, top, end } = mouth(at[0], at[1], mw * q.mw * lips.k + (LIP[id] - lip) / 2, q.ms, open, unit, bare);
  out[`${id}.mouth`] = { ...show(lips.on), d };
  out[`${id}.lip`] = { ...show(lip > 0.05 && lips.on), d, 'stroke-width': n1(lip) };
  out[`${id}.mclip`] = { d };
  // La lengua asoma del fondo, y sube con la boca hasta casi la mitad del hueco
  const lick = 0.47 * clamp((open - 0.14) / 0.3, 0, 1) * (end - top);
  out[`${id}.tongue`] = { transform: flat([at[0], end - lick], lips.k * clamp(q.mw, 0.55, 1.25)), ...show(lick > 0.4 && lips.on) };
  out[`${id}.mask`] = lay(plate, q.ty * H.par * 0.35);
  out[`${id}.nose`] = lay(snout, q.ty * H.mpar * 0.62);
  const drop = Math.round((1 + 0.17 * clamp((q.mo - 0.3) / 0.7, 0, 1)) * 1000) / 1000; // la quijada baja con la boca
  const jaw = (top) => ({ transform: `translate(0 ${n1(top * (1 - drop))}) scale(1 ${drop})` });
  out[`${id}.jaw`] = jaw(id === 'p' ? 165 : 2);
  if (id === 'p') out['p.jawS'] = jaw(174);
  if (id === 'p') out['p.chin'] = lay(onBall(0, 62, 118, yaw), q.ty * 3); // la sombra del hocico lo sigue
  out[`${id}.nostrils`] = out[`${id}.nose`];
  out[`${id}.blush`] = { ...out[`${id}.mask`], opacity: n1(clamp(q.bl, 0, 1)) };
  out[`${id}.lick`] = { ...show(q.tg > 0.05 && lips.on), transform: `${place([at[0], at[1] + (2 + q.ms * 4) * unit], Math.sin(clock * 9) * 4 * q.tg)} scale(${unit} ${Math.round(clamp(q.tg, 0, 1) * unit * 100) / 100})` };
  return eyes;
}

// Ropa pegada al cuerpo: se calcula en cada cuadro para que se doble con él
function clothes(out, id, S, k, sk, wear, sway) {
  const { sp } = sk;
  if (wear.shirt) {
    out[`${id}.shirt`] = { d: neckline(sk) };
    const c = sp.at(0.4);
    const print = onBall(0, 30 * k, ROUND[id], bodyYaw(sk.q));
    out[`${id}.chest`] = { ...show(print.on), transform: `${place(spot(sp, 0.4, print.x), c.a)} scale(${Math.round(print.k * k * 1000) / 1000} ${k})` };
  }
  if (wear.neck) {
    const c = sp.at(0.93);
    const knot = wear.neck[0] === 'scarf' ? { x: 0, k: 1, on: true } : onBall(0, 40 * k, 92 * k, bodyYaw(sk.q));
    out[`${id}.neck`] = { ...show(knot.on), transform: `${place(spot(sp, 0.93, knot.x), c.a)} scale(${Math.round(knot.k * k * 1000) / 1000} ${k})` };
    // El nudo y lo que cuelga dan la vuelta con el cuerpo
    const tied = onBall(30, 24, 96, bodyYaw(sk.q));
    const at = `translate(${n1(tied.x - 30 * tied.k)} 0) scale(${Math.round(tied.k * 1000) / 1000} 1)`;
    out[`${id}.ends`] = { ...show(tied.on), transform: `${at} rotate(${n1(sway * 0.7)} 30 8)` };
    out[`${id}.knot`] = wear.neck[0] === 'scarf' ? { ...show(tied.on), transform: at } : {};
  }
}

// Medidas de los brazos: medio ancho del brazo y de la mano, y sombras
const ARMS = {
  p: { half: 21, hand: 22, cast: 6.5, own: 8, begin: 34, full: 84 },
  t: { half: 11.3, hand: 11.6, cast: 3.6, own: 0, begin: 14, full: 38 }
};
function armPaths(out, id, s, dir, sk, bone, open, z, wrist, pinch) {
  const near = clamp(sk.q[s === 'L' ? 'lz' : 'rz'], -1, 1); // la mano que se acerca se ve más grande
  const M = near ? { ...ARMS[id], half: ARMS[id].half * (1 + 0.1 * near), hand: ARMS[id].hand * (1 + 0.36 * near) } : ARMS[id];
  const fall = [bone.end[0] - bone.start[0], bone.end[1] - bone.start[1]];
  const beyond = (q) => turn(q[0] - sk.chest.p[0], q[1] - sk.chest.p[1], -sk.chest.a)[0] * dir; // cuánto sale hacia su lado
  // Colgando, el codo se abre menos: el brazo baja despegado, siguiendo la línea del cuerpo
  const hang = id === 'p' && z === 1 ? clamp((fall[1] / (Math.hypot(...fall) || 1) - 0.6) / 0.3, 0, 1) * clamp((beyond(bone.end) - 62) / 24, 0, 1) : 0;
  // El bracito del peluche en brazos cae flojo, casi derecho
  const loose = id === 't' ? 0.3 + 0.3 * clamp(sk.q.c, 0, 1) * clamp(fall[1] / 30, 0, 1) : 0.3 * hang;
  const arm = { ...bone, mid: mix2(bone.mid, mix2(bone.start, bone.end, 0.5), loose) };
  if (id === 't') {
    // El hombro nace en el pecho, para que el cuello quede libre. Al girar el cuerpo se corre con la barriga, y así no la muerde
    const aside = Math.max(0, dir * slide(dir * 22, ROUND.t, bodyYaw(sk.q)) - 22) * (Math.cos(sk.q.yw / DEG) > 0 ? 1 : 0);
    const o = turn(dir * aside, 4, sk.chest.a);
    arm.start = [bone.start[0] + o[0], bone.start[1] + o[1]];
  }
  const line = centerline(arm, clamp(wrist, -50, 50), M.half * 1.2);
  const fx = arm.end[0] - arm.mid[0];
  const fy = arm.end[1] - arm.mid[1];
  let thumb = 0;
  if (id === 'p') {
    // El pulgar va hacia adentro si el brazo cuelga y hacia arriba o hacia la cara si se levanta. Al cambiar de lado se esconde un instante.
    const f = Math.atan2(fx * dir, fy) * DEG; // 0 abajo, 90 hacia afuera, 180 arriba, -90 hacia adentro
    const up = clamp((f - 34) / 12, -1, 1) * clamp((Math.abs(f + 160)) / 10, 0, 1);
    thumb = dir * (f < -160 ? -up : up) * (0.86 + 0.3 * clamp((open - 0.3) / 0.6, 0, 1));
  }
  const raised = clamp(-fy / (M.half * 2), 0, 1);
  thumb *= 1 - pinch; // al escribir, el pulgar es el que se apoya en el lápiz (p.pinch)
  // Mano cerrada bajo el mentón: sin pulgar y con la manga más arriba
  const fist = id === 'p' && s === 'R' ? clamp(sk.q.rf, 0, 1) : 0;
  thumb *= 1 - fist;
  // Mano levantada justo en la orilla del cuerpo: el pulgar se encoge para no dejar un huequito entre los dos
  const side = beyond(arm.end);
  thumb *= mix(1, Math.max(1 - clamp((side - 62) / 18, 0, 1), clamp((side - 118) / 16, 0, 1)), clamp(0.5 - fy / M.half, 0, 1));
  const lay = clamp((Math.abs(fx) / (Math.hypot(fx, fy) || 1) - 0.4) * 2.4, 0, 1);
  // Brazo que cruza el pecho: la sombra acompaña todo el antebrazo, para que se despegue del cuerpo
  const across = lay * clamp(-beyond(arm.end) / (M.half * 0.8) + 0.9, 0, 1);
  const shape = { ...M, thumb, cuff: 1.42 - 0.62 * fist };
  const whole = limb(line, shape);
  out[`${id}.rim${s}`] = { d: castShadow(whole.pts, M.cast, M.begin * (1 - 0.8 * across) + 14 * lay * (1 - across) + M.half * 2 * raised, M.full * (1 - 0.4 * across) + M.half * raised, lay), ...(id === 't' ? show(z > 0 && Math.abs(Math.sin(sk.q.yw / DEG)) < 0.35) : {}) };
  out[`${id}.arm${s}`] = { d: smooth(whole.pts.map((q) => q.p)) };
  if (id !== 'p') { out[`t.web${s}`] = { d: web(sk, line, dir, M.half * 2, 22, 't', 0.5) }; return; }
  const flat = clamp((Math.abs(fx) / (Math.hypot(fx, fy) || 1) - 0.75) * 5, 0, 1);
  out[`p.dim${s}`] = { ...show(z >= 3 && z < 5), d: underShade(limb(line, { ...M, thumb: 0 }).pts, M.own, M.begin, M.full, flat) };
  out[`p.web${s}`] = { d: web(sk, line, dir, M.half * 2, 40) };
  // El antebrazo empieza justo pasando el codo
  let from = 1;
  for (let i = 1; i < line.length - 5; i += 1) if (Math.hypot(line[i][0] - arm.mid[0], line[i][1] - arm.mid[1]) < Math.hypot(line[from][0] - arm.mid[0], line[from][1] - arm.mid[1])) from = i;
  from += 1;
  // Codo muy cerrado: espera a que termine la vuelta, o el borde del antebrazo saldría con una punta
  const heading = (i) => Math.atan2(line[i + 1][1] - line[i][1], line[i + 1][0] - line[i][0]);
  for (let i = from; i < line.length - 5; i += 1) if (Math.cos(heading(i) - heading(i - 1)) < 0.9) from = i + 1;
  const fore = limb(line, { ...shape, from });
  out[`p.fore${s}`] = { d: smooth(fore.pts.map((q) => q.p)) };
  out[`p.near${s}`] = { d: castShadow(fore.pts, M.cast, fore.start - 1, fore.start + 24, lay) };
  out[`p.nip${s}`] = { d: castShadow(whole.mitt, 5, whole.total - 30, whole.total - 16) };
  out[`p.touch${s}`] = show(z >= 3 && z < 5);
  out[`p.mitt${s}`] = { d: fist > 0.02 ? smooth(whole.mitt.map((q) => q.p)) : `${smooth(whole.mitt.map((q) => q.p), false)}Z` };
}

function limbs(out, id, S, k, sk, clock, holds = () => false, pinch = 0) {
  const { q } = sk;
  out[`${id}.base`] = { d: bodyPath(id, S, sk) };
  out[`${id}.under`] = { d: bowlShade(id, S, sk, 16 * k) };
  out[`${id}.belly`] = { d: bellyPath(id, sk.sp, bodyYaw(q)) };
  const back = Math.cos(q.yw / DEG) < 0 ? -1 : 1; // de espaldas, cada brazo queda del otro lado
  for (const [s, side, lo] of [['L', -1, 'l'], ['R', 1, 'r']]) {
    const dir = side * back;
    armPaths(out, id, s, dir, sk, sk[`arm${s}`], q[`${lo}o`], q[`z${lo}`], holds(s) ? 0 : -dir * q[`${lo}h`], s === 'R' ? pinch : 0);
    const leg = sk[`leg${s}`]; // los pies van sueltos: la pierna no se dibuja
    out[`${id}.foot${s}`] = { transform: place(leg.end, dir * q[`f${lo}r`]) };
  }
  if (id === 't') for (const [s, lo] of [['L', 'l'], ['R', 'r']]) { const { mid, end } = sk[`arm${s}`]; out[`t.hand${s}`] = { transform: place(end, Math.atan2(end[1] - mid[1], end[0] - mid[0]) * DEG - 90 + (s === 'L' ? 1 : -1) * q[`${lo}h`]) }; }
  const big = (S.head || 1) * (1 + q.hz);
  out[`${id}.headB`] = { transform: place(sk.head, sk.headAng, big) };
  out[`${id}.head`] = { transform: place(sk.head, sk.headAng, big) };
  return face(out, id, q, clock);
}

// Capa de Punch: una sola forma por detrás, de los hombros a los pies, que se mece entera
function bigCape(sk, clock) {
  const { p, a } = sk.sp.at(0.86);
  const s = Math.sin(clock * 2.2) * 9;
  const q = (x, y) => { const o = turn(x, y, a * 0.6); return pt([p[0] + o[0], p[1] + o[1]]); };
  return `M${q(-92, -14)}C${q(-126, 30)} ${q(-132 + s, 96)} ${q(-146 + s, 146)}Q${q(-150 + s, 164)} ${q(-130 + s, 164)}C${q(-60 + s, 156)} ${q(60 + s, 156)} ${q(130 + s, 164)}Q${q(150 + s, 164)} ${q(146 + s, 146)}C${q(132 + s, 96)} ${q(126, 30)} ${q(92, -14)}Z`;
}
function capePath(sk, clock, part, z = 1, w0 = 38) {
  const left = [];
  const right = [];
  const { p, a } = sk.sp.at(0.95);
  for (let i = 0; i <= 6; i += 1) {
    const u = (i / 6) * part;
    const wave = Math.sin(clock * 11 - u * 5) * 15 * u * z;
    const w = (w0 + 26 * u + Math.sin(clock * 11 - u * 5 + 1.2) * 4 * u) * z;
    const l = turn(-w + wave, (u * 112 + Math.sin(clock * 9) * 6 * u) * z, a);
    const r = turn(w + wave, (u * 112 + Math.cos(clock * 9) * 6 * u) * z, a);
    left.push([p[0] + l[0], p[1] + l[1]]);
    right.unshift([p[0] + r[0], p[1] + r[1]]);
  }
  return `${smooth(left, false)}L${smooth(right, false).slice(1)}Z`; // las puntas de abajo quedan marcadas
}

// Efectos que acompañan una actuación. Van pegados a la cabeza de Punch (P) o del peluche (T); `fx` los hace aparecer.
const EFFECT = /^(hearts|orbit|spark|conf|bang|bulb|dots|sweat|ask|kiss|achu)[PT]$/;
const WAVE = (v) => Math.sin(v * Math.PI);
function effects(out, { punch, toy, scene, clock }, extra) {
  const fx = clamp(scene.fx, 0, 1);
  const who = extra.endsWith('T') ? toy : punch;
  const name = extra.slice(0, -1);
  out['s.fx'] = { transform: place(who.headW), opacity: name === 'kiss' || name === 'achu' ? 1 : n1(fx) };
  const loop = (i, speed, n) => (clock * speed + i / n) % 1;
  if (name === 'hearts') for (const i of [0, 1, 2, 3]) { const k = loop(i, 0.42, 4); out[`s.fx${i}`] = { transform: place([Math.sin(k * 6 + i * 2) * 12, -k * 96], Math.sin(k * 5 + i) * 14, 0.45 + 0.55 * WAVE(Math.min(1, k * 1.2))), opacity: n1(k < 0.15 ? k / 0.15 : 1 - ((k - 0.15) / 0.85) ** 2) }; }
  if (name === 'orbit') for (const i of [0, 1, 2, 3]) { const a = clock * 4.2 + (i * Math.PI) / 2; out[`s.fx${i}`] = { transform: place([Math.cos(a) * 120, Math.sin(a) * 24], clock * 160 + i * 40, 0.8 + 0.25 * Math.sin(a)), opacity: Math.sin(a) < -0.2 ? 0.35 : 1 }; }
  if (name === 'spark') for (const i of [0, 1, 2, 3, 4]) { const k = loop(i, 0.7, 5); out[`s.fx${i}`] = { transform: place([0, 0], k * 60, 0.05 + WAVE(k)), opacity: n1(WAVE(k)) }; }
  if (name === 'conf') for (let i = 0; i < 12; i += 1) { const k = (clock * (0.34 + (i % 4) * 0.05) + i * 0.137) % 1; out[`s.fx${i}`] = { transform: `translate(${n1(((i * 83) % 330) - 165 + Math.sin(k * 9 + i) * 14)} ${n1(-150 + k * 420)}) rotate(${n1(k * 720 + i * 50)}) scale(1 ${Math.round(100 * (0.62 + 0.38 * Math.cos(clock * 7 + i * 2))) / 100})`, opacity: n1(k < 0.1 ? k * 10 : k > 0.8 ? (1 - k) * 5 : 1) }; }
  if (name === 'bang') out['s.fx0'] = { transform: place([0, -8 * Math.abs(Math.sin(clock * 9))], Math.sin(clock * 16) * 5, 0.3 + 0.7 * fx) };
  if (name === 'bulb') { out['s.fx0'] = { transform: place([0, Math.sin(clock * 3) * 4], Math.sin(clock * 2.4) * 5, 0.2 + 0.8 * fx) }; out['s.fx1'] = { opacity: n1(0.5 + 0.5 * Math.sin(clock * 8)) }; }
  if (name === 'dots') for (const i of [0, 1, 2]) out[`s.fx${i}`] = { transform: place([0, -7 * Math.max(0, Math.sin(clock * 4.4 - i * 0.8))]) };
  if (name === 'sweat') for (const i of [0, 1]) { const k = loop(i, 0.9, 2); out[`s.fx${i}`] = { transform: place([(i ? 1 : -1) * k * 26, -k * 30 + k * k * 46], (i ? 1 : -1) * (30 + k * 30), 0.6 + 0.4 * WAVE(k)), opacity: n1(WAVE(k)) }; }
  if (name === 'ask') out['s.fx0'] = { transform: place([0, Math.sin(clock * 3) * 6], Math.sin(clock * 2.2) * 9) };
  if (name === 'kiss') out['s.fx0'] = { ...show(fx > 0.02 && fx < 0.99), transform: place([fx * 74, -fx * 66 + Math.sin(fx * 9) * 8], Math.sin(fx * 8) * 14, 0.35 + fx * 1.15), opacity: n1(fx < 0.7 ? 1 : (1 - fx) / 0.3) };
  if (name === 'achu') for (const i of [0, 1, 2, 3, 4]) out[`s.fx${i}`] = { ...show(fx > 0.02 && fx < 0.99), transform: place([(i - 2) * (22 + fx * 46), fx * (34 + (i % 2) * 26)], 0, (0.5 + fx * 1.05) * (1 - (i % 2) * 0.35)), opacity: n1((1 - fx) * 0.95) };
}

const NIGHT = ['night']; // gorro de dormir del peluche
const P_GROUPS = ['gCape', 'gArmL', 'gArmR', 'gForeL', 'gForeR', 'gLegs', 'gTorso', 'gHead', 'gripL', 'gripR'];

// cast: 'both', 'punch' o 'toy'
// wear: ropa puesta, ver wear.js
export function paint(skeleton, cast, wear = {}, extra = '') {
  const { punch, toy, scene, sim, clock } = skeleton;
  const out = {};
  if (EFFECT.test(extra)) effects(out, skeleton, extra);
  const withP = cast !== 'toy';
  const withT = cast !== 'punch';
  const pq = punch.q;
  const tq = toy.q;
  const is = (name) => scene.prop === PROP[name];
  let back = '';
  const holds = (s) => (is('book') && scene[`grip${s}`] > 0.5) || (is('sheet') && s === 'L'); // manos puestas en el objeto

  if (withP) {
    const root = { transform: place([punch.root.x, punch.root.y], punch.root.a) };
    for (const g of P_GROUPS) out[`p.${g}`] = root;
    const pinch = is('sheet') ? 1 - clamp((scene.pa - 20) / 40, 0, 1) : 0; // 1 escribiendo o pensando, 0 con el lápiz en alto: vuelve la manopla de siempre
    limbs(out, 'p', PUNCH, 1, punch, clock, holds, pinch);
    clothes(out, 'p', PUNCH, 1, punch, wear.p || {}, sim.pTuft.v);
    if (wear.p?.cape) out['p.cape'] = { d: bigCape(punch, clock) };
    // Orejas: la que se aleja se esconde y se angosta. En una vuelta entera pasan por delante y por detrás
    const yaw = headYaw(pq);
    const [sinY, cosY] = [Math.sin(yaw / DEG), Math.cos(yaw / DEG)];
    const whole = clamp((Math.abs(yaw) - 32) / 26, 0, 1);
    const ear = (v, dir) => {
      const x = 200 + dir * 110;
      const k = 1 - 0.32 * Math.max(0, dir * sinY) * (1 - whole) - 0.3 * Math.abs(sinY) * whole;
      const to = mix(x - sinY * 20, 200 + dir * 110 * cosY - sinY * 14, whole);
      return { transform: `translate(${n1(to)} ${n1(146 - pq.ty * 7)}) rotate(${n1(v)}) scale(${Math.round(k * 1000) / 1000} 1) translate(${-x} -146)` };
    };
    out['p.earL'] = ear(sim.pEarL.v, -1);
    out['p.earR'] = ear(sim.pEarR.v, 1);
    out['p.earFL'] = { ...out['p.earL'], ...show(sinY > 0.72) };
    out['p.earFR'] = { ...out['p.earR'], ...show(sinY < -0.72) };
    out['p.pads'] = show(cosY > -0.1); // de espaldas no se ve la oreja por dentro
    const crest = whole ? mix(1, Math.sign(cosY || 1) * Math.max(0.45, Math.abs(cosY)), whole) : 1;
    out['p.tuft'] = { transform: `rotate(${n1(sim.pTuft.v + pq.tx * 3)} 200 62)${crest === 1 ? '' : ` translate(200 0) scale(${Math.round(crest * 1000) / 1000} 1) translate(-200 0)`}` };
    if (wear.p?.hat) hatFrame(out, 'p.h', 'p', wear.p.hat, yaw, pq.ty, sim.pTuft.v);
    const brow = (cx, dir) => { const b = onBall(cx - 200, 22, 93, yaw); return { ...show(b.on), transform: `translate(${n1(200 + b.x)} ${n1(88 - pq.br * 12 + pq.ty * 8)}) rotate(${n1(dir * pq.ba * 17)}) scale(${Math.round(mix(1, b.k, 0.8) * 1000) / 1000} 1)` }; };
    const specs = onBall(0, 72, 116, yaw);
    out['p.browL'] = brow(163, -1);
    out['p.browR'] = brow(237, 1);
    out['p.shades'] = { ...show(is('shades') && specs.on), transform: `translate(${n1(pq.sx + specs.x)} ${n1(pq.sy + pq.ty * 10)}) rotate(${n1(pq.sr)} 200 138) translate(200 138) scale(${Math.round(0.84 * specs.k * 1000) / 1000} .84) translate(-200 -150)` };
    const cry = (clock % 1.9) / 1.9;
    out['p.tear'] = { ...show(scene.tear > 0.5), transform: `translate(${n1(-26 + onBall(46, 11, 112, yaw).x - 46)} ${n1(cry * cry * 46)})`, opacity: n1(cry < 0.15 ? cry / 0.15 : cry > 0.8 ? (1 - cry) / 0.2 : 1) };
    out['p.face'] = { ...show(specs.on), transform: `translate(${n1(200 + specs.x - 200 * specs.k)} ${n1(pq.ty * 8)}) scale(${Math.round(specs.k * 1000) / 1000} 1)` };
    out['p.pinch'] = { ...show(pinch > 0.05), transform: place(punch.armR.end, scene.pa) };
    // La mitad de la punta, en su sitio, para recortar la sombra del puño
    const onPen = (x, y) => { const [a, b] = turn(x, y, 64); const [u, v] = turn(a + 4.4, b + 4.5, scene.pa); return pt([punch.armR.end[0] + u, punch.armR.end[1] + v]); };
    out['p.penShape'] = { d: `M${onPen(-11.4, 0)}L${onPen(11.4, 0)}L${onPen(11.4, 32)}L${onPen(0, 59)}L${onPen(-11.4, 32)}Z`, ...show(is('sheet')) };
    out['p.pinchLine'] = { d: `M-10 0L${pt([-9, -23 * pinch])}` };
    out['p.pencil'] = { ...show(is('sheet')), transform: place(punch.armR.end, scene.pa) }; // con ángulo propio: la punta va a la hoja, no a donde gire la mano
    const prop = (name, x, y, a = 0, k = 1) => { out[`s.${name}`] = { ...show(is(name)), transform: place(toWorld(punch.root, pq.x * 0.5 + x, y + scene.py), scene.pr + a, k) }; };
    prop('book', 0, -78, 0, 0.88);
    prop('laptop', 0, -82);
    prop('guitar', 4, -104, 24);
    // Al sujetar un libro o una lámina, la misma manopla se repite por delante del objeto y deja su sombra en él
    for (const s of ['L', 'R']) out[`p.grip${s}`] = { ...root, ...show(holds(s)) };
    // Las medidas del objeto y del peluche, vistas desde Punch, para recortar esas sombras
    back = `rotate(${n1(-punch.root.a)}) translate(${pt([-punch.root.x, -punch.root.y])})`;
    out['p.onBook'] = { ...show(is('book')), transform: `${back} ${out['s.book'].transform}` };
    out['p.onSheet'] = { ...show(is('sheet')), transform: `${back} ${place(toWorld(punch.root, pq.x * 0.6, scene.py))} translate(-14 -92) rotate(-4)` };
    // Lo que lleva en las manos queda derecho aunque gire la muñeca
    out['p.itemR'] = { transform: place(punch.armR.end, scene.pa) };
    out['p.itemL'] = { transform: place(punch.armL.end, scene.pb) };
    out['p.dumbR'] = show(is('dumbbell'));
    out['p.dumbL'] = show(is('dumbbell'));
    out['p.mug'] = show(is('mug'));
    out['p.lens'] = show(is('lens'));
    out['p.bigEye'] = show(scene.big > 0.5);
    out['p.bigPupil'] = { transform: place([pq.ex * 12, -78 + pq.ey * 10]) };
    // Malabares: cada plátano va de una mano a la otra en arco
    for (const i of [0, 1, 2]) {
      const u = (scene.jt + i / 3) % 1;
      const back = u >= 0.5;
      const v = (back ? u - 0.5 : u) * 2;
      // arco ancho, para que pase por los lados de la cara y no por delante
      const c = Math.cos(v * Math.PI);
      const x = (back ? 1 : -1) * Math.sign(c) * Math.sqrt(Math.abs(c)) * 132;
      out[`s.ball${i}`] = { ...show(is('juggle')), transform: place(toWorld(punch.root, pq.x + x, -150 - Math.sin(v * Math.PI) * 268), u * 720 * (back ? -1 : 1)) };
    }
    const f = clamp(scene.pg, 0, 1);
    const tip = Math.cos(f * Math.PI) * 98;
    const lift = Math.sin(f * Math.PI) * 74;
    out['s.page'] = { ...show(f > 0.01 && f < 0.99), d: `M0 -48Q${pt([tip * 0.5, -66 - lift])} ${pt([tip, -58 - lift * 0.8])}L${pt([tip, 22 - lift * 0.8])}Q${pt([tip * 0.5, 14 - lift])} 0 34Z` };
    out['s.sheet'] = { ...show(is('sheet')), transform: place(toWorld(punch.root, pq.x * 0.6, scene.py)) };
    for (const i of [0, 1, 2]) out[`s.tick${i}`] = { 'stroke-dashoffset': n1(44 * (1 - clamp(scene.ck - i, 0, 1))), ...show(scene.ck > i + 0.02) };
  }
  if (withT) {
    out['t.root'] = { transform: place([toy.root.x, toy.root.y], toy.root.a, tq.k) };
    const eyes = limbs(out, 't', TOY, 0.5, toy, clock);
    // El antifaz: huecos del tamaño de cada ojo, con un puente siempre visible sobre la nariz
    const room = clamp((eyes[1].x - eyes[0].x - eyes[0].rx - eyes[1].rx - 2.4) / 2, 0.3, 1.3);
    const holes = eyes.map((e) => ({ ...e, rx: e.rx && e.rx + room, ry: e.ry + 1.3 }));
    if (wear.t?.hat) hatFrame(out, 't.h', 't', wear.t.hat, headYaw(tq), tq.ty, sim.tTuft.v * 0.9, holes);
    out['t.over'] = { transform: out['t.root'].transform };
    out['t.shape'] = { transform: `${back} ${out['t.root'].transform}` };
    // En brazos los pies cuelgan parejos y derechos aunque el cuerpo vaya inclinado
    const level = clamp(tq.c, 0, 1) * (1 - tq.zleg);
    if (level > 0) {
      const [l, r] = [toy.legL.end, toy.legR.end];
      const slope = (toy.root.a * Math.PI) / 180;
      const y = (l[1] + r[1]) / 2;
      const flat = (p, dir, turned) => place([p[0], mix(p[1], y - (dir * (r[0] - l[0]) * Math.tan(slope)) / 2, level)], mix(dir * turned, -toy.root.a, level));
      out['t.footL'] = { transform: flat(l, -1, tq.flr) };
      out['t.footR'] = { transform: flat(r, 1, tq.frr) };
    }
    out['t.skull'] = { transform: `${out['t.head'].transform} translate(0 -36)` };
    out['t.faceL'] = show(tq.zl > 1);
    out['t.faceR'] = show(tq.zr > 1);
    clothes(out, 't', TOY, 0.5, toy, wear.t || {}, sim.tTuft.v);
    if (tq.yw) tq.tw *= Math.cos(tq.yw / DEG);
    const wag = Math.sin(clock * 2.6) * 7 + sim.tTuft.v * 0.6;
    const hang = tq.limp * 26;
    out['t.tail'] = { transform: place([tq.x, tq.y], tq.lean), d: `M${pt([26 * tq.tw, 14])}C${pt([50 * tq.tw, 24])} ${pt([(60 + wag * 0.3) * tq.tw, -2 + hang])} ${pt([(66 + wag * 0.6) * tq.tw, -16 + hang])}S${pt([(82 + wag) * tq.tw, -34 + hang])} ${pt([(92 + wag * 1.5) * tq.tw, -20 + hang * 1.4])}` };
    out['t.ears'] = { transform: place([-Math.sin(headYaw(tq) / DEG) * 9, -tq.ty * 3]) };
    out['t.tuft'] = { transform: `rotate(${n1(sim.tTuft.v)} 0 -42)`, ...show(!is('cap')) }; // el gorro de dormir lo esconde
    out['t.cap'] = show(is('cap'));
    if (is('cap')) hatFrame(out, 't.n', 't', NIGHT, headYaw(tq), tq.ty, sim.tTuft.v);
    const cape = is('cape');
    out['t.cape'] = { ...show(cape), d: cape ? capePath(toy, clock, 1) : '' };
    out['t.collar'] = { ...show(cape), d: cape ? capePath(toy, clock, 0.36) : '' };
    out['t.banana'] = show(is('banana'));
    for (const i of [0, 1, 2]) out[`t.flesh${i}`] = show(Math.round(scene.bite) === i);
    out['t.item'] = { transform: `${place(toy.armR.end, scene.pa)} scale(-1 1)` };
    const spout = turn(57, -14, scene.pa);
    out['t.can'] = show(is('can'));
    for (const i of [0, 1, 2]) {
      const k = ((clock * 1.6 + i / 3) % 1);
      out[`t.drop${i}`] = { ...show(scene.pour > 0.5), transform: `rotate(${n1(scene.pa)}) translate(${n1(-spout[0] - k * 5)} ${n1(spout[1] + 6 + k * k * 54)})`, opacity: n1(1 - k * 0.6) };
    }
    const sway = Math.sin(clock * 1.7) * 10 - sim.tTuft.v * 0.5;
    const hand = toy.armR.end;
    const top = [hand[0] + 14 + sway, hand[1] - 58];
    out['t.string'] = { ...show(is('balloon')), d: `M${pt(hand)}Q${pt([hand[0] - sway * 0.6, hand[1] - 28])} ${pt(top)}` };
    out['t.balloon'] = { ...show(is('balloon')), transform: place([top[0], top[1] - 50], sway * 0.9) };
    out['t.tbook'] = { ...show(is('tbook')), transform: place([tq.x * 0.5, -38 + scene.py], scene.pr) };
    out['s.skate'] = { ...show(is('skate')), transform: place([toy.root.x, scene.py], scene.pr) };
    for (const i of [0, 1]) out[`s.wheel${i}`] = { transform: place([i ? 40 : -40, 14], (clock * 620) % 360) };
    out['s.plant'] = { ...show(is('can')), transform: place([74, 0]) };
    const g = clamp(scene.grow, 0, 1);
    out['s.stem'] = { transform: `translate(0 -30) scale(${n1(0.4 + g * 0.6)} ${Math.round(100 * (0.12 + g * 0.88)) / 100}) rotate(${n1(Math.sin(clock * 2) * 3)})` };
    out['s.flower'] = { transform: place([0, -30 - 62 * (0.12 + g * 0.88)], Math.sin(clock * 2) * 6, 0.05 + 0.95 * clamp((g - 0.6) / 0.4, 0, 1)) };
    // El corazón tiene canto, para que se vea grueso, y las manos asoman por delante agarrando sus orillas
    const { heart } = toy;
    const seen = heart.grab > 0.04 && (!scene.prop || is('heart'));
    if (seen) { tq.zl = Math.min(tq.zl, 1); tq.zr = Math.min(tq.zr, 1); } // los hombros van detrás del corazón
    out['t.heart'] = { ...show(seen), transform: place([heart.x, heart.y], heart.a, heart.k) };
    out['t.heartB'] = { transform: `translate(${n1(-heart.a * 0.28 - bodyYaw(tq) * 0.2)} 5)` };
    for (const [s, near] of [['L', tq.lz], ['R', tq.rz]]) {
      const big = 1 + 0.36 * near;
      const k = Math.max(0.1, heart.k);
      const { end } = toy[`arm${s}`];
      const o = turn(end[0] - heart.x, end[1] - heart.y, -heart.a);
      out[`t.nip${s}`] = { cx: n1(o[0] / k), cy: n1(o[1] / k + 4), rx: n1((14.5 * big) / k), ry: n1((13 * big) / k) };
      out[`t.palm${s}`] = { ...show(seen), transform: place(toy[`arm${s}`].end, heart.a, big) };
    }
  }

  // Sombra en el piso: se encoge y aclara al despegar
  const shade = (sk, w) => {
    const h = clamp(-sk.root.y / 260, 0, 1);
    return { cx: n1(sk.root.x + sk.q.x), rx: n1(w * (1 - h * 0.55)), opacity: Math.round(10 * (1 - h * 0.7)) / 100 };
  };
  if (withP) out['s.shadeP'] = shade(punch, 112);
  if (withT) out['s.shadeT'] = { ...shade(toy, 50), ...show(tq.c < 0.5 && scene.shade > 0.5) };

  for (const i of [0, 1]) {
    const k = ((clock + i * 1.4) % 2.8) / 2.8;
    out[`s.z${i}`] = { transform: place([Math.sin(k * 7 + i) * 7, -k * 62], 0, 0.5 + k * 0.6), opacity: n1(k < 0.2 ? k * 5 : 1 - ((k - 0.2) / 0.8) ** 2) };
  }
  // Notas que suben, vapor de la taza y rayas de velocidad
  for (const i of [0, 1, 2]) {
    const k = (clock * 0.45 + i / 3) % 1;
    out[`s.note${i}`] = { transform: place([Math.sin(k * 6 + i * 2) * 12, -k * 90], Math.sin(k * 6 + i) * 14, 0.7 + k * 0.4), opacity: n1(k < 0.15 ? k / 0.15 : 1 - ((k - 0.15) / 0.85) ** 2) };
    const w = (clock * 1.5 + i * 0.37) % 1;
    out[`s.wind${i}`] = { transform: `translate(${n1(120 - w * 250)} 0)`, opacity: n1(Math.sin(w * Math.PI) * 0.8) };
  }
  const warm = withP ? clamp((punch.armR.end[1] - punch.head[1] - 46) / 26, 0, 1) : 0; // sin vapor delante de la cara
  for (const i of [0, 1]) {
    const k = (clock * 0.6 + i * 0.5) % 1;
    out[`p.steam${i}`] = { transform: `translate(${n1(Math.sin(k * 7 + i * 3) * 5)} ${n1(-k * 34)})`, opacity: n1(Math.sin(k * Math.PI) * 0.8 * warm) };
  }
  out['s.ask'] = { transform: place([0, Math.sin(clock * 3) * 5], Math.sin(clock * 2.2) * 8) };

  // Orden de capas: zl/zr 0 detrás del torso, 1 sobre el torso, 2 sobre la cabeza, 3 sobre el peluche,
  // 5 sobre la cabeza pero detrás del libro o la laptop
  for (const q of [withP && pq, withT && tq]) {
    const s = q ? Math.sin(q.yw / DEG) : 0;
    if (Math.abs(s) > 0.57) { q.zl = s > 0 ? 2 : 0; q.zr = s > 0 ? 0 : 2; } else if (q && Math.cos(q.yw / DEG) < 0) { q.zl = 0; q.zr = 0; }
  }
  const order = [];
  const armsAt = (q, z, l, r) => [...(q.zl === z ? [l] : []), ...(q.zr === z ? [r] : [])];
  // 3: el antebrazo rodea al peluche por delante. 4: el brazo pasa por detrás y solo asoma la mano
  const pArms = (z, only) => {
    if (!withP) return;
    for (const [zz, s] of [[pq.zl, 'L'], [pq.zr, 'R']]) {
      if (!only && (zz === 3 || zz === 4 ? z === 1 : zz === z)) order.push(`p.gArm${s}`);
      if (only ? zz === only : (zz === 4 ? 3 : zz) === z && !(carried && zz === 4)) order.push(`p.gFore${s}`);
    }
  };
  // En un brazo: cuerpo del peluche, antebrazo de Punch y, por delante, el bracito y la cabeza del peluche
  const carried = withP && withT && (pq.zl === 4 || pq.zr === 4);
  const toyAt = (z) => withT && (withP ? tq.z === z : z === 0) && order.push('t.root');
  const away = withP && Math.cos(pq.yw / DEG) < 0; // de espaldas, la capa va por encima
  if (withP && wear.p?.cape && !away) order.push('p.gCape');
  toyAt(0);
  pArms(0);
  if (withP) order.push(...(pq.zleg ? ['p.gTorso', 'p.gLegs'] : ['p.gLegs', 'p.gTorso']));
  pArms(1);
  toyAt(1);
  if (withP) order.push('p.gHead');
  if (away && wear.p?.cape) order.push('p.gCape');
  pArms(5);
  if (withP) order.push('s.book', 's.laptop', 's.sheet', 's.guitar', 'p.gripL', 'p.gripR');
  pArms(2);
  toyAt(2);
  if (carried) pArms(3, 4);
  if (withT) order.push('t.over');
  pArms(3);
  // Con bufanda, el bracito que está abajo va debajo de ella
  if (withT && wear.t?.neck?.[0] === 'scarf') for (const [z, arm] of [['zl', toy.armL], ['zr', toy.armR]]) if (tq[z] === 2 && arm.end[1] > toy.chest.p[1] - 6) tq[z] = 1;
  const tArms = (z) => armsAt(tq, z, 't.gArmL', 't.gArmR');
  const full = withT ? ['t.gCape', ...tArms(0), ...(tq.zleg ? ['t.gTorso', 't.gLegs'] : ['t.gLegs', 't.gTorso']), ...tArms(1), ...(wear.t?.neck?.[0] === 'scarf' ? ['t.gNeck'] : []), 't.gHead', 't.heart', 't.palmL', 't.palmR', 't.tbook', ...tArms(2)] : [];
  const near = pq.zl === 4 ? 't.gArmL' : 't.gArmR';
  const up = (k) => carried && tq.z === 2 && ((k === near && (k === 't.gArmL' ? tq.zl : tq.zr) > 0) || full.indexOf(k) >= full.indexOf('t.gHead'));
  return { out, order, toyOrder: full.filter((k) => !up(k)), overOrder: full.filter(up) };
}

// ---------- Plantilla ----------
const HEART = 'M0 -20C-12 -46 -46 -38 -42 -8C-39 16 -14 26 0 42C14 26 39 16 42 -8C46 -38 12 -46 0 -20Z';
const SHADE = { gown: '#1F2A4E' }; // sombra de los trajes cuyo segundo color es un adorno
export function markup({ out, order, toyOrder, overOrder }, uid, extra = '', wear = {}) {
  const worn = { p: wear.p || {}, t: wear.t || {} };
  const attrs = (k) => Object.entries(out[k] || {}).map(([a, v]) => ` ${a}="${v}"`).join('');
  const N = (tag, k, more = '', inner = '') => `<${tag} data-k="${k}" ${more}${attrs(k)}>${inner}</${tag}>`;
  const G = (k, inner) => N('g', k, '', inner);

  const eyes = (id, white) => ['L', 'R'].map((s) => {
    const H = HEADS[id];
    const [hx, hy, hr] = H.hl;
    return `<clipPath id="${uid}${id}${s}">${N('ellipse', `${id}.clip${s}`)}</clipPath>
      ${G(`${id}.eye${s}`, `${N('ellipse', `${id}.ball${s}`, `fill="${white}"`)}<g clip-path="url(#${uid}${id}${s})">${G(`${id}.pupil${s}`, `
        <rect x="${-H.pr[0]}" y="${-H.pr[1]}" width="${H.pr[0] * 2}" height="${H.pr[1] * 2}" rx="${H.pr[0]}" fill="${C.ink}"/>${G(`${id}.spark${s}`, el(hx, hy, hr, hr, C.white))}${G(`${id}.star${s}`, star(0, -1, H.pr[0] * 0.8, C.white))}`)}${N('path', `${id}.lid${s}`, `fill="${id === 'p' ? C.skinDark : C.creamDark}"`)}${N('path', `${id}.lash${s}`, pen(C.ink, id === 'p' ? 7 : 3))}</g>`)}
      ${G(`${id}.love${s}`, `${el(0, 0, 39, 42, white)}${path('M0 -14C-9 -34 -37 -28 -34 -5C-31 14 -12 22 0 36C12 22 31 14 34 -5C37 -28 9 -34 0 -14Z', C.red)}${line('M-22 -9Q-21 -17 -14 -18', C.white, 5, 'opacity=".8"')}`)}${G(`${id}.whirl${s}`, `${el(0, 0, 39, 39, white)}${line('M0 0C6 -8 16 0 10 9C3 19 -15 15 -17 1C-19 -17 4 -27 19 -16C34 -4 30 22 8 29', C.ink, 6.5)}`)}
      ${N('path', `${id}.arc${s}`, pen(C.ink, id === 'p' ? 10.5 : 5))}`;
  }).join('');
  const mouthArt = (id) => {
    const u = HEADS[id].mouth[3];
    return `<clipPath id="${uid}${id}m">${N('path', `${id}.mclip`)}</clipPath>
      ${N('path', `${id}.mouth`, `fill="${C.lip}"`)}
      <g clip-path="url(#${uid}${id}m)">${G(`${id}.tongue`, el(0, 16 * u, 21 * u, 16 * u, C.tongue))}</g>
      ${N('path', `${id}.lip`, `fill="none" stroke="${C.lip}" stroke-linecap="round" stroke-linejoin="round"`)}`;
  };

  const pencil = `<g transform="translate(4.4 4.5) rotate(64)"><rect x="-11" y="-60" width="22" height="92" fill="${C.gold}"/><rect x="-11" y="-60" width="8" height="92" fill="${C.goldDark}"/><rect x="-11" y="-71" width="22" height="12" fill="${C.line}"/>${path('M-11 -71V-76Q-11 -88 0 -88Q11 -88 11 -76V-71Z', C.pink)}${path('M-11 32H11L0 58Z', C.wood)}${path('M-5 46H5L0 58Z', C.ink)}</g>`;
  const lens = `${el(0, -78, 46, 46, '#DDF4FF', 'opacity=".55"')}${G('p.bigEye', `${el(0, -78, 43, 43, C.white)}${G('p.bigPupil', el(0, 0, 27, 29, C.ink) + el(9, -11, 9, 10, C.white) + el(-9, 12, 4.5, 4.5, C.white))}`)}<circle cx="0" cy="-78" r="46" fill="none" stroke="#5B7C99" stroke-width="10"/>${line('M-26 -98Q-18 -112 -4 -114', C.white, 6, 'opacity=".85"')}${ART.lens}`;
  const steam = [0, 1].map((i) => `<g transform="translate(${-50 + i * 20} -48)">${N('path', `p.steam${i}`, `d="M0 0q-7 -9 0 -18t0 -18" ${pen('#B9C9D6', 6)}`)}</g>`).join('');
  const held = G('p.mug', steam + ART.mug) + G('p.lens', lens);
  // Una sola silueta por pieza: la ropa y las sombras se recortan con ella, no se dibujan encima ni corridas
  const suit = worn.p.shirt;
  const cloth = suit ? suit[1] : C.fur;
  const clothDark = suit ? SHADE[suit[0]] || suit[2] : C.furDark;
  const id = (k) => `${uid}-${k}`;
  const use = (k, more = '') => `<use href="#${id(k)}" ${more}/>`;
  const clip = (k, shapes, inner) => `<clipPath id="${id(k)}">${shapes}</clipPath><g clip-path="url(#${id(k)})">${inner}</g>`;
  const inside = (k, inner) => `<g clip-path="url(#${id(k)})">${inner}</g>`;
  // De la orilla del traje para abajo
  const dressed = (inner) => (suit ? inside('neck', inner) : '');
  const clothed = () => (suit ? `<clipPath id="${id('neck')}">${N('path', 'p.shirt')}</clipPath>` : '');
  const neck = (id) => {
    const w = worn[id].neck;
    if (!w) return '';
    const art = neckArt[w[0]](w[1], w[2], id);
    return G(`${id}.neck`, `${id === 'p' && w[0] === 'bow' ? '<g transform="translate(0 8) scale(1.25)">' : '<g>'}${art.tail ? G(`${id}.ends`, art.tail) : ''}${art.body}${G(`${id}.knot`, art.knot)}</g>`);
  };
  const hat = (id) => { const art = worn[id].hat ? hatMarkup(`${id}.h`, id, worn[id].hat, N) : ''; return id === 'p' && art ? `<g transform="translate(200 85) scale(.9) translate(-200 -92)">${art}</g>` : art; };
  const tuft = (id, art) => (coversTuft(worn[id].hat) ? '' : art);
  // Sombra de un brazo sobre lo que ya está pintado: el cuerpo, la cara y el otro brazo
  const other = (s) => (s === 'L' ? 'R' : 'L');
  const upper = (s) => G(`p.gArm${s}`, clip(`on${s}`, use('pbase') + use(`arm${other(s)}`), N('path', `p.rim${s}`, `id="${id(`rim${s}`)}" fill="${C.furDark}"`) + dressed(`<g fill="${clothDark}">${N('path', `p.rim${s}`)}</g>`))
    + N('path', `p.web${s}`, `fill="${C.fur}"`) + dressed(N('path', `p.web${s}`, `fill="${cloth}"`))
    + N('path', `p.arm${s}`, `id="${id(`arm${s}`)}" fill="${cloth}"`) + clip(`in${s}`, use(`arm${s}`), N('path', `p.dim${s}`, `fill="${clothDark}"`)));
  // El puño rodea el lápiz: su sombra también cae sobre él
  const grasp = inside('onR', clip('pen', N('path', 'p.penShape'), N('path', 'p.nearR', `fill="${C.furDark}"`) + dressed(N('path', 'p.nearR', `fill="${clothDark}"`))));
  const arm = (s) => G(`p.gFore${s}`, G(`p.touch${s}`, (out['t.root'] ? clip(`toy${s}`, N('use', 't.shape', `href="#${id('tbase')}"`), N('path', `p.near${s}`, `fill="${C.plushDark}"`)) + clip(`tum${s}`, N('use', 't.shape', `href="#${id('tbelly')}"`), N('path', `p.near${s}`, `fill="${C.creamDark}"`)) : '') + clip(`ov${s}`, use(`fore${other(s)}`), N('path', `p.near${s}`, `fill="${clothDark}"`)))
    + (s === 'R' ? G('p.pencil', pencil) + grasp : '')
    + N('path', `p.fore${s}`, `id="${id(`fore${s}`)}" fill="${cloth}"`) + clip(`fo${s}`, use(`fore${s}`), N('path', `p.dim${s}`, `fill="${clothDark}"`))
    + G(`p.item${s}`, G(`p.dumb${s}`, ART.dumbbell) + (s === 'R' ? held : '')) + mitten(s) + (s === 'R' ? G('p.pinch', `<g transform="translate(4.4 4.5) rotate(64)">${N('path', 'p.pinchLine', pen(C.fur, 15))}</g>`) : ''));
  const mitten = (s, front = '') => N('path', `p.mitt${s}`, `${front ? '' : `id="${id(`mitt${s}`)}"`} fill="${C.fur}" ${suit ? `stroke="${C.fur}"` : ''}`) + clip(`mi${s}${front}`, use(`mitt${s}`), N('path', `p.dim${s}`, `fill="${C.furDark}"`));
  const grip = (s) => G(`p.grip${s}`, clip(`bk${s}`, N('path', 'p.onBook', `d="${BOOK}"`), N('path', `p.nip${s}`, `fill="${C.greenDark}"`))
    + (s === 'L' ? clip('sheet', N('rect', 'p.onSheet', 'x="-66" y="-70" width="132" height="142" rx="10"'), N('path', 'p.nipL', `fill="${C.line}"`)) : '') + mitten(s, 'g'));
  const foot = (d, w, h, c) => `<rect x="${n1(d * w * 0.1 - w / 2)}" y="${n1(16 * (h / 23) - h)}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
  const leg = (s) => G(`p.foot${s}`, foot(s === 'L' ? -1 : 1, 58, 23, C.fur));
  const toyArm = (s) => `<g data-k="t.gArm${s}">${G(`t.face${s}`, clip(`tf${s}`, N('ellipse', 't.skull', 'rx="53" ry="47"'), N('path', `t.rim${s}`, `fill="${C.plushDark}"`)))}${N('path', `t.web${s}`, `fill="${C.plush}"`)}${s === 'R' ? toyCan : ''}${N('path', `t.arm${s}`, `fill="${C.plush}"`)}${s === 'R' ? `${toyHeld}${G('t.handR', G('t.banana', banana + el(0, 1, 11.6, 11.4, C.plush)))}` : ''}</g>`;
  const toyHeld = `${N('path', 't.string', pen('#9AA7B4', 2.4))}${G('t.balloon', `<g transform="scale(.9)">${ART.balloon}</g>`)}`;
  // La regadera va detrás del brazo: la mano se ve cerrada sobre el asa
  const toyCan = `${G('t.item', G('t.can', `<g transform="translate(11 27)">${[0, 1, 2].map((i) => N('path', `t.drop${i}`, `d="M0 -8C5 -1 6 2 6 5A6 6 0 0 1 -6 5C-6 2 -5 -1 0 -8Z" fill="${C.tear}"`)).join('') + ART.can}</g>`))}`;
  const toyLeg = (s) => G(`t.foot${s}`, foot(s === 'L' ? -1 : 1, 31, 13, C.plush));
  const banana = `<g transform="translate(0 6) rotate(96)">
    ${G('t.flesh0', path('M-11 0C-14 -24 -10 -44 0 -54C10 -44 14 -24 11 0Z', '#FFEFB5'))}${G('t.flesh1', path('M-11 0L-12 -22Q-7 -15 -2 -23Q3 -15 7 -24L12 -20L11 0Z', '#FFEFB5'))}${G('t.flesh2', path('M-11 0L-11 -6Q-6 0 -1 -7Q4 0 11 -5V0Z', '#FFEFB5'))}
    ${path('M-11 -8C-22 -8 -32 2 -32 12C-24 10 -16 10 -10 14L-7 30C-5 38 5 38 7 30L10 14C16 10 24 10 32 12C32 2 22 -8 11 -8C6 -2 -6 -2 -11 -8Z', C.gold)}${path('M-5 32C-4 40 4 40 5 32Z', C.ink)}</g>`;

  const blush = G('t.blush', el(-33, 12, 8, 5.5, C.red, 'opacity=".45"') + el(33, 12, 8, 5.5, C.red, 'opacity=".45"'));
  const masked = worn.t.hat?.[0] === 'mask'; // el antifaz va debajo de los ojos y de la nariz
  const parts = {
    'p.gArmL': () => upper('L'),
    'p.gArmR': () => upper('R'),
    'p.gCape': () => G('p.gCape', worn.p.cape ? N('path', 'p.cape', `fill="${worn.p.cape[0]}"`) : ''),
    'p.gForeL': () => arm('L'),
    'p.gForeR': () => arm('R'),
    'p.gripL': () => grip('L'),
    'p.gripR': () => grip('R'),
    'p.gLegs': () => G('p.gLegs', leg('L') + leg('R')),
    'p.gTorso': () => G('p.gTorso', G('p.headB', `<g transform="translate(-200 -240)">${G('p.earL', el(90, 146, 35, 35, C.fur) + G('p.pads', el(90, 146, 21, 22, C.skin)))}${G('p.earR', el(310, 146, 35, 35, C.fur) + G('p.pads', el(310, 146, 21, 22, C.skin)))}</g>`) + N('path', 'p.base', `id="${id('pbase')}" fill="${C.fur}"`) + N('path', 'p.belly', `fill="${C.furLight}"`) + clothed()
      + clip('body', use('pbase'), dressed(N('path', 'p.shirt', `fill="${cloth}"`)) + N('path', 'p.under', `fill="${clothDark}"`)) + (suit ? G('p.chest', chestArt[suit[0]](suit[1], suit[2])) : '') + neck('p')),
    'p.gHead': () => G('p.gHead', G('p.head', `<g transform="translate(-200 -240)">
      ${tuft('p', G('p.tuft', path('M176 66C170 44 162 28 160 18A13 13 0 0 1 185 10C190 22 194 30 197 36C202 18 214 2 228 -8A14 14 0 0 1 246 13C238 20 232 27 229 33C238 28 248 27 256 29A12 12 0 0 1 254 53C242 53 234 58 230 68Z', C.fur)))}
      ${G('p.chin', G('p.jawS', el(200, 215, 62, 41, C.furDark)))}
      ${G('p.mask', path('M163 82C181 82 194 91 200 101C206 91 219 82 237 82C267 82 290 107 290 139C290 173 266 197 238 197H162C134 197 110 173 110 139C110 107 133 82 163 82Z', C.skin))}
      ${eyes('p', C.white)}
      ${G('p.browL', line('M-17 4Q0 -7 17 1', C.ink, 14))}${G('p.browR', line('M17 4Q0 -7 -17 1', C.ink, 14))}${hat('p')}${G('p.earFL', el(90, 146, 35, 35, C.fur) + el(90, 146, 21, 22, C.skin))}${G('p.earFR', el(310, 146, 35, 35, C.fur) + el(310, 146, 21, 22, C.skin))}
      ${G('p.nose', G('p.jaw', el(200, 205, 60, 40, C.muzzle)) + el(200, 176, 25, 17, C.muzzle))}${G('p.nostrils', `<ellipse cx="191" cy="176" rx="5" ry="6.5" fill="${C.skinDark}" transform="rotate(-18 191 176)"/><ellipse cx="209" cy="176" rx="5" ry="6.5" fill="${C.skinDark}" transform="rotate(18 209 176)"/>`)}
      ${G('p.blush', el(134, 178, 17, 11, C.red, 'opacity=".42"') + el(266, 178, 17, 11, C.red, 'opacity=".42"'))}
      ${mouthArt('p')}${G('p.lick', path('M-15 0H15V20A15 15 0 0 1 -15 20Z', C.red) + line('M0 4V18', C.redDark, 4))}
      ${G('p.tear', path('M272 160C282 174 284 180 284 186A11 11 0 0 1 262 186C262 180 265 172 272 160Z', C.tear))}
      ${worn.p.face ? G('p.face', faceArt[worn.p.face]) : ''}${G('p.shades', path('M84 116H316V130H84Z', C.ink) + path('M94 118H192Q196 180 146 184Q96 182 94 118ZM208 118H306Q304 182 254 184Q204 180 208 118Z', C.ink, `stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"`) + path('M112 130H136L118 164Q109 148 112 130ZM226 130H250L232 164Q223 148 226 130Z', C.white, 'opacity=".32"'))}
    </g>`)),
    's.book': () => G('s.book', `${path(BOOK, C.greenDark)}
      ${path('M0 30C-28 10 -70 10 -98 20V-62C-70 -72 -28 -72 0 -52C28 -72 70 -72 98 -62V20C70 10 28 10 0 30Z', C.white)}${line('M0 -50V28', C.line, 4)}
      ${N('path', 's.page', `fill="#F3F6F9" stroke="${C.line}" stroke-width="3" stroke-linejoin="round"`)}
      ${path('M0 42C-30 20 -74 20 -106 32V-44C-74 -56 -30 -54 0 -32C30 -54 74 -56 106 -44V32C74 20 30 20 0 42Z', C.green)}
      ${line('M0 -32V42', C.greenDark, 5)}${star(53, -10, 19, C.gold)}${line('M-84 -20Q-58 -25 -34 -18M-84 0Q-60 -4 -44 0', C.white, 8, 'opacity=".55"')}`),
    's.laptop': () => G('s.laptop', ART.laptop),
    's.guitar': () => G('s.guitar', ART.guitar),
    't.tbook': () => G('t.tbook', ART.toyBook + toyGrip(-46, 1) + toyGrip(46, -1)),
    's.sheet': () => G('s.sheet', `<g transform="translate(-14 -92) rotate(-4)"><rect x="-66" y="-66" width="132" height="142" rx="10" fill="#C9D3DC"/><rect x="-66" y="-70" width="132" height="142" rx="10" fill="#fff" stroke="${C.line}" stroke-width="3"/><rect x="-24" y="-80" width="48" height="18" rx="6" fill="${C.blue}"/>
      ${[0, 1, 2].map((i) => { const y = -44 + i * 37; return `<rect x="-52" y="${y}" width="26" height="26" rx="7" fill="#F1F5F8" stroke="${C.line}" stroke-width="3"/>${line(`M-12 ${y + 8}H48M-12 ${y + 20}H26`, C.line, 6)}${N('path', `s.tick${i}`, `d="M-47 ${y + 12}l8 9 17 -20" stroke-dasharray="44" ${pen(C.green, 8)}`)}`; }).join('')}</g>`),
    't.root': () => G('t.root', toyOrder.map((k) => parts[k]()).join('')),
    't.over': () => G('t.over', overOrder.map((k) => parts[k]()).join('')),
    't.gCape': () => `<g data-k="t.gCape">${N('path', 't.cape', `fill="${C.red}"`)}${N('path', 't.collar', `fill="${C.redDark}"`)}</g>`,
    't.gArmL': () => toyArm('L'),
    't.gArmR': () => toyArm('R'),
    't.gLegs': () => `<g data-k="t.gLegs">${toyLeg('L')}${toyLeg('R')}</g>`,
    't.gTorso': () => `<g data-k="t.gTorso">${N('path', 't.tail', pen(C.plush, 12))}${N('path', 't.base', `id="${id('tbase')}" fill="${C.plush}"`)}${N('path', 't.belly', `id="${id('tbelly')}" fill="${C.cream}"`)}${clip('tin', use('tbase'), ['under', 'rimL', 'rimR'].map((k) => N('path', `t.${k}`, `fill="${C.plushDark}"`)).join(''))}${worn.t.neck?.[0] === 'scarf' ? '' : neck('t')}</g>`,
    't.gNeck': () => `<g data-k="t.gNeck">${neck('t')}</g>`, // la bufanda abriga también los hombros
    't.heart': () => G('t.heart', N('path', 't.heartB', `d="${HEART}" fill="${C.redDark}"`) + path(HEART, C.red) + clip('nip', path(HEART, C.red), ['L', 'R'].map((k) => N('ellipse', `t.nip${k}`, `fill="${C.redDark}"`)).join('')) + line('M-28 -14Q-27 -24 -19 -26', C.white, 6, 'opacity=".75"')),
    't.palmL': () => G('t.palmL', el(1.5, 0, 13, 11.6, C.plush)),
    't.palmR': () => G('t.palmR', el(-1.5, 0, 13, 11.6, C.plush)),
    't.gHead': () => `<g data-k="t.gHead">${G('t.head', `<g transform="translate(0 -36)">
      ${G('t.ears', [-1, 1].map((d) => el(d * 52, 0, 17, 17, C.plush) + el(d * 52, 0, 10, 10.5, C.cream)).join(''))}
      ${tuft('t', G('t.tuft', path('M-20 -38C-26 -56 -10 -71 7 -72A4 4 0 0 1 10 -65C9 -60 12 -59 16 -57C23 -53 26 -46 24 -38Z', C.plush)))}
      ${el(0, 5, 47, 45, C.plushDark)}${el(0, 0, 53, 47, C.plush)}
      ${G('t.mask', path('M-19 -33C-10 -33 -3 -28 0 -22C3 -28 10 -33 19 -33C34 -33 44 -21 44 -6C44 10 34 21 20 21H-20C-34 21 -44 10 -44 -6C-44 -21 -34 -33 -19 -33Z', C.cream))}${masked ? blush + hat('t') : ''}
      ${G('t.nose', G('t.jaw', el(0, 21, 29, 19, C.creamLight)) + el(0, 8, 12, 8, C.creamLight))}
      ${eyes('t', C.white)}${G('t.nostrils', el(-4, 8.5, 2.3, 3, C.creamDark) + el(4, 8.5, 2.3, 3, C.creamDark))}${masked ? '' : blush}${mouthArt('t')}${G('t.lick', path('M-15 0H15V20A15 15 0 0 1 -15 20Z', C.red) + line('M0 4V18', C.redDark, 4))}
      ${masked ? '' : hat('t')}${G('t.cap', hatMarkup('t.n', 't', NIGHT, N))}
    </g>`)}</g>`
  };
  const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
  const zeta = (i) => G(`s.z${i}`, line('M-12 -15h24l-24 30h24', C.blue, 8));
  const note = (i) => G(`s.note${i}`, i % 2 ? line('M0 0V-30L22 -36V-6', [C.blue, C.green, C.gold][i], 5) + el(-6, 1, 8, 6, C.green) + el(16, -5, 8, 6, C.green) : line('M0 0V-32Q14 -28 14 -14', i ? C.gold : C.blue, 5) + el(-6, 1, 8, 6.5, i ? C.gold : C.blue));
  // Efectos pegados a la cabeza: los coloca effects(). x, y desde el centro del cuello, s es el tamaño
  const T = extra.endsWith('T');
  const near = (list, art) => list.map(([x, y, s = 1], i) => at(x * (T ? 0.6 : 1), y * (T ? 0.5 : 1), s * (T ? 0.52 : 1), G(`s.fx${i}`, art(i)))).join('');
  const heart = (c, s = 1) => path('M0 -8C-5 -19 -21 -16 -19 -3C-17 8 -7 13 0 20C7 13 17 8 19 -3C21 -16 5 -19 0 -8Z', c, `transform="scale(${s})"`);
  const twinkle = (c) => path('M0 -17Q2 -2 17 0Q2 2 0 17Q-2 2 -17 0Q-2 -2 0 -17Z', c);
  const TINT = [C.blue, C.gold, C.green, C.pink, '#CE82FF', C.red];
  const effect = {
    hearts: () => near([[-128, -70], [122, -96, 1.15], [142, -30, 0.8], [-104, -140, 0.75]], (i) => heart(i % 2 ? C.pink : C.red)),
    orbit: () => near([0, 1, 2, 3].map(() => [0, -168]), (i) => star(0, 0, 14, i % 2 ? C.blue : C.gold)),
    spark: () => near([[-138, -110, 1.2], [134, -132, 1.4], [150, -40], [-146, -20, 0.9], [96, -186]], (i) => twinkle(i % 2 ? C.blue : C.gold)),
    conf: () => near(Array.from({ length: 12 }, () => [0, 0]), (i) => (i % 3 ? `<rect x="-10" y="-7" width="20" height="14" rx="3" fill="${TINT[i % 6]}"/>` : el(0, 0, 8, 8, TINT[i % 6]))),
    bang: () => near([[116, -150, 1.2]], () => line('M0 -26L0 4', C.red, 13) + el(0, 24, 7.5, 7.5, C.red)),
    bulb: () => `<g transform="translate(${T ? 68 : 112} ${T ? -74 : -170}) scale(${T ? 0.5 : 1})">${G('s.fx0', `${G('s.fx1', line('M0 -46V-58M-34 -30L-44 -39M34 -30L44 -39M-44 2H-57M44 2H57', C.gold, 6))}${path('M0 -34C20 -34 31 -19 31 -3C31 12 19 17 16 30H-16C-19 17 -31 12 -31 -3C-31 -19 -20 -34 0 -34Z', C.gold)}${line('M-16 -12Q-12 -21 -3 -22', C.white, 6, 'opacity=".8"')}${line('M-7 26V10L0 16L7 10V26', C.goldDark, 4)}<rect x="-14" y="30" width="28" height="18" rx="6" fill="#8F9DAB"/>${line('M-13 39H13', '#6B7885', 3)}`)}</g>`,
    dots: () => near([[96, -140], [126, -158, 1.2], [160, -172, 1.45]], () => el(0, 0, 8.5, 8.5, C.blue)),
    sweat: () => near([[-104, -140], [104, -140]], () => path('M0 -16C8 -4 11 2 11 7A11 11 0 0 1 -11 7C-11 2 -8 -4 0 -16Z', C.tear)),
    ask: () => near([[118, -160, 1.3]], () => line('M-11 -10Q-9 -26 5 -24Q19 -20 13 -6Q5 2 5 12', C.blue, 8) + el(5, 27, 5, 5, C.blue)),
    kiss: () => near([[52, -40, 1.5]], () => heart(C.red) + line('M-12 -5Q-11 -10 -7 -11', C.white, 3.5, 'opacity=".8"')),
    achu: () => near([0, 1, 2, 3, 4].map(() => [0, -14]), () => el(0, 0, 24, 21, '#C4E8FA') + el(-14, 6, 14, 13, '#C4E8FA') + el(15, 5, 15, 13, '#C4E8FA'))
  };
  const extras = {
    zPunch: () => at(122, -330, 1.15, zeta(0)) + at(152, -336, 0.8, zeta(1)),
    zToy: () => at(54, -186, 0.6, zeta(0)) + at(72, -190, 0.42, zeta(1)),
    notesP: () => [[-150, -300], [140, -330], [160, -230]].map(([x, y], i) => at(x, y, 1.3, note(i))).join(''),
    notesT: () => [[-70, -120], [66, -150], [78, -90]].map(([x, y], i) => at(x, y, 0.8, note(i))).join(''),
    wind: () => [-30, -78, -124].map((y, i) => at(0, y, 1, N('path', `s.wind${i}`, `d="M0 0h${34 + i * 12}" ${pen('#B9D9EE', 6)}`))).join(''),
    ask: () => at(74, -176, 1, G('s.ask', line('M-11 -10Q-9 -26 5 -24Q19 -20 13 -6Q5 2 5 12', C.blue, 8) + el(5, 27, 5, 5, C.blue)))
  };
  return `${out['s.shadeP'] ? N('ellipse', 's.shadeP', 'cy="0" ry="10" fill="#000"') : ''}${out['s.shadeT'] ? N('ellipse', 's.shadeT', 'cy="0" ry="6" fill="#000"') : ''}
    ${out['s.skate'] ? G('s.skate', `${G('s.wheel0', ART.wheel)}${G('s.wheel1', ART.wheel)}${ART.deck}`) : ''}
    ${extra === 'wind' ? extras.wind() : ''}<g data-k="cast">${order.map((k) => parts[k]()).join('')}</g>${out['s.ball0'] ? [0, 1, 2].map((i) => G(`s.ball${i}`, ART.banana)).join('') : ''}${out['s.plant'] ? G('s.plant', `${G('s.stem', `${line('M0 0V-60', C.greenDark, 6)}${path('M0 -14C-22 -18 -28 -32 -28 -38C-12 -38 -2 -30 0 -14ZM0 -28C20 -30 26 -42 26 -50C12 -50 2 -42 0 -28Z', C.green)}`)}${G('s.flower', `${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="-14" rx="9" ry="12" fill="${C.pink}" transform="rotate(${i * 72})"/>`).join('')}${el(0, 0, 8, 8, C.gold)}`)}${ART.pot}`) : ''}${extra === 'wind' ? '' : out['s.fx'] ? G('s.fx', effect[extra.slice(0, -1)]?.() || '') : extras[extra]?.() || ''}`.replace(/\n\s*/g, '');
}
