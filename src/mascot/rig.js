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
  zl: 1, zr: 1, zleg: 0,
  yw: 0, lz: 0, rz: 0, hz: 0, rf: 0 // giro del cuerpo entero en grados y cuánto se acercan cada mano (-1 a 1) y la cabeza (0.1 = 10 % más grande) a quien mira; rf: mano derecha cerrada
};
export const PUNCH_POSE = {
  ...COMMON, y: -92, lx: 14, ly: 108, rx: 14, ry: 108, flx: 42, fly: -16, frx: 42, fry: -16,
  gl: 0, gr: 0, glx: -24, gly: -36, grx: 24, gry: -36, // manos agarradas al peluche
  gg: 0, sx: 0, sy: 0, sr: 0 // mano derecha en los lentes y posición de los lentes
};
export const TOY_POSE = {
  ...COMMON, y: -50, lx: 10, ly: 54, rx: 10, ry: 54, flx: 17, fly: -11, frx: 17, fry: -11,
  c: 0, limp: 0, z: 2, k: 1, tw: 1 // c: lo lleva Punch; limp: extremidades de trapo; k: tamaño; tw: lado y largo de la cola (-1, a la izquierda)
};
export const SCENE_POSE = { prop: 0, pg: 0, ck: 0, bite: 0, heart: 1, hx: 0, hy: 38, hr: 0, hh: 0, hw: 33, hv: 4, // corazón: tamaño, lugar, giro, cuánto lo tiene en las manos (0 a 1) y dónde lo agarra
  tear: 0, shade: 1,
  py: 0, pr: 0, pa: 0, pb: 0, // objeto: altura, giro y ángulo de lo que va en cada mano
  gripL: 1, gripR: 1, big: 0, jt: 0, grow: 0, pour: 0, // dedos que sujetan, ojo ampliado, malabares, planta
  fx: 1 // fuerza (o avance) del efecto que acompaña: corazones, estrellas, foco…
};
export const PROP = { book: 1, sheet: 2, shades: 3, heart: 4, cape: 5, banana: 6, cap: 7, laptop: 8, guitar: 9, dumbbell: 10, lens: 11, mug: 12, juggle: 13, balloon: 14, skate: 15, can: 16, tbook: 17 };

// Punto de agarre de cada objeto: [centro x, centro y, giro, distancia al borde, altura]
export const GRIPS = { book: [0, -78, 0, 98, -5], sheet: [-14, -92, -4, 78, 6], tbook: [0, -38, 0, 52, -1] };

// sw: desde dónde se miden los destinos de las manos; arm: dónde nace el brazo, ya en el borde del cuerpo; out: cuánto se abren las manos que cuelgan
export const PUNCH = { len: 118, sw: 50, arm: 72, drop: 12, out: 44, up: 1.05, st: 0.8, u: 70, l: 68, aw: 42, head: 0.86, hip: 34, hu: 44, hl: 43, lw: [52, 38], pref: [0.75, 0.65] };
export const TOY = { len: 60, sw: 25, arm: 30, drop: 7, out: 11, up: 0.6, st: 0.86, u: 33, l: 31, aw: [23, 22], hip: 15, hu: 22, hl: 22, lw: [28, 24], pref: [0.75, 0.65] };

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

const facing = (q) => (q.yw ? Math.cos(q.yw * R) : 1); // 1 de frente, 0 de perfil, -1 de espaldas
const pick = (pose, prefix) => {
  const o = {};
  for (const k of Object.keys(pose)) if (k.startsWith(prefix)) o[k.slice(2)] = pose[k];
  return o;
};

