// Dibujo de la mascota. paint(): esqueleto → atributos SVG por cuadro. markup(): plantilla SVG inicial.
import { PUNCH, TOY, PROP, clamp, mix, mix2, turn, toWorld } from './rig.js';
import { C, n1, pt, el, path, pen, line, star } from './svg.js';
import { hatArt, faceArt, neckArt, chestArt, coversTuft } from './wear.js';
import { ART, gripHand, toyGrip } from './props.js';

const DEG = 180 / Math.PI;
const place = (p, a = 0, k = 1) => `translate(${pt(p)})${a ? ` rotate(${n1(a)})` : ''}${k !== 1 ? ` scale(${Math.round(k * 1000) / 1000})` : ''}`;
const show = (v) => ({ display: v ? 'inline' : 'none' });

// Brazo o pierna con grosor que se afina, doblado con suavidad en la articulación.
// half: solo del codo a la mano, para que el antebrazo pase por delante de lo que abraza.
function tube({ start: s, mid: m, end: e }, [w0, w1], half = false) {
  const a = mix2(s, m, 0.5);
  const b = mix2(m, e, 0.5);
  const c = half ? [] : [s];
  for (let i = half ? 4 : 0; i <= 8; i += 1) {
    const u = i / 8;
    c.push([(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * m[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * m[1] + u * u * b[1]]);
  }
  c.push(e);
  if (half) w0 = mix(w0, w1, 0.5);
  const left = [];
  const right = [];
  c.forEach((q, i) => {
    const p0 = c[Math.max(0, i - 1)];
    const p1 = c[Math.min(c.length - 1, i + 1)];
    const d = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1;
    const w = mix(w0, w1, i / (c.length - 1)) / 2;
    const nx = (-(p1[1] - p0[1]) / d) * w;
    const ny = ((p1[0] - p0[0]) / d) * w;
    left.push([q[0] + nx, q[1] + ny]);
    right.unshift([q[0] - nx, q[1] - ny]);
  });
  // Codo redondo aunque la extremidad se pliegue del todo
  const r = n1(mix(w0, w1, half ? 0 : 0.5) / 2);
  const k = half ? c[0] : c[5];
  const elbow = `M${pt([k[0] - r, k[1]])}a${r} ${r} 0 0 0 ${2 * r} 0a${r} ${r} 0 0 0 ${-2 * r} 0Z`;
  return `${elbow}M${left.map(pt).join('L')}A${n1(w1 / 2)} ${n1(w1 / 2)} 0 0 0 ${pt(right[0])}L${right.slice(1).map(pt).join('L')}A${n1(w0 / 2)} ${n1(w0 / 2)} 0 0 0 ${pt(left[0])}Z`;
}

const smooth = (P) => {
  const n = P.length;
  let d = `M${pt(P[0])}`;
  for (let i = 0; i < n; i += 1) {
    const [a, b, c, e] = [P[(i - 1 + n) % n], P[i], P[(i + 1) % n], P[(i + 2) % n]];
    d += `C${pt([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${pt([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${pt(c)}`;
  }
  return `${d}Z`;
};

// Silueta del torso: anchos a lo largo de la columna, así el cuerpo se curva de verdad.
const TORSO = [[-0.31, 26], [-0.25, 46], [-0.08, 66], [0.15, 76], [0.4, 75], [0.65, 66], [0.9, 54], [1.08, 40]];
// La ropa sigue la misma silueta, un poco más ancha
const SHIRT = [[-0.02, 74], [0.15, 79.5], [0.4, 78.5], [0.65, 69.5], [0.9, 57.5], [1.08, 43]];
const STRIPES = [[0.1, 0.22], [0.36, 0.48], [0.62, 0.74]];
const shirtWidth = (t) => { let i = 0; while (SHIRT[i + 1][0] < t) i += 1; const [a, b] = [SHIRT[i], SHIRT[i + 1]]; return mix(a[1], b[1], (t - a[0]) / (b[0] - a[0])); };
const BELLY = [[-0.14, 22], [0, 40], [0.2, 50], [0.42, 48], [0.62, 37], [0.78, 18]];
function hull(sp, profile, k, shift = 0) {
  const left = [];
  const right = [];
  for (const [t, w] of profile) {
    const { p, a } = sp.at(t);
    const l = turn(-w * k * sp.fat + shift, 0, a);
    const r = turn(w * k * sp.fat + shift, 0, a);
    left.push([p[0] + l[0], p[1] + l[1]]);
    right.unshift([p[0] + r[0], p[1] + r[1]]);
  }
  return smooth([...left, ...right]);
}

// Tres dedos y pulgar que se abren y se cierran
function fingers(open, side) {
  let d = '';
  for (const i of [-1, 0, 1]) {
    const [x, y] = turn(0, 15 + 13 * open + (i ? 0 : 3), -i * (10 + 18 * open));
    d += `M${pt([i * 8, 8])}L${pt([x + i * 6, y])}`;
  }
  const [x, y] = turn(0, 15 + 9 * open, side * (62 + 22 * open));
  return `${d}M${pt([-side * 6, 4])}L${pt([x, y + 2])}`;
}
const handAngle = (arm, extra) => Math.atan2(arm.end[1] - arm.mid[1], arm.end[0] - arm.mid[0]) * DEG - 90 + extra;

// Boca paramétrica: ancho, sonrisa y apertura en una sola forma
function mouth(cx, cy, w, smile, open, unit) {
  const y0 = cy - smile * 5 * unit;
  const up = cy + smile * 13 * unit * (1 - 0.55 * Math.min(1, open * 2));
  const low = y0 + ((up - y0) * 2) / 3 + open * 46 * unit;
  const hx = w * (1 / 3 + 0.6 * Math.min(1, open * 1.6));
  return `M${pt([cx - w, y0])}Q${pt([cx, up])} ${pt([cx + w, y0])}C${pt([cx + hx, low])} ${pt([cx - hx, low])} ${pt([cx - w, y0])}Z`;
}
// Medidas de cada cara. par y mpar: cuánto se corren ojos y boca al girar la cabeza.
const HEADS = {
  p: { eye: [147, 253, 146], rx: 39, ry: 42, inner: 5, pr: [25, 28], look: [12, 12], par: 17, arc: [28, 25], hl: [9, -11, 9.5, -9, 12, 4.5], mouth: [200, 216, 27, 1], mpar: 22 },
  t: { eye: [-18, 18, -9], rx: 18, ry: 18, inner: 1, pr: [11, 12], look: [5.5, 5], par: 6, arc: [10, 11], hl: [4, -4.5, 4.2, -4, 5, 2], mouth: [0, 20, 13, 0.5], mpar: 8 }
};

function face(out, id, q, clock) {
  const H = HEADS[id];
  const [left, right, ey] = H.eye;
  const y = ey + q.ty * H.par * 0.6;
  for (const [side, cx0, dir] of [['L', left, 1], ['R', right, -1]]) {
    const far = Math.max(0, dir > 0 ? -q.tx : q.tx);
    const cx = cx0 + q.tx * H.par;
    const open = clamp(q.eo * (1 - clamp(-dir * q.wk, 0, 1)), 0, 1.15);
    const closed = open < 0.14;
    const rx = H.rx * (1 - 0.16 * far);
    const ry = H.ry * Math.max(1, open);
    const ball = { cx: n1(cx), cy: n1(y), rx: n1(rx), ry: n1(ry) };
    // El párpado baja sobre el ojo, siguiendo su curva
    const edge = y - ry + 2 * ry * (1 - open);
    const sag = ry * 0.5 * (0.5 - open);
    const slant = dir * q.ba * ry * 0.3; // triste: cae por fuera; concentrado: por dentro
    const rim = `${pt([cx + rx + 3, edge - slant])}Q${pt([cx, edge + sag])} ${pt([cx - rx - 3, edge + slant])}`;
    out[`${id}.lid${side}`] = { ...show(open < 0.98), d: `M${pt([cx - rx - 3, y - ry - 3])}L${pt([cx + rx + 3, y - ry - 3])}L${rim}Z` };
    out[`${id}.lash${side}`] = { ...show(open < 0.9), d: `M${rim}` };
    out[`${id}.eye${side}`] = show(!closed);
    out[`${id}.ball${side}`] = ball;
    out[`${id}.clip${side}`] = ball;
    out[`${id}.pupil${side}`] = { transform: place([cx + dir * H.inner + q.ex * H.look[0], y + 2 + q.ey * H.look[1]], 0, q.pu) };
    if (q.ec) out[`${id}.pupil${side}`].transform = place([cx + dir * (H.inner + q.ec * H.look[0]) + q.ex * H.look[0] * (1 - q.ec), y + 2 + q.ey * H.look[1]], 0, q.pu);
    const love = q.eh > 0.5 && !closed;
    const whirl = !love && q.ed > 0.5 && !closed;
    out[`${id}.love${side}`] = { ...show(love), transform: place([cx, y], 0, (H.rx / 39) * (1 + 0.09 * Math.sin(clock * 7))) };
    out[`${id}.whirl${side}`] = { ...show(whirl), transform: place([cx, y], (clock * 300 * dir) % 360, H.rx / 39) };
    out[`${id}.star${side}`] = show(q.es > 0.5);
    out[`${id}.spark${side}`] = show(q.es <= 0.5);
    const [aw, ah] = H.arc;
    const bow = q.ea >= 0 ? -1 : 1;
    out[`${id}.arc${side}`] = { ...show(closed), d: `M${pt([cx - aw, y - bow * ah * 0.3])}Q${pt([cx, y + bow * ah * 1.2])} ${pt([cx + aw, y - bow * ah * 0.3])}` };
  }
  const [mx, my, mw, unit] = H.mouth;
  const at = [mx + q.tx * H.mpar, my + q.ty * H.mpar * 0.5];
  const d = mouth(at[0], at[1], mw * q.mw, q.ms, Math.max(0, q.mo), unit);
  out[`${id}.mouth`] = { d };
  out[`${id}.mclip`] = { d };
  out[`${id}.tongue`] = { transform: place([at[0], at[1] + (3 + q.mo * 33) * unit]), ...show(q.mo > 0.15) };
  out[`${id}.mask`] = { transform: place([q.tx * H.par * 0.55, q.ty * H.par * 0.35]) };
  out[`${id}.nose`] = { transform: place([q.tx * H.mpar, q.ty * H.mpar * 0.5]) };
  out[`${id}.nostrils`] = out[`${id}.nose`];
  out[`${id}.blush`] = { transform: out[`${id}.mask`].transform, opacity: n1(clamp(q.bl, 0, 1)) };
  out[`${id}.lick`] = { ...show(q.tg > 0.05), transform: `${place([at[0], at[1] + (2 + q.ms * 4) * unit], Math.sin(clock * 9) * 4 * q.tg)} scale(${unit} ${Math.round(clamp(q.tg, 0, 1) * unit * 100) / 100})` };
}

// Ropa pegada al cuerpo: se calcula en cada cuadro para que se doble con él
function clothes(out, id, S, k, sk, wear, sway) {
  const { sp } = sk;
  if (wear.shirt) {
    out[`${id}.shirt`] = { d: hull(sp, SHIRT, k) };
    const c = sp.at(0.44);
    out[`${id}.chest`] = { transform: place([c.p[0] + sk.q.tx * 5 * k, c.p[1]], c.a, k) };
    if (wear.shirt[0] === 'stripes') {
      out[`${id}.stripes`] = { d: STRIPES.map(([a, b]) => {
        const at = (t, side) => { const { p, a: ang } = sp.at(t); const o = turn(side * (shirtWidth(t) - 1) * k * sp.fat, 0, ang); return pt([p[0] + o[0], p[1] + o[1]]); };
        return `M${at(a, -1)}L${at(a, 1)}L${at(b, 1)}L${at(b, -1)}Z`;
      }).join('') };
    }
    for (const s of ['L', 'R']) {
      const { start, mid } = sk[`arm${s}`];
      const end = mix2(start, mid, wear.shirt[0] === 'gown' ? 0.8 : 0.62);
      out[`${id}.sleeve${s}`] = { d: `M${pt(start)}L${pt(end)}` };
    }
  }
  if (wear.neck) {
    const c = sp.at(0.93);
    out[`${id}.neck`] = { transform: place(c.p, c.a, k) };
    out[`${id}.tail`] = { transform: `rotate(${n1(sway * 0.7)} 30 8)` };
  }
}

function limbs(out, id, S, k, sk, clock) {
  const { q } = sk;
  out[`${id}.torso`] = { d: hull(sk.sp, TORSO, k) };
  out[`${id}.belly`] = { d: hull(sk.sp, BELLY, k, q.tx * 8 * k) };
  for (const [s, dir, lo] of [['L', -1, 'l'], ['R', 1, 'r']]) {
    const arm = sk[`arm${s}`];
    const leg = sk[`leg${s}`];
    out[`${id}.arm${s}`] = { d: tube(arm, S.aw) };
    out[`${id}.hand${s}`] = { transform: place(arm.end, handAngle(arm, -dir * q[`${lo}h`])) };
    if (id === 'p') { const d = fingers(clamp(q[`${lo}o`], 0, 1), dir); out[`p.fb${s}`] = { d }; out[`p.ft${s}`] = { d }; out[`p.fore${s}`] = { d: tube(arm, S.aw, true), ...show(q[`z${lo}`] !== 4) }; }
    out[`${id}.leg${s}`] = { d: tube(leg, S.lw) };
    out[`${id}.foot${s}`] = { transform: place(leg.end, dir * q[`f${lo}r`]) };
  }
  out[`${id}.head`] = { transform: place(sk.head, sk.headAng, S.head || 1) };
  face(out, id, q, clock);
}

function capePath(sk, clock, part, z = 1) {
  const left = [];
  const right = [];
  const { p, a } = sk.sp.at(0.95);
  for (let i = 0; i <= 6; i += 1) {
    const u = (i / 6) * part;
    const wave = Math.sin(clock * 11 - u * 5) * 15 * u * z;
    const w = (24 + 26 * u + Math.sin(clock * 11 - u * 5 + 1.2) * 4 * u) * z;
    const l = turn(-w + wave, (u * 112 + Math.sin(clock * 9) * 6 * u) * z, a);
    const r = turn(w + wave, (u * 112 + Math.cos(clock * 9) * 6 * u) * z, a);
    left.push([p[0] + l[0], p[1] + l[1]]);
    right.unshift([p[0] + r[0], p[1] + r[1]]);
  }
  return smooth([...left, ...right]);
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

const P_GROUPS = ['gCape', 'gArmL', 'gArmR', 'gForeL', 'gForeR', 'gLegs', 'gTorso', 'gHead'];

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

  if (withP) {
    const root = { transform: place([punch.root.x, punch.root.y], punch.root.a) };
    for (const g of P_GROUPS) out[`p.${g}`] = root;
    limbs(out, 'p', PUNCH, 1, punch, clock);
    clothes(out, 'p', PUNCH, 1, punch, wear.p || {}, sim.pTuft.v);
    if (wear.p?.cape) out['p.cape'] = { d: capePath(punch, clock * 0.55, 1, 1.5) };
    const ear = (v, x) => ({ transform: `translate(${n1(-pq.tx * 9)} ${n1(-pq.ty * 7)}) rotate(${n1(v)} ${x} 160)` });
    out['p.earL'] = ear(sim.pEarL.v, 96);
    out['p.earR'] = ear(sim.pEarR.v, 304);
    out['p.tuft'] = { transform: `rotate(${n1(sim.pTuft.v)} 200 58)` };
    const brow = (cx, dir) => ({ transform: `translate(${n1(cx + pq.tx * 15)} ${n1(90 - pq.br * 13 + pq.ty * 8)}) rotate(${n1(dir * pq.ba * 16)})` });
    out['p.browL'] = brow(143, -1);
    out['p.browR'] = brow(257, 1);
    out['p.shades'] = { ...show(is('shades')), transform: `translate(${n1(pq.sx + pq.tx * 17)} ${n1(pq.sy + pq.ty * 10)}) rotate(${n1(pq.sr)} 200 140) translate(-24 -15) scale(1.12)` };
    const cry = (clock % 1.9) / 1.9;
    out['p.tear'] = { ...show(scene.tear > 0.5), transform: `translate(-26 ${n1(cry * cry * 46)})`, opacity: n1(cry < 0.15 ? cry / 0.15 : cry > 0.8 ? (1 - cry) / 0.2 : 1) };
    out['p.face'] = { transform: `translate(${n1(pq.tx * 17)} ${n1(pq.ty * 10)})` };
    out['p.pencil'] = show(is('sheet'));
    const prop = (name, x, y, a = 0, k = 1) => { out[`s.${name}`] = { ...show(is(name)), transform: place(toWorld(punch.root, pq.x * 0.5 + x, y + scene.py), scene.pr + a, k) }; };
    prop('book', 0, -78, 0, 0.88);
    prop('laptop', 0, -82);
    prop('guitar', 4, -104, 24);
    out['s.gripL'] = show(scene.gripL > 0.5);
    out['s.gripR'] = show(scene.gripR > 0.5);
    // La mano que sujeta se dibuja con el objeto (gripHand): se oculta la suelta para no verla dos veces
    for (const s of ['L', 'R']) if ((is('book') && scene[`grip${s}`] > 0.5) || (is('sheet') && s === 'L')) Object.assign(out[`p.hand${s}`], show(false)); else Object.assign(out[`p.hand${s}`], show(true));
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
    limbs(out, 't', TOY, 0.5, toy, clock);
    clothes(out, 't', TOY, 0.5, toy, wear.t || {}, sim.tTuft.v);
    out['t.ears'] = { transform: place([-tq.tx * 4, -tq.ty * 3]) };
    out['t.sockets'] = { transform: place([tq.tx * HEADS.t.par, tq.ty * HEADS.t.par * 0.6]) };
    out['t.tuft'] = { transform: `rotate(${n1(sim.tTuft.v)} 0 -42)` };
    out['t.cap'] = show(is('cap'));
    out['t.capTip'] = { transform: `rotate(${n1(sim.tTuft.v * 1.1)} 16 -52)` };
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
    for (const s of ['L', 'R']) Object.assign(out[`t.hand${s}`], show(!is('tbook')));
    out['t.tbook'] = { ...show(is('tbook')), transform: place([tq.x * 0.5, -38 + scene.py], scene.pr) };
    out['s.skate'] = { ...show(is('skate')), transform: place([toy.root.x, scene.py], scene.pr) };
    for (const i of [0, 1]) out[`s.wheel${i}`] = { transform: place([i ? 40 : -40, 14], (clock * 620) % 360) };
    out['s.plant'] = { ...show(is('can')), transform: place([74, 0]) };
    const g = clamp(scene.grow, 0, 1);
    out['s.stem'] = { transform: `translate(0 -30) scale(${n1(0.4 + g * 0.6)} ${Math.round(100 * (0.12 + g * 0.88)) / 100}) rotate(${n1(Math.sin(clock * 2) * 3)})` };
    out['s.flower'] = { transform: place([0, -30 - 62 * (0.12 + g * 0.88)], Math.sin(clock * 2) * 6, 0.05 + 0.95 * clamp((g - 0.6) / 0.4, 0, 1)) };
    const beat = 1 + 0.07 * Math.max(0, Math.sin(clock * 6.5)) ** 2;
    out['t.heart'] = { ...show(is('heart')), transform: place([toy.chest.p[0] + scene.hx, toy.chest.p[1] + scene.hy], 0, scene.heart * beat) };
  }

  // Sombra en el piso: se encoge y aclara al despegar
  const shade = (sk, w) => {
    const h = clamp(-sk.root.y / 260, 0, 1);
    return { cx: n1(sk.root.x + sk.q.x), rx: n1(w * (1 - h * 0.55)), opacity: Math.round(10 * (1 - h * 0.7)) / 100 };
  };
  if (withP) out['s.shadeP'] = shade(punch, 104);
  if (withT) out['s.shadeT'] = { ...shade(toy, 46), ...show(tq.c < 0.5 && scene.shade > 0.5) };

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
  for (const i of [0, 1]) {
    const k = (clock * 0.6 + i * 0.5) % 1;
    out[`p.steam${i}`] = { transform: `translate(${n1(Math.sin(k * 7 + i * 3) * 5)} ${n1(-k * 34)})`, opacity: n1(Math.sin(k * Math.PI) * 0.8) };
  }
  out['s.ask'] = { transform: place([0, Math.sin(clock * 3) * 5], Math.sin(clock * 2.2) * 8) };

  // Orden de capas: zl/zr 0 detrás del torso, 1 sobre el torso, 2 sobre la cabeza, 3 sobre el peluche,
  // 5 sobre la cabeza pero detrás del libro o la laptop
  const order = [];
  const armsAt = (q, z, l, r) => [...(q.zl === z ? [l] : []), ...(q.zr === z ? [r] : [])];
  // 3: el antebrazo rodea al peluche por delante. 4: el brazo pasa por detrás y solo asoma la mano
  const pArms = (z) => {
    if (!withP) return;
    for (const [zz, s] of [[pq.zl, 'L'], [pq.zr, 'R']]) {
      if (zz === 3 || zz === 4 ? z === 1 : zz === z) order.push(`p.gArm${s}`);
      if ((zz === 4 ? 3 : zz) === z) order.push(`p.gFore${s}`);
    }
  };
  const toyAt = (z) => withT && (withP ? tq.z === z : z === 0) && order.push('t.root');
  if (withP && wear.p?.cape) order.push('p.gCape');
  toyAt(0);
  pArms(0);
  if (withP) order.push(...(pq.zleg ? ['p.gTorso', 'p.gLegs'] : ['p.gLegs', 'p.gTorso']));
  pArms(1);
  toyAt(1);
  if (withP) order.push('p.gHead');
  pArms(5);
  if (withP) order.push('s.book', 's.laptop', 's.sheet', 's.guitar');
  pArms(2);
  toyAt(2);
  pArms(3);
  const tArms = (z) => armsAt(tq, z, 't.gArmL', 't.gArmR');
  const toyOrder = withT ? ['t.gCape', ...tArms(0), ...(tq.zleg ? ['t.gTorso', 't.gLegs'] : ['t.gLegs', 't.gTorso']), ...tArms(1), 't.gHead', 't.heart', 't.tbook', ...tArms(2)] : [];
  return { out, order, toyOrder };
}

// ---------- Plantilla ----------
export function markup({ out, order, toyOrder }, uid, extra = '', wear = {}) {
  const worn = { p: wear.p || {}, t: wear.t || {} };
  const attrs = (k) => Object.entries(out[k] || {}).map(([a, v]) => ` ${a}="${v}"`).join('');
  const N = (tag, k, more = '', inner = '') => `<${tag} data-k="${k}" ${more}${attrs(k)}>${inner}</${tag}>`;
  const G = (k, inner) => N('g', k, '', inner);

  const eyes = (id, white) => ['L', 'R'].map((s) => {
    const H = HEADS[id];
    const [hx, hy, hr, sx, sy, sr] = H.hl;
    return `<clipPath id="${uid}${id}${s}">${N('ellipse', `${id}.clip${s}`)}</clipPath>
      ${G(`${id}.eye${s}`, `${N('ellipse', `${id}.ball${s}`, `fill="${white}"`)}<g clip-path="url(#${uid}${id}${s})">${G(`${id}.pupil${s}`, `
        ${el(0, 0, H.pr[0], H.pr[1], C.ink)}${G(`${id}.spark${s}`, el(hx, hy, hr, hr * 1.1, C.white) + el(sx, sy, sr, sr, C.white))}${G(`${id}.star${s}`, star(0, -1, H.pr[0] * 0.66, C.white))}`)}${N('path', `${id}.lid${s}`, `fill="${id === 'p' ? '#F6B8A2' : '#FFCF94'}"`)}${N('path', `${id}.lash${s}`, pen(id === 'p' ? C.ink : '#8A4310', id === 'p' ? 7 : 2.8))}</g>`)}
      ${G(`${id}.love${s}`, `${el(0, 0, 39, 42, white)}${path('M0 -14C-9 -34 -37 -28 -34 -5C-31 14 -12 22 0 36C12 22 31 14 34 -5C37 -28 9 -34 0 -14Z', C.red)}${line('M-22 -9Q-21 -17 -14 -18', C.white, 5, 'opacity=".8"')}`)}${G(`${id}.whirl${s}`, `${el(0, 0, 39, 39, white)}${line('M0 0C6 -8 16 0 10 9C3 19 -15 15 -17 1C-19 -17 4 -27 19 -16C34 -4 30 22 8 29', C.ink, 6.5)}`)}
      ${N('path', `${id}.arc${s}`, pen(C.ink, id === 'p' ? 12.5 : 6))}`;
  }).join('');
  const mouthArt = (id) => {
    const u = HEADS[id].mouth[3];
    return `<clipPath id="${uid}${id}m">${N('path', `${id}.mclip`)}</clipPath>
      ${N('path', `${id}.mouth`, `fill="${C.ink}" stroke="${C.ink}" stroke-width="${id === 'p' ? 8 : 4.5}" stroke-linejoin="round"`)}
      <g clip-path="url(#${uid}${id}m)">${G(`${id}.tongue`, el(0, 6 * u, 21 * u, 15 * u, C.red))}</g>`;
  };

  const pencil = `<g transform="translate(-4 14) rotate(64)"><rect x="-11" y="-60" width="22" height="92" fill="${C.gold}"/><rect x="-11" y="-60" width="8" height="92" fill="${C.goldDark}"/><rect x="-11" y="-71" width="22" height="12" fill="${C.line}"/>${path('M-11 -71V-76Q-11 -88 0 -88Q11 -88 11 -76V-71Z', C.pink)}${path('M-11 32H11L0 58Z', C.wood)}${path('M-5 46H5L0 58Z', C.ink)}</g>`;
  const lens = `${el(0, -78, 46, 46, '#DDF4FF', 'opacity=".55"')}${G('p.bigEye', `${el(0, -78, 43, 43, C.white)}${G('p.bigPupil', el(0, 0, 27, 29, C.ink) + el(9, -11, 9, 10, C.white) + el(-9, 12, 4.5, 4.5, C.white))}`)}<circle cx="0" cy="-78" r="46" fill="none" stroke="#5B7C99" stroke-width="10"/>${line('M-26 -98Q-18 -112 -4 -114', C.white, 6, 'opacity=".85"')}${ART.lens}`;
  const steam = [0, 1].map((i) => `<g transform="translate(${-50 + i * 20} -48)">${N('path', `p.steam${i}`, `d="M0 0q-7 -9 0 -18t0 -18" ${pen('#fff', 6)}`)}</g>`).join('');
  const held = G('p.mug', steam + ART.mug) + G('p.lens', lens);
  // Mangas, camiseta y lo que va al cuello
  const sleeve = (id, s) => {
    const w = worn[id].shirt;
    if (!w) return '';
    const size = id === 'p' ? 49 : 28;
    return N('path', `${id}.sleeve${s}`, pen(w[0] === 'gown' || w[0] === 'stripes' ? w[1] : w[2], size));
  };
  const shirt = (id) => {
    const w = worn[id].shirt;
    if (!w) return '';
    return N('path', `${id}.shirt`, `fill="${w[1]}"`) + (w[0] === 'stripes' ? N('path', `${id}.stripes`, `fill="${w[2]}"`) : '') + G(`${id}.chest`, chestArt[w[0]](w[1], w[2]));
  };
  const neck = (id) => {
    const w = worn[id].neck;
    if (!w) return '';
    const art = neckArt[w[0]](w[1], w[2]);
    return G(`${id}.neck`, `${art.tail ? G(`${id}.tail`, art.tail) : ''}${art.body}${art.knot}`);
  };
  const hat = (id) => (worn[id].hat ? hatArt(id, worn[id].hat) : '');
  const tuft = (id, art) => (coversTuft(worn[id].hat) ? '' : art);
  const arm = (s) => {
    const d = s === 'L' ? 1 : -1;
    return G(`p.gFore${s}`, `${N('path', `p.fore${s}`, `fill="${C.limb}"`)}${G(`p.item${s}`, G(`p.dumb${s}`, ART.dumbbell) + (s === 'R' ? held : ''))}${G(`p.hand${s}`, `${s === 'R' ? G('p.pencil', pencil) : ''}${N('path', `p.fb${s}`, pen(C.skinDark, 16))}${el(0, 5, 20, 18, C.skinDark)}${N('path', `p.ft${s}`, pen(C.skin, 11.5))}${el(0, 5, 17.5, 15.5, C.skin)}${line(`M${-7 * d} 3Q0 9 ${7 * d} 5`, C.skinDark, 3.2, 'opacity=".7"')}`)}`);
  };
  const leg = (s) => {
    const d = s === 'L' ? -1 : 1;
    const toes = (rx, ry, y, c) => [-1, 0, 1].map((i) => el(d * 16 + i * 17, y, rx, ry, c)).join('');
    return `${N('path', `p.leg${s}`, `fill="${C.limb}"`)}${G(`p.foot${s}`, `${toes(12, 10, 8, C.skinDark)}${el(d * 9, 0, 37, 17, C.skinDark)}${toes(9.5, 7.5, 6.5, C.skin)}${el(d * 9, -1, 34, 14, C.skin)}`)}`;
  };
  const toyArm = (s) => `<g data-k="t.gArm${s}">${N('path', `t.arm${s}`, `fill="${C.plushLimb}"`)}${sleeve('t', s)}${s === 'R' ? toyHeld : ''}${G(`t.hand${s}`, `${s === 'R' ? G('t.banana', banana) : ''}${el(0, 4, 13.5, 12.5, C.cream)}${line('M-4 10v4M3 10v4', C.plushDark, 2.4, 'opacity=".45"')}`)}</g>`;
  const toyHeld = `${N('path', 't.string', pen('#9AA7B4', 2.4))}${G('t.balloon', `<g transform="scale(.9)">${ART.balloon}</g>`)}${G('t.item', G('t.can', [0, 1, 2].map((i) => N('path', `t.drop${i}`, `d="M0 -8C5 -1 6 2 6 5A6 6 0 0 1 -6 5C-6 2 -5 -1 0 -8Z" fill="${C.tear}"`)).join('') + ART.can))}`;
  const toyLeg = (s) => {
    const d = s === 'L' ? -1 : 1;
    return `${N('path', `t.leg${s}`, `fill="${C.plushLimb}"`)}${G(`t.foot${s}`, el(d * 4, 0, 19, 12, C.cream) + line(`M${d * 4 - 5} 4v4M${d * 4 + 3} 4v4`, C.plushDark, 2.4, 'opacity=".45"'))}`;
  };
  const banana = `<g transform="translate(0 6) rotate(96)">
    ${G('t.flesh0', path('M-11 0C-14 -24 -10 -44 0 -54C10 -44 14 -24 11 0Z', '#FFEFB5'))}${G('t.flesh1', path('M-11 0L-12 -22Q-7 -15 -2 -23Q3 -15 7 -24L12 -20L11 0Z', '#FFEFB5'))}${G('t.flesh2', path('M-11 0L-11 -6Q-6 0 -1 -7Q4 0 11 -5V0Z', '#FFEFB5'))}
    ${path('M-11 -8C-22 -8 -32 2 -32 12C-24 10 -16 10 -10 14L-7 30C-5 38 5 38 7 30L10 14C16 10 24 10 32 12C32 2 22 -8 11 -8C6 -2 -6 -2 -11 -8Z', C.gold)}${path('M-5 32C-4 40 4 40 5 32Z', C.ink)}</g>`;

  const parts = {
    'p.gArmL': () => G('p.gArmL', N('path', 'p.armL', `fill="${C.limb}"`) + sleeve('p', 'L')),
    'p.gArmR': () => G('p.gArmR', N('path', 'p.armR', `fill="${C.limb}"`) + sleeve('p', 'R')),
    'p.gCape': () => G('p.gCape', worn.p.cape ? N('path', 'p.cape', `fill="${worn.p.cape[0]}"`) : ''),
    'p.gForeL': () => arm('L'),
    'p.gForeR': () => arm('R'),
    'p.gLegs': () => G('p.gLegs', leg('L') + leg('R')),
    'p.gTorso': () => G('p.gTorso', N('path', 'p.torso', `fill="url(#${uid}fur)"`) + N('path', 'p.belly', `fill="${C.furLight}"`) + shirt('p') + neck('p')),
    'p.gHead': () => G('p.gHead', G('p.head', `<g transform="translate(-200 -240)">
      ${G('p.earL', el(72, 152, 32, 36, C.furDark) + el(75, 152, 23, 27, C.skin) + el(80, 156, 14, 18, C.skinDark, 'opacity=".5"'))}
      ${G('p.earR', el(328, 152, 32, 36, C.furDark) + el(325, 152, 23, 27, C.skin) + el(320, 156, 14, 18, C.skinDark, 'opacity=".5"'))}
      ${tuft('p', G('p.tuft', path('M172 66C176 46 166 34 150 29C168 22 186 28 194 40C196 24 208 14 226 12C216 24 218 34 222 42C232 34 242 34 250 38C238 44 232 54 230 66Z', C.fur)))}
      ${path('M200 46C286 46 326 98 326 158C326 224 278 254 200 254C122 254 74 224 74 158C74 98 114 46 200 46Z', C.fur)}
      ${path('M74 158C74 224 122 254 200 254C278 254 326 224 326 158C318 208 272 236 200 236C128 236 82 208 74 158Z', C.furDark, 'opacity=".45"')}
      ${G('p.mask', `${path('M150 88C178 88 190 106 200 106C210 106 222 88 250 88C286 88 308 114 308 148C308 176 294 196 270 204C262 232 234 246 200 246C166 246 138 232 130 204C106 196 92 176 92 148C92 114 114 88 150 88Z', C.skin)}${el(112, 198, 16, 10, C.pink, 'opacity=".6"')}${el(288, 198, 16, 10, C.pink, 'opacity=".6"')}`)}
      ${eyes('p', C.white)}
      ${G('p.browL', line('M-22 4Q0 -9 22 2', C.furDark, 11))}${G('p.browR', line('M22 4Q0 -9 -22 2', C.furDark, 11))}${hat('p')}
      ${G('p.nose', el(200, 212, 60, 33, C.muzzle))}${G('p.nostrils', line('M190 194Q193 190 196 194M204 194Q207 190 210 194', C.ink, 6))}
      ${G('p.blush', el(114, 194, 25, 16, C.red, 'opacity=".34"') + el(286, 194, 25, 16, C.red, 'opacity=".34"') + line('M104 200l6 -11M116 202l6 -11M276 202l6 -11M288 200l6 -11', C.red, 3.5, 'opacity=".5"'))}
      ${mouthArt('p')}${G('p.lick', path('M-15 0H15V20A15 15 0 0 1 -15 20Z', C.red) + line('M0 4V18', C.redDark, 4))}
      ${G('p.tear', path('M286 178C296 192 298 198 298 204A11 11 0 0 1 276 204C276 198 279 190 286 178Z', C.tear))}
      ${worn.p.face ? G('p.face', faceArt[worn.p.face]) : ''}${G('p.shades', path('M84 116H316V130H84Z', C.ink) + path('M94 118H192Q196 180 146 184Q96 182 94 118ZM208 118H306Q304 182 254 184Q204 180 208 118Z', C.ink, `stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"`) + path('M112 130H136L118 164Q109 148 112 130ZM226 130H250L232 164Q223 148 226 130Z', C.white, 'opacity=".32"'))}
    </g>`)),
    's.book': () => G('s.book', `${path('M0 42C-30 20 -74 20 -106 32V-50C-74 -62 -30 -62 0 -40C30 -62 74 -62 106 -50V32C74 20 30 20 0 42Z', C.greenDark)}
      ${path('M0 30C-28 10 -70 10 -98 20V-62C-70 -72 -28 -72 0 -52C28 -72 70 -72 98 -62V20C70 10 28 10 0 30Z', C.white)}${line('M0 -50V28', C.line, 4)}
      ${N('path', 's.page', `fill="#F3F6F9" stroke="${C.line}" stroke-width="3" stroke-linejoin="round"`)}
      ${path('M0 42C-30 20 -74 20 -106 32V-44C-74 -56 -30 -54 0 -32C30 -54 74 -56 106 -44V32C74 20 30 20 0 42Z', C.green)}
      ${line('M0 -32V42', C.greenDark, 5)}${star(53, -10, 19, C.gold)}${line('M-84 -20Q-58 -25 -34 -18M-84 0Q-60 -4 -44 0', C.white, 8, 'opacity=".55"')}${G('s.gripL', gripHand(-106, 1, [-25, -12, 1, 14]))}${G('s.gripR', gripHand(106, -1, [-25, -12, 1, 14]))}`),
    's.laptop': () => G('s.laptop', ART.laptop),
    's.guitar': () => G('s.guitar', ART.guitar),
    't.tbook': () => G('t.tbook', ART.toyBook + toyGrip(-46, 1, [-8, 0, 8]) + toyGrip(46, -1, [-8, 0, 8])),
    's.sheet': () => G('s.sheet', `<g transform="translate(-14 -92) rotate(-4)"><rect x="-66" y="-66" width="132" height="142" rx="10" fill="#C9D3DC"/><rect x="-66" y="-70" width="132" height="142" rx="10" fill="#fff" stroke="${C.line}" stroke-width="3"/><rect x="-24" y="-80" width="48" height="18" rx="6" fill="${C.blue}"/>
      ${[0, 1, 2].map((i) => { const y = -44 + i * 37; return `<rect x="-52" y="${y}" width="26" height="26" rx="7" fill="#F1F5F8" stroke="${C.line}" stroke-width="3"/>${line(`M-12 ${y + 8}H48M-12 ${y + 20}H26`, C.line, 6)}${N('path', `s.tick${i}`, `d="M-47 ${y + 12}l8 9 17 -20" stroke-dasharray="44" ${pen(C.green, 8)}`)}`; }).join('')}${gripHand(-68, 1, [-13, 0, 13, 26])}</g>`),
    't.root': () => G('t.root', toyOrder.map((k) => parts[k]()).join('')),
    't.gCape': () => `<g data-k="t.gCape">${N('path', 't.cape', `fill="${C.red}"`)}${N('path', 't.collar', `fill="${C.redDark}"`)}</g>`,
    't.gArmL': () => toyArm('L'),
    't.gArmR': () => toyArm('R'),
    't.gLegs': () => `<g data-k="t.gLegs">${toyLeg('L')}${toyLeg('R')}</g>`,
    't.gTorso': () => `<g data-k="t.gTorso">${N('path', 't.torso', `fill="${C.plush}"`)}${N('path', 't.belly', `fill="${C.cream}"`)}${shirt('t')}${neck('t')}</g>`,
    't.heart': () => G('t.heart', path('M0 -20C-12 -46 -46 -38 -42 -8C-39 16 -14 26 0 42C14 26 39 16 42 -8C46 -38 12 -46 0 -20Z', C.red) + line('M-28 -14Q-27 -24 -19 -26', C.white, 6, 'opacity=".75"')),
    't.gHead': () => `<g data-k="t.gHead">${G('t.head', `<g transform="translate(0 -36)">
      ${G('t.ears', [-1, 1].map((d) => el(d * 49, -2, 13, 14, C.plushDark) + el(d * 48, -2, 7, 8, C.cream)).join(''))}
      ${tuft('t', G('t.tuft', path('M-14 -38C-12 -56 -6 -64 4 -66C2 -60 4 -56 8 -54C12 -60 18 -60 22 -58C16 -52 14 -46 14 -38Z', C.plushDark)))}
      ${el(0, 0, 50, 45, C.plush)}${path('M-50 2C-48 34 -24 45 0 45C24 45 48 34 50 2C44 26 24 35 0 35C-24 35 -44 26 -50 2Z', C.plushDark, 'opacity=".5"')}
      ${G('t.mask', el(-36, 14, 7, 5, C.pink, 'opacity=".8"') + el(36, 14, 7, 5, C.pink, 'opacity=".8"'))}
      ${G('t.sockets', el(-18, -9, 18, 18, C.cream) + el(18, -9, 18, 18, C.cream))}${G('t.nose', el(0, 18, 31, 21, C.cream))}
      ${eyes('t', C.cream)}${G('t.nostrils', line('M-5 9v1M5 9v1', C.ink, 5))}${G('t.blush', el(-36, 14, 10, 7, C.red, 'opacity=".45"') + el(36, 14, 10, 7, C.red, 'opacity=".45"'))}${mouthArt('t')}${G('t.lick', path('M-15 0H15V20A15 15 0 0 1 -15 20Z', C.red) + line('M0 4V18', C.redDark, 4))}
      ${hat('t')}${G('t.cap', `${path('M-44 -20C-40 -58 0 -72 30 -52C40 -44 44 -32 43 -20Z', C.blue)}${G('t.capTip', path('M4 -64C34 -70 70 -58 84 -26C62 -42 46 -40 34 -34Z', C.blue) + path('M30 -52C54 -56 74 -44 84 -26C66 -38 50 -40 38 -36Z', C.blueDark) + el(85, -22, 11, 11, C.sky))}${line('M-43 -20Q0 -36 43 -20', C.sky, 14)}`)}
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
  return `<defs><linearGradient id="${uid}fur" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="${C.fur}"/><stop offset="1" stop-color="${C.furDark}"/></linearGradient></defs>
    ${out['s.shadeP'] ? N('ellipse', 's.shadeP', 'cy="0" ry="10" fill="#000"') : ''}${out['s.shadeT'] ? N('ellipse', 's.shadeT', 'cy="0" ry="6" fill="#000"') : ''}
    ${out['s.skate'] ? G('s.skate', `${G('s.wheel0', ART.wheel)}${G('s.wheel1', ART.wheel)}${ART.deck}`) : ''}
    ${extra === 'wind' ? extras.wind() : ''}<g data-k="cast">${order.map((k) => parts[k]()).join('')}</g>${out['s.ball0'] ? [0, 1, 2].map((i) => G(`s.ball${i}`, ART.banana)).join('') : ''}${out['s.plant'] ? G('s.plant', `${G('s.stem', `${line('M0 0V-60', C.greenDark, 6)}${path('M0 -14C-22 -18 -28 -32 -28 -38C-12 -38 -2 -30 0 -14ZM0 -28C20 -30 26 -42 26 -50C12 -50 2 -42 0 -28Z', C.green)}`)}${G('s.flower', `${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="-14" rx="9" ry="12" fill="${C.pink}" transform="rotate(${i * 72})"/>`).join('')}${el(0, 0, 8, 8, C.gold)}`)}${ART.pot}`) : ''}${extra === 'wind' ? '' : out['s.fx'] ? G('s.fx', effect[extra.slice(0, -1)]?.() || '') : extras[extra]?.() || ''}`.replace(/\n\s*/g, '');
}
