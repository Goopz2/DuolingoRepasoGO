// Esqueleto de Punch y su peluche: convierte una pose en huesos.
// Manos y pies tienen un destino; codos y rodillas se doblan solos para alcanzarlo (cinemática inversa).
// Ángulos en grados, sentido horario. En manos y pies, x positivo = hacia afuera del cuerpo.
const COMMON = {
  jx: 0, jy: 0, jr: 0, // raíz: saltos, desplazamiento y giro de todo el personaje
  x: 0, lean: 0, bend: 0, st: 1, // pelvis y columna
  ha: 0, hy: 0, tx: 0, ty: 0, // cabeza: inclinación, altura, giro a los lados y arriba-abajo
  lh: 0, rh: 0, lo: 0.35, ro: 0.35, // muñecas y apertura de los dedos
  flr: 0, frr: 0,
  eo: 1, ea: 1, ex: 0, ey: 0, es: 0, pu: 1, // ojos: apertura, arco al cerrar, mirada, estrellas, pupila
  br: 0, ba: 0, mw: 1, ms: 1, mo: 0, // cejas y boca (ancho, sonrisa, apertura)
  eh: 0, ed: 0, ec: 0, wk: 0, bl: 0, tg: 0, // ojos de corazón, mareo, bizco, guiño (1 derecho, -1 izquierdo), rubor y lengua afuera
  zl: 1, zr: 1, zleg: 0
};
export const PUNCH_POSE = {
  ...COMMON, y: -92, lx: 14, ly: 108, rx: 14, ry: 108, flx: 42, fly: -16, frx: 42, fry: -16,
  gl: 0, gr: 0, glx: -24, gly: -36, grx: 24, gry: -36, // manos agarradas al peluche
  gg: 0, sx: 0, sy: 0, sr: 0 // mano derecha en los lentes y posición de los lentes
};
export const TOY_POSE = {
  ...COMMON, y: -50, lx: 10, ly: 54, rx: 10, ry: 54, flx: 17, fly: -11, frx: 17, fry: -11,
  c: 0, limp: 0, z: 2, k: 1 // c: lo lleva Punch; limp: extremidades de trapo; k: tamaño
};
export const SCENE_POSE = { prop: 0, pg: 0, ck: 0, bite: 0, heart: 1, hx: 0, hy: 0, tear: 0, shade: 1,
  py: 0, pr: 0, pa: 0, pb: 0, // objeto: altura, giro y ángulo de lo que va en cada mano
  gripL: 1, gripR: 1, big: 0, jt: 0, grow: 0, pour: 0, // dedos que sujetan, ojo ampliado, malabares, planta
  fx: 1 // fuerza (o avance) del efecto que acompaña: corazones, estrellas, foco…
};
export const PROP = { book: 1, sheet: 2, shades: 3, heart: 4, cape: 5, banana: 6, cap: 7, laptop: 8, guitar: 9, dumbbell: 10, lens: 11, mug: 12, juggle: 13, balloon: 14, skate: 15, can: 16, tbook: 17 };

// Punto de agarre de cada objeto: [centro x, centro y, giro, distancia al borde, altura]
export const GRIPS = { book: [0, -78, 0, 98, -5], sheet: [-14, -92, -4, 78, 6], tbook: [0, -38, 0, 52, -1] };

export const PUNCH = { len: 118, sw: 50, st: 0.8, u: 68, l: 66, aw: [42, 32], head: 0.86, hip: 34, hu: 44, hl: 43, lw: [52, 38], pref: [0.75, 0.65] };
export const TOY = { len: 60, sw: 25, st: 0.86, u: 33, l: 31, aw: [24, 21], hip: 15, hu: 22, hl: 22, lw: [28, 24], pref: [0.75, 0.65] };

const R = Math.PI / 180;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const mix = (a, b, k) => a + (b - a) * k;
export const mix2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
export const turn = (x, y, a) => [x * Math.cos(a * R) - y * Math.sin(a * R), x * Math.sin(a * R) + y * Math.cos(a * R)];
export const toWorld = (f, x, y) => { const [a, b] = turn(x, y, f.a); return [f.x + a, f.y + b]; };
const toLocal = (f, x, y) => turn(x - f.x, y - f.y, -f.a);

