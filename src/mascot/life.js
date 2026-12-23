// Vida propia: lo que hace la mascota «sin que se lo pidan», encima de cualquier actuación.
// Gestos pequeños a destiempo (una mirada, una ceja, una oreja) y la vista que sigue al dedo o al ratón.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, k) => a + (b - a) * k;
const between = (a, b) => a + Math.random() * (b - a);

// [canales que cambian de lado, canales que no, segundos, sacudida de orejas]
const GESTURES = [
  [{ 'p.ex': 0.6, 'p.tx': 0.2, 'p.ha': 2 }, {}, 1.1],
  [{ 'p.ha': 6 }, { 'p.br': 0.25 }, 1.3],
  [{ 'p.ex': 0.3 }, { 'p.br': 0.7, 'p.hy': -3 }, 0.7],
  [{}, { 'p.ty': 0.28, 'p.hy': 3 }, 0.55],
  [{ 'p.ha': 2 }, {}, 0.5, 1],
  [{ 'p.x': 4, 'p.lean': 1.8, 'p.ha': -3 }, {}, 1.6],
  [{}, { 'p.ms': 0.3, 'p.mw': 0.08, 'p.br': 0.3 }, 1],
  [{}, { 'p.st': 0.022, 'p.hy': -3 }, 1.4],
  [{ 't.ex': 0.7, 't.tx': 0.25, 't.ha': 5 }, {}, 1],
  [{ 't.ha': 9 }, { 't.br': 0.4 }, 0.9],
  [{ 'p.tx': -0.22, 'p.ex': -0.5, 't.tx': 0.2 }, { 't.ty': -0.2 }, 1.2],
  [{}, { 't.hy': -3, 't.ms': 0.2 }, 0.5]
];
const LIMIT = { tx: 1, ty: 1, ex: 1, ey: 1 };

export const newLife = () => ({ rate: between(0.86, 0.94), wait: between(0.8, 2.2), now: null, last: null, gaze: 0, gx: 0, gy: 0 });

export function enliven(player, pose, dt) {
  const me = player.life;
  // Gestos: uno a la vez, con pausas distintas y sin repetir el último
  if (me.now) {
    const g = me.now;
    g.t += dt;
    const k = clamp(g.t / g.dur, 0, 1);
    const w = Math.sin(k * Math.PI) ** 1.4 * g.size;
    for (const [c, v] of Object.entries(g.move[0])) pose[c] += v * w * g.side;
    for (const [c, v] of Object.entries(g.move[1])) pose[c] += v * w;
    if (k >= 1) { me.now = null; me.wait = between(0.7, 3.4); }
  } else if ((me.wait -= dt) <= 0) {
    let move;
    do move = GESTURES[Math.floor(Math.random() * GESTURES.length)]; while (move === me.last);
    me.last = move;
    const side = Math.random() < 0.5 ? -1 : 1;
    me.now = { move, side, size: between(0.65, 1.1), dur: move[2] * between(0.85, 1.25), t: 0 };
    if (move[3]) (side > 0 ? player.sim.pEarR : player.sim.pEarL).d += 300 * side;
  }

  // Mirada: la vista va primero y la cabeza acompaña
  const { look, skeleton } = player;
  me.gaze += ((look ? player.clip.gaze ?? 0.85 : 0) - me.gaze) * Math.min(1, dt * (look ? 9 : 3));
  if (skeleton && me.gaze > 0.01) {
    if (look) {
      const k = Math.min(1, dt * 11);
      const [x, y] = player.clip.cast === 'toy' ? skeleton.toy.headW : skeleton.punch.headW;
      me.gx += (clamp((look[0] - x) / 230, -1, 1) - me.gx) * k;
      me.gy += (clamp((look[1] - y + 50) / 230, -1, 1) - me.gy) * k;
    }
    const w = me.gaze;
    for (const [who, turn] of [['p', 0.75], ['t', 0.8]]) {
      pose[`${who}.ex`] = mix(pose[`${who}.ex`], me.gx, w);
      pose[`${who}.ey`] = mix(pose[`${who}.ey`], me.gy, w);
      pose[`${who}.tx`] = mix(pose[`${who}.tx`], me.gx * turn, w * 0.8);
      pose[`${who}.ty`] = mix(pose[`${who}.ty`], me.gy * 0.7, w * 0.7);
      pose[`${who}.ha`] += me.gx * 4 * w;
    }
  }
  for (const who of ['p', 't']) for (const c in LIMIT) pose[`${who}.${c}`] = clamp(pose[`${who}.${c}`], -LIMIT[c], LIMIT[c]);
  return pose;
}
