// Más actuaciones del peluche por su cuenta. El formato de las claves está explicado en clips.js.
import { PROP } from './rig.js';
import { T_BOX, T_SIT, solo, beat } from './stances.js';

const toy = (clip) => ({ cast: 'toy', box: T_BOX, ...clip, keys: solo(clip.keys) });

export const TOY_CLIPS = {
  // Cuelga de un globo: flota, patalea y se balancea
  toyBalloon: toy({
    box: [-120, -374, 262, 392], dur: 5, still: 0.8,
    base: [null, { zr: 2, rx: 24, ry: -56, limp: 0 }, { prop: PROP.balloon }],
    keys: [
      [0, { jy: -34, jx: -8, jr: -7, y: -50, lx: 22, ly: 44, rx: 22, ry: -56, flx: 14, fly: -4, frx: 14, fry: -4, flr: 26, frr: 26, ha: 8, ty: 0.3, ey: 0.6, ex: -0.3, mo: 0.3, eo: 1 }],
      [0.6, { flx: 24, fly: -14, frx: 8, fry: 0 }], [1.2, { jy: -54, jx: 8, jr: 7, flx: 8, fly: 0, frx: 24, fry: -14, ha: -4, lx: 34, ly: 20, mo: 0.7, ey: 0.2 }], [1.8, { flx: 24, fly: -14, frx: 8, fry: 0 }],
      [2.5, { jy: -36, jx: -6, jr: -6, flx: 10, fly: -2, frx: 18, fry: -8, lx: 44, ly: -24, ha: 9, ty: -0.3, ey: -0.2, ex: 0, mo: 0.9 }], [2.75, { lx: 34, ly: -44 }], [3, { lx: 46, ly: -22 }], [3.25, { lx: 34, ly: -44, flx: 20, fly: -10, frx: 10, fry: -2 }],
      [3.8, { jy: -56, jx: 6, jr: 6, lx: 30, ly: 30, ha: -3, ty: 0.2, flx: 10, frx: 20, mo: 0.5, ey: 0.3 }], [4.4, { flx: 22, fly: -12, frx: 10, fry: -2 }]
    ]
  }),
  // En patineta: se impulsa, se inclina y hace equilibrio
  toySkate: toy({
    box: [-108, -232, 216, 252], dur: 4, still: 1.6, extra: 'wind',
    base: [null, { jy: -18, zr: 2, zl: 2 }, { prop: PROP.skate, py: -22, shade: 1 }],
    keys: [
      [0, { jx: 0, jr: 4, lean: 8, x: 2, y: -42, flx: 26, frx: 26, fly: -13, fry: -13, flr: 0, lx: 44, ly: 20, rx: 46, ry: 4, ha: -6, mo: 0.5, ty: 0, eo: 1, br: 0.4 }, { pr: 0 }],
      // impulso con el pie de atrás
      [0.35, { flx: 44, fly: 6, flr: 20, lean: 14, lx: 40, ly: 34, rx: 40, ry: -16 }], [0.62, { flx: 62, fly: -4, flr: 46, jx: 6 }], [0.95, { flx: 26, fly: -13, flr: 0, lean: 4, jx: 10, y: -46 }],
      [1.3, { jr: -4, lean: -6, y: -34, lx: 50, ly: -12, rx: 50, ry: 18, ha: 8, mo: 0.9 }, { pr: 0 }], [1.6, { jr: -9, jx: 2, lx: 52, ly: -4, rx: 48, ry: -22 }, { pr: -7 }], [1.95, { jr: -2, lx: 48, ly: -18, rx: 50, ry: 10 }, { pr: 0 }],
      [2.4, { jr: 5, lean: 6, jx: -8, y: -36, lx: 48, ly: 22, rx: 50, ry: -16, ha: -8 }], [2.8, { jr: 0, y: -50, lean: 0, lx: 42, ly: -38, rx: 42, ry: -38, ha: 0, mo: 1, jx: -4, eo: 1 }], [2.9, { eo: 0 }], [3.2, { y: -44, lx: 36, ly: -46, rx: 36, ry: -46, eo: 0 }], [3.35, { eo: 1 }], [3.6, { jx: -2, lean: 4, lx: 44, ly: 10, rx: 46, ry: 8, mo: 0.6 }]
    ]
  }),
  // Lee su propio librito, se ríe de lo que lee y sigue
  toyRead: toy({
    dur: 5.2, still: 0.5,
    base: [null, { ...T_SIT, zl: 1, zr: 1 }, { prop: PROP.tbook, py: -4 }],
    keys: [
      [0, { lx: 24, ly: 34, rx: 24, ry: 34, ha: -3, ty: 0.6, ey: 0.8, ex: -0.8, tx: -0.2, mo: 0, eo: 1, hy: 0, lean: 0, br: 0 }, { pr: 0, py: -4 }],
      [0.8, { ex: 0.7, tx: 0.1 }], [0.95, { ex: -0.8, tx: -0.2 }], [1.7, { ex: 0.7, tx: 0.2, ha: 2 }], [1.85, { ex: -0.7 }], [2.4, { ex: 0.3, ha: 3, eo: 1 }],
      // se ríe
      [2.65, { br: 0.8, hy: -4, ty: 0.2, mo: 0.6, eo: 1 }, { pr: 0 }], [2.8, { eo: 0, hy: 3, mo: 0.9, ha: 9, lean: 3 }, { py: 0, pr: 5 }], [2.95, { hy: -2 }], [3.1, { hy: 3, ha: -5 }], [3.25, { hy: -2 }], [3.4, { hy: 3, ha: 8, eo: 0, mo: 0.8, lean: 3 }, { pr: 4 }],
      // te lo cuenta
      [3.6, { eo: 1 }], [3.8, { hy: 0, ty: -0.1, ey: 0, ex: 0, tx: 0, ha: 7, mo: 0.6, lean: 0 }, { py: 2, pr: 0 }], [4.4, { ha: 2, mo: 0.4, br: 0.5 }, { py: 2 }], [4.8, { mo: 0, br: 0, ty: 0.5, ey: 0.6, ex: -0.5 }, { py: -4 }]
    ]
  }),
  // Riega una maceta hasta que sale la flor
  toyPlant: toy({
    box: [-116, -210, 228, 224], dur: 6, still: 4.4,
    base: [null, { jx: -46, zr: 2, rh: 0 }, { prop: PROP.can }],
    keys: [
      [0, { rx: 39, ry: 14, lx: 12, ly: 50, lean: 0, ha: 0, tx: 0.4, ty: 0.3, ex: 0.7, ey: 0.6, mo: 0, y: -50, br: 0, jy: 0, eo: 1 }, { pa: 0, pour: 0, grow: 0 }],
      [0.6, { rx: 53, ry: -16, lean: 6, ha: 5, tx: 0.7, y: -46 }, { pa: 4, pour: 0 }], [0.9, { rx: 55, ry: -22, lean: 7 }, { pa: 30, pour: 1, grow: 0.02 }],
      [1.7, { rx: 53, ry: -26, ha: 8 }, { pa: 35, grow: 0.3 }], [2.5, { rx: 56, ry: -21, ha: 4 }, { pa: 31, grow: 0.58, pour: 1 }], [2.75, { rx: 51, ry: -12, lean: 5 }, { pa: 4, pour: 0 }],
      [3.1, { rx: 39, ry: 16, lean: 3, ha: 7, br: 0.5, lx: 12, ly: 50, y: -50 }, { pa: 0, grow: 0.62 }],
      // florece
      [3.6, { y: -36, lean: 0, br: 0.2, mo: 0.2, jy: 0 }, { grow: 0.66 }], [4, { y: -54, jy: [-30, 'up'], lx: 44, ly: -38, rx: 39, ry: 10, mo: 1, br: 1, ha: 0, ty: 0 }, { grow: 1, pa: -6 }], [4.28, { jy: [0, 'down'] }], [4.4, { y: -40, jy: 0, lx: 38, ly: -44 }], [4.7, { y: -52, lx: 46, ly: -30, ha: -6, tx: 0.2, ex: 0, ey: 0, mo: 0.9 }], [5.1, { lx: 36, ly: -44, ha: 2, mo: 0.7 }, { grow: 1, pa: -4 }], [5.6, { lx: 14, ly: 46, mo: 0.2, ex: 0.5 }, { grow: 0.9, pa: 0 }]
    ]
  }),

  // ---------- Al acertar ----------
  toyClap: toy({
    dur: 2.4, still: 0.2,
    base: [null, { zl: 2, zr: 2, mo: 0.8 }],
    keys: [
      ...beat(0, 2.2, 0.2, [{ lx: 20, ly: 0, rx: 20, ry: 0, y: -53 }], [{ lx: -13, ly: 12, rx: -13, ry: 12, y: -47 }]),
      [0, { ha: -8, jy: 0, eo: 1, lean: -3 }], [0.5, { ha: 8, lean: 3 }], [0.9, { eo: 1 }], [1, { ha: -8, lean: -3, eo: 0 }], [1.4, { jy: 0, ha: 0, lean: 0, flx: 17, frx: 17, fly: -11, fry: -11 }], [1.65, { jy: [-38, 'up'], flx: 34, frx: 34, fly: -22, fry: -22 }], [1.9, { jy: [0, 'down'], flx: 17, frx: 17, fly: -11, fry: -11, ha: 6, eo: 0 }], [2.05, { eo: 1 }]
    ]
  }),
  // Voltereta en el aire
  toySpin: toy({
    box: [-100, -236, 200, 250], dur: 2.8, still: 1.35,
    keys: [
      [0, { y: -50, jy: 0, jr: 0, lx: 14, ly: 46, rx: 14, ry: 46, mo: 0.4, flx: 17, frx: 17, fly: -11, fry: -11, flr: 0, frr: 0, st: 1, ha: 0, eo: 1, ty: 0, br: 0, zl: 1, zr: 1 }],
      [0.28, { y: -27, st: 0.9, lx: 40, ly: 44, rx: 40, ry: 44, ty: 0.4, jy: 0, jr: 0, mo: 0.1 }], [0.4, { y: -54, st: 1.06, jy: 0, jr: 0, lx: 34, ly: -48, rx: 34, ry: -48, fly: -8, fry: -8, flr: 34, frr: 34, eo: 1 }],
      [0.48, { eo: 0 }], [0.66, { jy: [-72, 'up'], lx: 10, ly: 20, rx: 10, ry: 20, flx: 22, frx: 22, fly: -38, fry: -38, mo: 0.9, zl: 2, zr: 2 }], [0.92, { jr: [360, 'lin'], jy: [0, 'down'], lx: 40, ly: 0, rx: 40, ry: 0, flx: 22, frx: 22, fly: -10, fry: -10, flr: 0, frr: 0, y: -50 }],
      [0.93, { jr: [0, 'hold'] }], [1.04, { y: -28, st: 0.9, lx: 50, ly: 6, rx: 50, ry: 6, jr: 0, eo: 0 }], [1.14, { eo: 1 }],
      // ¡tarán!
      [1.35, { y: -55, st: 1.03, lx: 46, ly: -36, rx: 46, ry: -36, mo: 1, ha: 6, fly: -11, fry: -11, flx: 24, frx: 24, br: 1, jr: 0 }], [1.7, { y: -50, lx: 48, ly: -32, rx: 48, ry: -32, ha: -5 }], [2.05, { y: -53, lx: 46, ly: -36, rx: 46, ry: -36, ha: 6, mo: 0.9 }], [2.4, { y: -50, mo: 0.6, ha: 2, br: 0.4, lx: 34, ly: 8, rx: 34, ry: 8 }]
    ]
  }),

  // ---------- Al fallar ----------
  // Se tapa los ojos, espía entre los brazos y se anima
  toyPeek: toy({
    dur: 4.4, still: 1.7,
    base: [null, { zl: 2, zr: 2, ms: 0.2, mw: 0.7 }],
    keys: [
      [0, { lx: 14, ly: 46, rx: 14, ry: 46, ha: 0, ty: 0, hy: 0, y: -50, br: 0.5, mo: 0.2, eo: 1, lean: 0, ex: 0, ms: 0.2, mw: 0.7 }],
      [0.25, { lx: -4, ly: -42, rx: -4, ry: -42, ha: -5, ty: 0.4, hy: 5, y: -42, mo: 0, eo: 0 }],
      [0.45, { ha: 6 }], [0.65, { ha: -6 }], [0.85, { ha: 5 }], [1.1, { ha: 0, lx: -4, ly: -42, rx: -4, ry: -42, ty: 0.4, mo: 0, eo: 0 }],
      // espía con un ojo
      [1.45, { rx: 22, ry: -26, ha: 8, ex: 0.3, ty: 0.2, br: 0.8, eo: 1 }], [2.1, { rx: 22, ry: -26, ha: 6, ex: 0.2, lx: -4, ly: -42, eo: 1 }], [2.3, { rx: -4, ry: -42, ha: -3, eo: 0, mo: 0 }], [2.6, { rx: -4, ry: -42, lx: -4, ly: -42, ha: 0, y: -42, hy: 5, ms: 0.2, mw: 0.7, eo: 0, mo: 0 }],
      [2.95, { lx: 40, ly: -24, rx: 40, ry: -24, y: -54, hy: 0, mo: 0.7, ms: 1, mw: 1, ha: 5, br: 0.8, ex: 0, eo: 1 }], [3.2, { lx: 34, ly: -40, rx: 34, ry: -40, ha: -4 }], [3.45, { lx: 42, ly: -26, rx: 42, ry: -26, ha: 5, mo: 0.6 }], [3.9, { lx: 16, ly: 44, rx: 16, ry: 44, mo: 0.2, ms: 0.5, y: -50, ha: 0 }]
    ]
  }),

  // Voltereta corta al tocarlo
  toyFlip: toy({
    dur: 1.5, loop: false, still: 0.6,
    keys: [
      [0, { y: -50, jy: 0, jr: 0, lx: 12, ly: 50, rx: 12, ry: 50, mo: 0, st: 1, flx: 17, frx: 17, fly: -11, fry: -11, eo: 1, ty: 0 }],
      [0.18, { y: -27, st: 0.9, lx: 40, ly: 42, rx: 40, ry: 42, ty: 0.4, jy: 0, jr: 0 }], [0.3, { y: -54, st: 1.05, jy: 0, jr: 0, lx: 34, ly: -46, rx: 34, ry: -46, eo: 1 }], [0.36, { eo: 0 }],
      [0.54, { jy: [-64, 'up'], lx: 10, ly: 20, rx: 10, ry: 20, flx: 22, frx: 22, fly: -36, fry: -36, mo: 1, ty: 0 }], [0.78, { jy: [0, 'down'], jr: [-360, 'lin'], y: -50, flx: 20, frx: 20, fly: -10, fry: -10, lx: 46, ly: 0, rx: 46, ry: 0 }], [0.79, { jr: [0, 'hold'] }],
      [0.9, { y: -30, st: 0.92, jr: 0, fly: -11, fry: -11, eo: 0 }], [1, { eo: 1 }], [1.12, { y: -54, st: 1, lx: 42, ly: -34, rx: 42, ry: -34, mo: 0.8 }], [1.46, { y: -50, mo: 0.2, lx: 12, ly: 50, rx: 12, ry: 50 }]
    ]
  })
};