// Dos huesos de largo fijo entre `from` y `to`. `side` fija hacia dónde dobla, o da la dirección preferida.
function joint([sx, sy], [tx, ty], l1, l2, side) {
  let dx = tx - sx;
  let dy = ty - sy;
  const raw = Math.hypot(dx, dy) || 1e-3;
  const d = clamp(raw, Math.abs(l1 - l2) + 6, l1 + l2 - 0.5);
  dx /= raw;
  dy /= raw;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const s = typeof side === 'number' ? side : clamp((-dy * side[0] + dx * side[1]) * 4, -1, 1);
  return { start: [sx, sy], mid: [sx + dx * a - dy * h * s, sy + dy * a + dx * h * s], end: [sx + dx * d, sy + dy * d] };
}

function spine(S, q) {
  const len = S.len * q.st;
  const up = (a, d) => turn(0, -d, a);
  const a1 = q.lean + q.bend;
  const base = [q.x, q.y];
  const m = up(q.lean, len / 2);
  const mid = [base[0] + m[0], base[1] + m[1]];
  const n = up(a1, len / 2);
  const top = [mid[0] + n[0], mid[1] + n[1]];
  const at = (t) => {
    if (t <= 0) { const e = up(q.lean, t * len); return { p: [base[0] + e[0], base[1] + e[1]], a: q.lean }; }
    if (t >= 1) { const e = up(a1, (t - 1) * len); return { p: [top[0] + e[0], top[1] + e[1]], a: a1 }; }
    const i = 1 - t;
    return { p: [i * i * base[0] + 2 * i * t * mid[0] + t * t * top[0], i * i * base[1] + 2 * i * t * mid[1] + t * t * top[1]], a: mix(q.lean, a1, t) };
  };
  return { at, top, angle: a1, fat: 1 / Math.sqrt(q.st) };
}

const pick = (pose, prefix) => {
  const o = {};
  for (const k of Object.keys(pose)) if (k.startsWith(prefix)) o[k.slice(2)] = pose[k];
  return o;
};

function legs(S, q) {
  const l = turn(-S.hip, 4, q.lean);
  const r = turn(S.hip, 4, q.lean);
  return {
    legL: joint([q.x + l[0], q.y + l[1]], [-q.flx, q.fly], S.hu, S.hl, 1),
    legR: joint([q.x + r[0], q.y + r[1]], [q.frx, q.fry], S.hu, S.hl, -1)
  };
}
// held: con las manos en el libro, los codos salen hacia afuera y el brazo se ve completo
const armJoint = (S, from, to, side, held = 0) => joint(from, to, S.u, S.l, [side * S.pref[0], mix(S.pref[1], -0.5, held)]);
const shoulder = (S, c, side) => { const o = turn(side * S.sw, 0, c.a); return [c.p[0] + o[0], c.p[1] + o[1]]; };

