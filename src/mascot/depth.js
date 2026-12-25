// Profundidad de cada actuación: cuánto gira el torso (yw, en grados) y cuánto se acerca cada mano (lz, rz).
// Va aparte para no tocar las claves: [segundo, canales de Punch]. El peluche la hereda cuando copia a Punch.
const DEPTH = {
  wave: [[0, { yw: 0, rz: 0 }], [0.3, { yw: 7, rz: -0.2 }], [0.62, { yw: -7, rz: 0.35 }], [0.84, { rz: 0.6 }], [1.08, { rz: 0.3 }], [1.32, { rz: 0.6 }], [1.56, { rz: 0.3 }], [1.8, { rz: 0.6, yw: -7 }], [2.4, { yw: 2, rz: 0 }], [2.75, { yw: 0 }], [4.7, { yw: 0, rz: 0 }]],
  fist: [[0, { yw: 0, rz: 0 }], [0.3, { yw: -13, rz: -0.25 }], [0.6, { yw: 13, rz: 0.8 }], [0.95, { yw: 11, rz: 0.7 }], [1.25, { yw: -8, rz: 0 }], [2, { yw: -5, rz: 0.1 }], [2.3, { yw: 0, rz: 0 }]],
  highfive: [[0, { yw: 0, rz: 0 }], [0.2, { yw: 16, rz: -0.4 }], [0.46, { yw: -4, rz: 0.4 }], [0.68, { yw: -12, rz: 1 }], [0.86, { yw: -4, rz: 0.45 }], [1.08, { rz: 0.85 }], [1.3, { yw: -4, rz: 0.5 }], [1.7, { yw: 0, rz: 0 }], [2.2, { yw: 0, rz: 0 }]],
  kiss: [[0, { yw: 0, rz: 0 }], [0.62, { yw: 9, rz: 0 }], [1.1, { yw: 9, rz: 0.1 }], [1.4, { yw: -9, rz: 0.75 }], [2.4, { yw: -7, rz: 0.6 }], [3.2, { yw: 0, rz: 0 }]],
  again: [[0, { yw: 0, rz: 0 }], [1.05, { yw: 0, rz: 0 }], [1.3, { yw: -6, rz: 0.4 }], [2.04, { yw: 11, rz: 0.55 }], [2.3, { yw: -9, rz: -0.1 }], [2.8, { yw: -5, rz: 0 }], [3.3, { yw: 0, rz: 0 }]],
  idea: [[0, { yw: 0, rz: 0, rf: 0 }], [0.45, { yw: 7, rz: 0.2, rf: 1 }], [1.75, { yw: -7, rz: 0.2, rf: 1 }], [1.95, { yw: 9, rf: 0.5 }], [2.2, { yw: -8, rz: 0.15, rf: 0 }], [3.4, { yw: -4, rz: 0.15 }], [3.9, { yw: 0, rz: 0 }]],
  surprise: [[0, { lz: 0, rz: 0 }], [0.18, { lz: 0.1, rz: 0.1 }], [0.38, { lz: 0.7, rz: 0.7 }], [0.7, { lz: 0.4, rz: 0.4 }], [0.95, { lz: 0.1, rz: 0.1 }], [1.6, { lz: 0, rz: 0 }]],
  bighug: [[0, { lz: 0.75, rz: 0.75 }], [0.3, { lz: 0.8, rz: 0.8 }], [0.6, { lz: 0.1, rz: 0.1 }], [2.5, { lz: 0.1, rz: 0.1 }], [2.75, { lz: 0.45, rz: 0.45 }]],
  muscles: [[0, { yw: 0 }], [0.7, { yw: -14 }], [1.4, { yw: 14 }], [2.1, { yw: -10 }], [2.8, { yw: 0 }]],
  disco: [[0, { yw: 0 }], [0.5, { yw: -13 }], [1, { yw: 13 }], [1.5, { yw: -13 }], [2, { yw: 13 }], [2.4, { yw: 0 }]]
};
export const deepen = (name, clip) => (DEPTH[name] ? { ...clip, keys: [...clip.keys, ...DEPTH[name].filter(([t]) => t < clip.dur)] } : clip);
