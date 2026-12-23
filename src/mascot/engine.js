// Motor de animación de la mascota: pistas de claves, mezcla entre animaciones y física secundaria.
// No dibuja nada: entrega una pose numérica que rig.js convierte en esqueleto y dibujo.
import { PUNCH_POSE, TOY_POSE, SCENE_POSE, solve } from './rig.js';
import { CLIPS } from './clips.js';
import { newLife, enliven } from './life.js';

const DEFAULTS = {};
for (const [prefix, pose] of [['p', PUNCH_POSE], ['t', TOY_POSE], ['s', SCENE_POSE]]) {
  for (const [k, v] of Object.entries(pose)) DEFAULTS[`${prefix}.${k}`] = v;
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const EASES = {
  lin: (k) => k,
  up: (k) => 1 - (1 - k) ** 2, // subir contra la gravedad
  down: (k) => k * k, // caer
  in: (k) => k ** 3,
  out: (k) => 1 - (1 - k) ** 3,
  hold: () => 1,
  io: (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2)
};
// Orden de dibujo y accesorios: cambian de golpe, no se interpolan.
const isStep = (name) => /^\w\.z/.test(name) || name === 's.prop' || name === 's.bite';

// Los ojos se abren y cierran de golpe, no a cámara lenta entre dos claves lejanas.
function snapEyes(keys) {
  for (let i = keys.length - 1; i > 0; i -= 1) {
    const [a, b] = [keys[i - 1], keys[i]];
    if (Math.abs(a.v - b.v) > 0.3 && b.t - a.t > 0.14) keys.splice(i, 0, { t: b.t - 0.12, v: a.v });
  }
}

// Cada clave es [tiempo, canales de Punch, canales del peluche, canales de la escena].
function compile(name, clip) {
  const base = { ...DEFAULTS };
  const add = (into, parts) => {
    ['p', 't', 's'].forEach((prefix, i) => {
      for (const [k, v] of Object.entries(parts[i] || {})) {
        if (!(`${prefix}.${k}` in DEFAULTS)) throw new Error(`${name}: canal desconocido ${prefix}.${k}`);
        into(`${prefix}.${k}`, v);
      }
    });
  };
  add((k, v) => { base[k] = v; }, clip.base || []);
  const tracks = {};
  for (const [time, ...parts] of clip.keys || []) {
    add((k, raw) => {
      const [v, ease] = Array.isArray(raw) ? raw : [raw];
      (tracks[k] ||= []).push({ t: time, v, ease });
    }, parts);
  }
  const loop = clip.loop !== false;
  for (const [k, keys] of Object.entries(tracks)) {
    keys.sort((a, b) => a.t - b.t);
    if (loop) {
      const first = keys[0];
      const last = keys[keys.length - 1];
      if (last.t < clip.dur) keys.push({ t: clip.dur + first.t, v: first.v, ease: first.ease });
      if (first.t > 0) keys.unshift({ t: last.t - clip.dur, v: last.v });
    }
    // Tangentes monótonas: frena en los extremos y fluye por las claves intermedias.
    if (k.endsWith('.eo') || k.endsWith('.wk')) snapEyes(keys);
    const n = keys.length;
    const slope = (i) => (keys[i + 1].v - keys[i].v) / Math.max(1e-6, keys[i + 1].t - keys[i].t);
    keys.forEach((key, i) => {
      let a = i > 0 ? slope(i - 1) : 0;
      let b = i < n - 1 ? slope(i) : 0;
      if (loop && n > 2) { if (i === 0) a = slope(n - 2); if (i === n - 1) b = slope(0); }
      key.m = a * b <= 0 ? 0 : (2 * a * b) / (a + b);
    });
    tracks[k] = { keys, step: isStep(k) };
  }
  return { ...clip, loop, base, tracks: Object.entries(tracks) };
}

const cache = new Map();
const get = (name) => {
  if (!cache.has(name)) {
    const clip = CLIPS[name];
    if (!clip) throw new Error(`Animación desconocida: ${name}`);
    cache.set(name, compile(name, clip));
  }
  return cache.get(name);
};

function sample({ keys, step }, t) {
  if (t <= keys[0].t) return keys[0].v;
  const last = keys[keys.length - 1];
  if (t >= last.t) return last.v;
  let i = 0;
  while (keys[i + 1].t <= t) i += 1;
  const a = keys[i];
  const b = keys[i + 1];
  if (step) return a.v;
  const h = b.t - a.t;
  const u = (t - a.t) / h;
  if (b.ease) return a.v + (b.v - a.v) * EASES[b.ease](u);
  const u2 = u * u;
  const u3 = u2 * u;
  return a.v * (2 * u3 - 3 * u2 + 1) + a.m * h * (u3 - 2 * u2 + u) + b.v * (3 * u2 - 2 * u3) + b.m * h * (u3 - u2);
}

// Parpadeo a intervalos irregulares, a veces doble.
function blink(t, seed) {
  const period = 3.3;
  const n = Math.floor(t / period);
  const rnd = Math.abs(Math.sin((n + seed) * 78.233) * 43758.5) % 1;
  const at = t - n * period - (0.5 + rnd * 1.9);
  const one = (d) => (d < 0 || d > 0.2 ? 1 : d < 0.07 ? 1 - d / 0.07 : d < 0.1 ? 0 : (d - 0.1) / 0.1);
  return Math.min(one(at), rnd > 0.6 ? one(at - 0.27) : 1);
}

function evaluate(clip, t, clock) {
  const pose = { ...clip.base };
  for (const [name, track] of clip.tracks) pose[name] = sample(track, t);
  // Vida: respiración, balanceo leve y parpadeo, para que nunca quede congelado.
  const amount = clip.life ?? 1;
  const breath = Math.sin(clock * 2.3);
  pose['p.st'] += 0.014 * breath * amount;
  pose['p.ly'] -= 1.5 * breath * amount;
  pose['p.ry'] -= 1.5 * breath * amount;
  pose['p.ha'] += 0.9 * Math.sin(clock * 1.1 + 1) * amount;
  pose['p.lean'] += 0.6 * Math.sin(clock * 0.9) * amount;
  pose['t.st'] += 0.016 * Math.sin(clock * 2.6 + 1) * amount;
  pose['t.ha'] += 1.1 * Math.sin(clock * 1.3) * amount;
  pose['p.eo'] *= blink(clock, 1);
  pose['t.eo'] *= blink(clock + 1.4, 7);
  return pose;
}

const FREE = () => ({ v: 0, d: 0 });
const newSim = () => ({
  pEarL: FREE(), pEarR: FREE(), pTuft: FREE(), tTuft: FREE(),
  tArmL: FREE(), tArmR: FREE(), tLegL: FREE(), tLegR: FREE(), last: null, elbows: {}
});
const spring = (s, target, k, c, push, dt, limit) => {
  s.d += (k * (target - s.v) - c * s.d + push) * dt;
  s.v = clamp(s.v + s.d * dt, -limit, limit);
};
const wrap = (a) => ((((a + 180) % 360) + 360) % 360) - 180;

// Todo lo que cuelga o rebota reacciona a la aceleración real del personaje.
function simulate(sim, { punch, toy }, dt) {
  const now = { px: punch.headW[0], py: punch.headW[1], pa: punch.headAngW, tx: toy.headW[0], ty: toy.headW[1], ta: toy.headAngW };
  const before = sim.last;
  if (!before) { sim.last = { pos: now, vel: null }; return; }
  const vel = {};
  const acc = {};
  for (const k of Object.keys(now)) {
    vel[k] = (now[k] - before.pos[k]) / dt;
    acc[k] = before.vel ? clamp((vel[k] - before.vel[k]) / dt, -9000, 9000) : 0;
  }
  sim.last = { pos: now, vel };
  spring(sim.pEarL, 0, 330, 13, -acc.pa * 0.35 + acc.py * 0.16, dt, 24);
  spring(sim.pEarR, 0, 330, 13, -acc.pa * 0.35 - acc.py * 0.16, dt, 24);
  spring(sim.pTuft, 0, 210, 9, -acc.pa * 0.5 - acc.px * 0.28, dt, 34);
  spring(sim.tTuft, 0, 170, 8, -acc.ta * 0.5 - acc.tx * 0.4, dt, 38);
  // Brazos y piernas de trapo: péndulos hacia la gravedad aparente
  const pull = clamp((Math.atan2(acc.tx, Math.max(600, 2600 - acc.ty)) * 180) / Math.PI, -70, 70);
  const down = wrap(pull - toy.root.a - toy.chest.a);
  spring(sim.tArmL, down + 10, 120, 8, 0, dt, 170);
  spring(sim.tArmR, down - 10, 110, 7.5, 0, dt, 170);
  spring(sim.tLegL, clamp(down, -55, 55) + 6, 150, 9, 0, dt, 70);
  spring(sim.tLegR, clamp(down, -55, 55) - 6, 140, 8.5, 0, dt, 70);
}

// Al cruzar la mano por delante del hombro, el codo cambia de lado. Aquí se acompaña ese cambio
// en varios cuadros para que se vea como un giro y no como un salto.
function easeElbows(sim, skeleton) {
  for (const [id, most] of [['punch', 20], ['toy', 12]]) {
    for (const arm of ['armL', 'armR']) {
      const bone = skeleton[id][arm];
      const rel = [bone.mid[0] - (bone.start[0] + bone.end[0]) / 2, bone.mid[1] - (bone.start[1] + bone.end[1]) / 2];
      const key = id + arm;
      const old = sim.elbows[key];
      if (old) {
        const [dx, dy] = [rel[0] - old[0], rel[1] - old[1]];
        const d = Math.hypot(dx, dy);
        if (d > most) { rel[0] = old[0] + (dx / d) * most; rel[1] = old[1] + (dy / d) * most; }
      }
      sim.elbows[key] = rel;
      bone.mid = [(bone.start[0] + bone.end[0]) / 2 + rel[0], (bone.start[1] + bone.end[1]) / 2 + rel[1]];
    }
  }
}

const STEP = 1 / 60;
const BLEND = 0.22;

// Con `live`, además mira hacia donde le señalen (look), hace gestos sueltos, descansa un momento entre
// vuelta y vuelta (clip.calm) y al terminar una reacción vuelve a lo suyo (onEnd).
export class Player {
  constructor(name, { live = false } = {}) {
    this.sim = newSim();
    this.life = live ? newLife() : null;
    this.look = null; // punto del dibujo al que mira
    this.onEnd = null; // al terminar cada vuelta: devuelve a cuál pasar, o nada para seguir con la misma
    this.clock = 0;
    this.left = 0;
    this.set(name);
  }

  // Cambia de animación mezclando desde la pose actual, sin saltos.
  set(name, blend = BLEND) {
    this.from = this.pose ? { ...this.pose } : null;
    // Si lo interrumpen a media voltereta, termina el giro por el lado corto
    if (this.from) for (const k of ['p.jr', 't.jr']) if (Math.abs(this.from[k]) > 180) this.from[k] = wrap(this.from[k]);
    this.mixT = 0;
    this.blend = blend;
    this.name = name;
    this.clip = get(name);
    // Cambiar de los brazos al suelo (o al revés) se ve como un saltito
    this.leap = this.life && this.from && Math.abs(this.from['t.c'] - this.clip.base['t.c']) > 0.5 ? 70 : 0;
    this.t = 0;
    this.pause = 0;
    this.advance(0);
  }

  advance(dt) {
    this.clock += dt;
    if (this.pause > 0) this.pause -= dt;
    else this.t += dt * (this.life?.rate || 1);
    if (this.t >= this.clip.dur) {
      const follow = !this.clip.next && this.onEnd?.(this.name);
      if (follow) { this.set(follow, 0.4); return; }
      if (this.clip.loop) {
        this.t %= this.clip.dur;
        if (this.life && this.clip.calm) { this.t = 0; this.pause = 2.5 + Math.random() * 2; }
      }
      else if (this.clip.next) {
        const extra = this.t - this.clip.dur;
        this.from = this.pose;
        this.mixT = 0;
        this.name = this.clip.next;
        this.clip = get(this.clip.next);
        this.t = extra;
      } else this.t = this.clip.dur;
    }
    const pose = evaluate(this.clip, this.t, this.clock);
    if (this.from) {
      this.mixT += dt;
      const k = clamp(this.mixT / this.blend, 0, 1);
      const w = k * k * (3 - 2 * k);
      for (const name of Object.keys(pose)) if (!isStep(name)) pose[name] = this.from[name] + (pose[name] - this.from[name]) * w;
      if (this.leap) pose['t.jy'] -= Math.sin(k * Math.PI) * this.leap;
      if (k >= 1) this.from = null;
    }
    this.pose = pose;
    this.skeleton = solve(this.life ? enliven(this, { ...pose }, dt) : pose, this.sim, this.clock);
    if (dt > 0) {
      easeElbows(this.sim, this.skeleton);
      simulate(this.sim, this.skeleton, dt);
    }
  }

  // Avanza en pasos fijos para que la física sea igual en cualquier pantalla.
  tick(seconds) {
    this.left = Math.min(this.left + seconds, 0.1);
    while (this.left >= STEP) { this.advance(STEP); this.left -= STEP; }
    return this.skeleton;
  }

  // Salta a un instante simulando lo anterior (movimiento reducido y revisión cuadro por cuadro).
  seek(time) {
    while (this.clock < time - 1e-6) this.advance(STEP);
    return this.skeleton;
  }
}