export function solve(pose, sim, clock) {
  const p = pick(pose, 'p.');
  const t = pick(pose, 't.');
  const scene = pick(pose, 's.');

  const pRoot = { x: p.jx, y: p.jy, a: p.jr };
  const pSp = spine(PUNCH, p);
  const pc = pSp.at(PUNCH.st);
  const pHeadA = p.ha + pSp.angle * 0.4;

  // Peluche: si va en brazos (c = 1), se mueve pegado al pecho de Punch
  // Gira sobre su centro, no sobre los pies
  const off = turn(0, -80, t.jr);
  const ox = t.jx - off[0];
  const oy = t.jy - 80 - off[1];
  let tRoot = { x: ox, y: oy, a: t.jr };
  if (t.c > 0) {
    const cw = toWorld(pRoot, pc.p[0], pc.p[1]);
    const chest = { x: cw[0], y: cw[1], a: pRoot.a + pc.a };
    const held = toWorld(chest, ox, oy + 186);
    tRoot = { x: mix(ox, held[0], t.c), y: mix(oy, held[1], t.c), a: t.jr + chest.a * t.c };
  }
  const tSp = spine(TOY, t);
  const tc = tSp.at(TOY.st);
  const rag = (from, posed, s, len) => mix2(posed, [from[0] - Math.sin(s.v * R) * len, from[1] + Math.cos(s.v * R) * len], t.limp);
  const tHand = (from, side, x, y, s) => { const o = turn(side * x, y, tc.a); return rag(from, [from[0] + o[0], from[1] + o[1]], s, 58); };
  const tSL = shoulder(TOY, tc, -1);
  const tSR = shoulder(TOY, tc, 1);
  // Al sujetar un libro o una lámina, la mano va al borde aunque el objeto se mueva o se incline
  const hold = (name, side, x) => {
    const [cx, cy, a, edge, y] = GRIPS[name];
    const o = turn(side * edge, y, a + (name === 'sheet' ? 0 : scene.pr));
    return [x + cx + o[0], cy + scene.py + o[1]];
  };
  const reading = scene.prop === PROP.tbook;
  const toy = {
    q: t, root: tRoot, sp: tSp, chest: tc, ...legs(TOY, t),
    armL: armJoint(TOY, tSL, reading ? hold('tbook', -1, t.x * 0.5) : tHand(tSL, -1, t.lx, t.ly, sim.tArmL), -1),
    armR: armJoint(TOY, tSR, reading ? hold('tbook', 1, t.x * 0.5) : tHand(tSR, 1, t.rx, t.ry, sim.tArmR), 1)
  };
  if (t.limp > 0) {
    for (const [k, s, side] of [['legL', sim.tLegL, 1], ['legR', sim.tLegR, -1]]) {
      const { start, end } = toy[k];
      toy[k] = joint(start, rag(start, end, s, 40), TOY.hu, TOY.hl, side);
    }
  }
  toy.head = [tSp.top[0], tSp.top[1] + t.hy];
  toy.headAng = t.ha + tSp.angle * 0.4;
  toy.headW = toWorld(tRoot, toy.head[0], toy.head[1]);
  toy.headAngW = toy.headAng + tRoot.a;

  // Manos de Punch: libres, agarradas al peluche o acomodando los lentes
  const head = [pSp.top[0], pSp.top[1] + p.hy];
  const pSL = shoulder(PUNCH, pc, -1);
  const pSR = shoulder(PUNCH, pc, 1);
  const reach = (from, side, x, y, g, gx, gy) => {
    const o = turn(side * x, y, pc.a);
    const free = [from[0] + o[0], from[1] + o[1]];
    if (g <= 0) return free;
    const w = toWorld(tRoot, gx * t.k, gy * t.k);
    return mix2(free, toLocal(pRoot, w[0], w[1]), g);
  };
  let handL = reach(pSL, -1, p.lx, p.ly, p.gl, p.glx, p.gly);
  let handR = reach(pSR, 1, p.rx, p.ry, p.gr, p.grx, p.gry);
  if (scene.prop === PROP.book) {
    handL = mix2(handL, hold('book', -1, p.x * 0.5), scene.gripL);
    handR = mix2(handR, hold('book', 1, p.x * 0.5), scene.gripR);
  }
  if (scene.prop === PROP.sheet) handL = hold('sheet', -1, p.x * 0.6);
  if (p.gg > 0) handR = mix2(handR, toWorld({ x: head[0], y: head[1], a: pHeadA }, (112 + p.sx) * PUNCH.head, (-104 + p.sy) * PUNCH.head), p.gg);

  const book = scene.prop === PROP.book ? 1 : 0;
  const punch = {
    q: p, root: pRoot, sp: pSp, chest: pc, ...legs(PUNCH, p),
    armL: armJoint(PUNCH, pSL, handL, -1, book * scene.gripL), armR: armJoint(PUNCH, pSR, handR, 1, book * scene.gripR),
    head, headAng: pHeadA, headW: toWorld(pRoot, head[0], head[1]), headAngW: pHeadA + pRoot.a
  };
  return { punch, toy, scene, sim, clock };
}