function legs(S, q) {
  const f = facing(q);
  const l = turn(-S.hip * f, 4, q.lean);
  const r = turn(S.hip * f, 4, q.lean);
  return {
    legL: joint([q.x + l[0], q.y + l[1]], [-q.flx * f, q.fly], S.hu, S.hl, 1),
    legR: joint([q.x + r[0], q.y + r[1]], [q.frx * f, q.fry], S.hu, S.hl, -1)
  };
}
// held: con las manos en el libro, los codos salen hacia afuera y el brazo se ve completo
function armJoint(S, from, to, side, held = 0) {
  const pref = [side * S.pref[0], mix(S.pref[1], -0.5, held)];
  const bone = joint(from, to, S.u, S.l, pref);
  // Con la mano pegada al hombro no hay una línea clara que doblar: el codo se queda abajo y afuera, y la mano no da vueltas
  const reach = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const near = 1 - ramp(reach, (S.u + S.l) * 0.2, (S.u + S.l) * 0.5);
  if (near <= 0) return bone;
  const h = Math.sqrt(Math.max(0, S.u * S.u - (reach * reach) / 4)) / Math.hypot(...pref);
  const c = mix2(from, to, 0.5);
  return { ...bone, mid: mix2(bone.mid, [c[0] + pref[0] * h, c[1] + pref[1] * h], near), end: mix2(bone.end, to, near) };
}
const shoulder = (S, c, side) => { const o = turn(side * S.sw, 0, c.a); return [c.p[0] + o[0], c.p[1] + o[1]]; };
const armpit = (S, c, side) => { const o = turn(side * S.arm, S.drop, c.a); return [c.p[0] + o[0], c.p[1] + o[1]]; };
const ramp = (v, a, b) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
// El cuerpo es ancho: las manos que cuelgan a los lados se abren para no quedar encima de la barriga.
// Las que se juntan al frente o van hacia la cara se quedan donde están.
const spread = (S, x, y) => x + S.out * (1 - ramp(x, S.sw, S.sw * 2.2)) * (ramp(x, -S.sw * 0.8, S.sw * 0.3) * ramp(y, -S.u * 0.2, S.u * 0.7) + S.up * ramp(x, S.sw * 0.3, S.sw * 1.1) * ramp(-y, 0, S.u));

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
  const tf = facing(t);
  const tHand = (from, side, x, y, s) => { const o = turn(side * tf * spread(TOY, x, y), y, tc.a); return rag(from, [from[0] + o[0], from[1] + o[1]], s, 48); };
  // Manos juntas en el pecho: quedan un poco más abajo que el hombro, para que se vean como manos y no se pierdan en él
  const front = (from, side, hand) => {
    const k = 1 - ramp(Math.hypot(hand[0] - from[0], hand[1] - from[1] - 4), 10, 40);
    const o = turn(-side * tf * 9 * k, 20 * k, tc.a);
    return [hand[0] + o[0], hand[1] + o[1]];
  };
  const tArm = (side, x, y, s) => { const from = armpit(TOY, tc, side * tf); return armJoint(TOY, from, front(from, side, tHand(shoulder(TOY, tc, side * tf), side, x, y, s)), tf < 0 ? -side : side); };
  // Al sujetar un libro o una lámina, la mano va al borde aunque el objeto se mueva o se incline
  const hold = (name, side, x) => {
    const [cx, cy, a, edge, y] = GRIPS[name];
    const o = turn(side * edge, y, a + (name === 'sheet' ? 0 : scene.pr));
    return [x + cx + o[0], cy + scene.py + o[1]];
  };
  const reading = scene.prop === PROP.tbook;
  // Corazón: cada mano va a su orilla y lo acompaña cuando late, se acerca o se inclina. Aparece y se va creciendo entre las manos
  const grab = clamp(scene.hh, 0, 1);
  const beat = 1 + 0.05 * Math.max(0, Math.sin(clock * 6.5)) ** 2;
  const heart = { x: tc.p[0] + scene.hx, y: tc.p[1] + scene.hy, a: scene.hr, k: scene.heart * beat * grab };
  const cuddle = (side) => {
    const o = turn(side * scene.hw * heart.k, scene.hv * heart.k, heart.a);
    const from = armpit(TOY, tc, side);
    const free = side < 0 ? toyArms[0] : toyArms[1];
    return grab > 0 ? armJoint(TOY, from, mix2(free.end, [heart.x + o[0], heart.y + o[1]], grab), side) : free;
  };
  const toyArms = [tArm(-1, t.lx, t.ly, sim.tArmL), tArm(1, t.rx, t.ry, sim.tArmR)];
  const toy = {
    q: t, root: tRoot, sp: tSp, chest: tc, ...legs(TOY, t),
    armL: reading ? armJoint(TOY, armpit(TOY, tc, -1), hold('tbook', -1, t.x * 0.5), -1) : cuddle(-1),
    armR: reading ? armJoint(TOY, armpit(TOY, tc, 1), hold('tbook', 1, t.x * 0.5), 1) : cuddle(1),
    heart: { ...heart, grab }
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
  const pf = facing(p);
  const pSL = shoulder(PUNCH, pc, -pf);
  const pSR = shoulder(PUNCH, pc, pf);
  const reach = (from, side, x, y, g, gx, gy) => {
    const o = turn(side * pf * spread(PUNCH, x, y), y, pc.a);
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
  if (p.gg > 0) handR = mix2(handR, toWorld({ x: head[0], y: head[1], a: pHeadA }, (94 + p.sx) * PUNCH.head * (1 + p.hz), (-102 + p.sy) * PUNCH.head * (1 + p.hz)), p.gg);

  const book = scene.prop === PROP.book ? 1 : 0;
  // Peluche en un brazo: el brazo le pasa por detrás, da la vuelta por su costado y lo sostiene por debajo
  const carry = (arm, side, z, g) => {
    if (z !== 4 || g <= 0) return arm;
    const w = toWorld(tRoot, side * 84 * t.k, -33 * t.k);
    return { ...arm, mid: mix2(arm.mid, toLocal(pRoot, w[0], w[1]), g) };
  };
  const punch = {
    q: p, root: pRoot, sp: pSp, chest: pc, ...legs(PUNCH, p),
    armL: carry(armJoint(PUNCH, armpit(PUNCH, pc, -pf), handL, pf < 0 ? 1 : -1, book * scene.gripL), -1, p.zl, p.gl),
    armR: carry(armJoint(PUNCH, armpit(PUNCH, pc, pf), handR, pf < 0 ? -1 : 1, book * scene.gripR), 1, p.zr, p.gr),
    head, headAng: pHeadA, headW: toWorld(pRoot, head[0], head[1]), headAngW: pHeadA + pRoot.a
  };
  return { punch, toy, scene, sim, clock };
}
