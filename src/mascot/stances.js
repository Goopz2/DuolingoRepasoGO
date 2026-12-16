// Encuadres y posturas que comparten las actuaciones
export const P_BOX = [-190, -440, 380, 460];
export const T_BOX = [-94, -210, 188, 224];

// Peluche en el brazo izquierdo y peluche abrazado de frente
export const SIDE = { c: 1, jx: -84, jy: -24, jr: -7, limp: 0.45, z: 2 };
export const SIDE_ARM = { zl: 4, gl: 1, glx: -30, gly: -62, lh: 150, lo: 0.25 };
export const HUG = { c: 1, jx: -14, jy: -10, jr: -5, limp: 0.5, z: 2 };
export const HUG_ARMS = { zl: 3, zr: 3, gl: 1, gr: 1, glx: 4, gly: -80, grx: 18, gry: -62, lo: 0.2, ro: 0.2 };
export const SIT = { y: -40, flx: 84, frx: 84, fly: -15, fry: -15, flr: 14, frr: 14, zleg: 1 };
export const T_SIT = { y: -22, flx: 36, frx: 36, fly: -10, fry: -10, flr: 12, frr: 12, zleg: 1 };

// Claves en las que solo actúa el peluche
export const solo = (keys) => keys.map(([t, toy, scene]) => [t, null, toy, scene]);

// Repite dos poses a ritmo fijo: teclear, rasguear, aplaudir…
export const beat = (from, to, step, a, b) => {
  const keys = [];
  for (let i = 0; from + i * step <= to + 1e-6; i += 1) keys.push([Math.round((from + i * step) * 1000) / 1000, ...(i % 2 ? b : a)]);
  return keys;
};
