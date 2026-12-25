// Lo que el cuerpo hace solo cuando se mueve: el torso sigue a la cabeza con retraso, los ojos se cierran un instante
// en los giros rápidos, el cuerpo se aplasta al frenar y las muñecas llegan después que el brazo.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ramp = (v, a, b) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const wrap = (a) => ((((a + 180) % 360) + 360) % 360) - 180;
const free = () => ({ v: 0, d: 0 });
const spring = (s, target, k, c, push, dt, limit) => { s.d += (k * (target - s.v) - c * s.d + push) * dt; s.v = clamp(s.v + s.d * dt, -limit, limit); };
export const newFollow = () => ({ p: { turn: free(), mass: free(), y: null, vy: null, tx: null, w: 0 }, t: { turn: free(), mass: free(), y: null, vy: null, tx: null, w: 0 }, wrist: { punchL: free(), punchR: free(), toyL: free(), toyR: free() }, aim: {} });

const BODY_TURN = 11; // grados que el torso acompaña a la cabeza

export function follow(me, pose, dt) {
  for (const id of ['p', 't']) {
    const s = me[id];
    const get = (c) => pose[`${id}.${c}`];
    const tx = get('tx');
    const y = get('y') + get('jy');
    if (dt > 0) {
      const fast = s.tx == null ? 0 : ramp(Math.abs(tx - s.tx) / dt, 1.8, 4.6);
      s.w += (fast - s.w) * Math.min(1, dt * 26);
      spring(s.turn, tx, 90, 13, 0, dt, 1.2);
      const vy = s.y == null || Math.abs(y - s.y) > 26 ? null : (y - s.y) / dt;
      const acc = vy == null || s.vy == null ? 0 : clamp((vy - s.vy) / dt, -5200, 5200);
      spring(s.mass, 0, 420, 21, acc * 0.0075, dt, 0.065);
      s.y = y; s.vy = vy; s.tx = tx;
    }
    pose[`${id}.yb`] = s.turn.v * BODY_TURN;
    const loose = id === 't' ? 1 - clamp(get('c'), 0, 1) : 1; // en brazos, el peluche no pesa
    pose[`${id}.st`] += s.mass.v * loose;
    // La cabeza gira en arco: baja un poco a medio camino, con un parpadeo
    pose[`${id}.ty`] += 0.2 * s.w;
    pose[`${id}.hy`] += (id === 'p' ? 4 : 2) * s.w;
    pose[`${id}.eo`] *= 1 - 0.8 * s.w;
  }
  return pose;
}

// `held(id, lado)`: manos ocupadas, que no se sueltan
export function wrists(me, skeleton, dt, held) {
  for (const [id, most] of [['punch', 17], ['toy', 11]]) {
    for (const s of ['L', 'R']) {
      const key = id + s;
      const { aim } = skeleton[id][`arm${s}`];
      const speed = me.aim[key] == null ? 0 : wrap(aim - me.aim[key]) / dt;
      me.aim[key] = aim;
      spring(me.wrist[key], held(id, s) ? 0 : clamp(-speed * 0.035, -most, most), 170, 21, 0, dt, most);
      const c = s === 'L' ? 'lh' : 'rh';
      skeleton[id].q[c] += (s === 'L' ? 1 : -1) * me.wrist[key].v;
    }
  }
}
