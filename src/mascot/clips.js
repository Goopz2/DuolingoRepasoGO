// Actuaciones de Punch y su peluche. Cada clave: [segundo, Punch, peluche, escena].
// Un valor [v, 'up'|'down'|…] fija la curva con la que se llega a él; sin curva, el paso es fluido.
// Los canales están descritos en rig.js. El piso está en y = 0 y hacia arriba es negativo.
import { PROP } from './rig.js';
import { deepen } from './depth.js';

import { P_BOX, T_BOX, SIDE, SIDE_ARM, HUG, HUG_ARMS, SIT, T_SIT, solo } from './stances.js';
import { PUNCH_CLIPS } from './clips-punch.js';
import { TOY_CLIPS } from './clips-toy.js';
import { MORE_CLIPS } from './clips-more.js';

export const CLIPS = {
  // Descanso: de pie, con el peluche en brazos. Solo respira y parpadea (la tienda).
  rest: {
    box: P_BOX, dur: 6, still: 0.2, life: 1.15,
    base: [{ ...SIDE_ARM, zr: 1, rx: 15, ry: 106, ro: 0.28, ms: 0.9 }, { ...SIDE, limp: 0.35, tx: 0.15 }],
    keys: [[0, { tx: 0 }, { ha: 0 }], [3, { tx: 0.06 }, { ha: 2 }]]
  },
  // Descansos: lo que hacen después de actuar, mientras la persona lee
  toyRest: {
    cast: 'toy', box: T_BOX, dur: 6, still: 0.2, life: 1.15,
    base: [null, { zr: 2, lx: 12, ly: 52, rx: 10, ry: 52, ms: 0.9 }],
    keys: solo([[0, { ha: 0, tx: 0 }], [2.6, { ha: 2.5, tx: 0.08 }], [4.4, { ha: -1.5, tx: -0.04 }]])
  },
  proud: {
    box: [-290, -620, 580, 650], dur: 5, still: 0.2, life: 1.15,
    base: [{ ...SIDE_ARM, zr: 1, rx: 15, ry: 106, ro: 0.28, ms: 1, flx: 44, frx: 44 }, { ...SIDE, k: 1.05, limp: 0.3, tx: 0.15 }, { prop: PROP.cape }],
    keys: [[0, { tx: 0, ha: 0 }, { ha: 0 }], [2.4, { tx: 0.08, ha: 3 }, { ha: 4 }]]
  },
  // Saluda con el brazo entero y luego comparte la risa con su peluche
  wave: {
    box: P_BOX, dur: 5.4, still: 1.25,
    base: [{ ...SIDE_ARM, zr: 2 }, SIDE],
    keys: [
      [0, { y: -92, x: 0, lean: 0, ha: 0, tx: 0, ty: 0, rx: 14, ry: 106, ro: 0.3, rh: 0, mo: 0, br: 0, eo: 1, ex: 0, ey: 0 }, { ha: 0, tx: 0.2, ty: 0, mo: 0, eo: 1, lx: 10, ly: 54, limp: 0.45 }],
      [0.3, { y: -78, x: 3, lean: -4, ha: -5, rx: 2, ry: 98, ty: 0.15 }, { ha: -3 }],
      [0.62, { y: -97, x: -5, lean: 5, ha: 9, tx: 0.25, ty: -0.1, rx: 88, ry: -72, ro: 1, rh: 8, mo: 0.7, br: 1 }, { ha: 8, mo: 0.6 }],
      [0.84, { y: -92, rx: 118, ry: -38, rh: -26, lean: 6, ha: 11 }, { ha: 6 }],
      [1.08, { y: -95, rx: 78, ry: -84, rh: 24, lean: 2, ha: 5 }, { ha: 1 }],
      [1.32, { y: -91, rx: 120, ry: -38, rh: -26, lean: 6, ha: 11 }, { ha: 7 }],
      [1.56, { y: -95, rx: 78, ry: -84, rh: 24, lean: 2, ha: 5 }, { ha: 1 }],
      [1.8, { y: -91, rx: 118, ry: -38, rh: -26, lean: 6, ha: 11, mo: 0.7 }, { ha: 7, mo: 0.6 }],
      [2.04, { y: -94, rx: 82, ry: -78, rh: 18, lean: 2, ha: 4 }, { ha: 2 }],
      [2.4, { y: -88, x: 2, rx: 56, ry: 50, rh: 0, lean: -1, ha: -1, mo: 0.15, br: 0.2, ro: 0.5, tx: 0.1 }, { mo: 0, ha: 0, tx: 0.2, ty: 0 }],
      [2.75, { y: -92, x: 0, rx: 12, ry: 108, ro: 0.3, tx: 0, ty: 0, ex: 0, ey: 0 }],
      // mira a su peluche, el peluche le responde
      [3.15, { y: -90, x: 5, lean: 2, ha: -11, tx: -0.85, ty: 0.4, ex: -0.7, ey: 0.7, mo: 0, eo: 1 }, { ha: 10, tx: 0.7, ty: -0.6, limp: 0.45 }],
      [3.5, { mo: 0.1 }, { limp: 0, lx: 34, ly: -20, mo: 0.2, eo: 1 }],
      [3.7, { eo: 1 }, { lx: 44, ly: -42, mo: 0.8, eo: 1 }],
      [3.8, { eo: 0 }, { eo: 0 }],
      [3.9, { y: -94, ha: -15, mo: 0.6, br: 0.8 }, { lx: 28, ly: -50, ha: 14 }],
      [4.1, { y: -90, ha: -11 }, { lx: 46, ly: -40, ha: 8 }],
      [4.3, { y: -94, ha: -15, mo: 0.6 }, { lx: 28, ly: -50, ha: 14, mo: 0.8 }],
      [4.56, { eo: 0 }, { eo: 0, lx: 40, ly: -30 }],
      [4.68, { eo: 1, ha: -9, mo: 0.2, br: 0.2 }, { eo: 1, ha: 6, mo: 0.2 }]
    ]
  },

  // Lanza al peluche por los aires, salta, y lo atrapa flexionando las piernas
  celebrate: {
    box: P_BOX, dur: 3.3, still: 1.05,
    base: [{ ...HUG_ARMS, glx: -32, gly: -66, grx: 32, gry: -66, eo: 1 }, { ...HUG, jx: 0, jr: 0, limp: 0.3 }],
    keys: [
      [0, { y: -92, lean: 0, ha: 0, ty: 0, st: 1, mo: 0.3, jy: 0, gl: 1, gr: 1, zl: 3, zr: 3, eo: 1, ey: 0, br: 0, flx: 42, frx: 42, fly: -16, fry: -16, flr: 0, frr: 0 }, { c: 1, jx: 0, jy: -2, jr: 0, limp: 0.3, mo: 0.2, eo: 1, z: 2 }],
      [0.34, { y: -50, ha: 0, ty: 0.5, st: 0.95, mo: 0, br: -0.4, flr: 8, frr: 8 }, { jy: -22, mo: 0 }],
      [0.44, { y: -62, gl: 1, gr: 1 }, { jy: -28, limp: 0.5 }],
      [0.54, { y: -100, st: 1.07, ty: -0.6, ey: -0.9, br: 1, mo: 0.9, jy: 0, gl: 1, gr: 1, flr: 0, frr: 0 }, { c: 1, jy: -132, mo: 0.8 }],
      [0.6, { gl: 0.5, gr: 0.5, lx: 58, ly: -60, rx: 58, ry: -60, lo: 0.9, ro: 0.9, zl: 2, zr: 2 }, { c: 0, jx: 0, jy: -250, jr: 0, limp: 1 }],
      [0.72, { gl: 0, gr: 0, lx: 72, ly: -82, rx: 72, ry: -82, fly: -10, fry: -10, flr: 34, frr: 34, flx: 34, frx: 34 }, { eo: 0, jy: [-366, 'lin'] }],
      [0.88, { jy: [-46, 'up'], ty: -0.9, st: 1.04, flx: 62, frx: 62, fly: -34, fry: -34 }],
      [1.08, { lx: 78, ly: -70, rx: 78, ry: -70 }, { jy: [-452, 'up'] }],
      [1.2, { jy: [0, 'down'], y: -90, fly: -14, fry: -14, flx: 46, frx: 46, flr: 10, frr: 10 }, { jy: -452 }],
      [1.32, { y: -64, st: 0.96, jy: 0, fly: -16, fry: -16, flr: 0, frr: 0 }, { eo: 0 }],
      [1.5, { y: -94, st: 1, lx: 50, ly: -14, rx: 50, ry: -14, ty: -0.6, ey: -0.8, zl: 3, zr: 3 }, { eo: 1 }],
      [1.6, { gl: 0, gr: 0, ty: -0.2, mo: 0.9 }, { jy: [-212, 'down'], jr: [360, 'lin'], c: 0 }],
      [1.68, { gl: 1, gr: 1, y: -84, lo: 0.4, ro: 0.4, ey: 0.4 }, { jy: -120, limp: 1 }],
      [1.82, { y: -54, st: 0.94, ty: 0.4, br: 0.3, mo: 0.3, eo: 1 }, { c: 0, jy: 24, jr: 360 }],
      [1.83, {}, { c: 1, jy: -22, jr: [0, 'hold'] }],
      [1.92, { eo: 0 }, { eo: 1 }],
      [2.1, { y: -98, st: 1.02, lean: 3, ha: 11, ty: 0.1, mo: 0.7 }, { jy: -2, jr: -8, limp: 0.3, eo: 0, mo: 0.8 }],
      [2.4, { y: -86, lean: -4, ha: -9 }, { jr: 6 }],
      [2.7, { y: -95, lean: 4, ha: 10, mo: 0.7, eo: 0 }, { jr: -7, eo: 0 }],
      [2.95, { eo: 0, y: -90 }, { mo: 0.5 }],
      [3.05, { eo: 1, ha: 2 }, { eo: 1 }]
    ]
  },

  // Triste: solloza, y es el peluche quien lo consuela
  sad: {
    box: P_BOX, dur: 5, still: 0.5,
    base: [{ ...HUG_ARMS, y: -84, br: 0.3, ba: 1, ms: -1, mw: 0.7 }, { ...HUG, jy: -8, limp: 0.15 }, { tear: 1 }],
    keys: [
      [0, { ha: 7, ty: 0.7, ey: 0.7, ex: -0.2, bend: 3, lean: 1, hy: 6, st: 0.98, eo: 0.8, ms: -1, tx: -0.1 }, { ha: 0, ty: -0.2, tx: 0.2, rx: 8, ry: 50, ba: 0, ms: 0.2, limp: 0.3 }],
      [0.18, { hy: 1, st: 1.01 }], [0.34, { hy: 8, st: 0.97 }], [0.52, { hy: 2, st: 1.01 }], [0.68, { hy: 8, st: 0.97 }], [0.86, { hy: 3, st: 1.01 }], [1.04, { hy: 8, st: 0.97, ha: 8 }],
      // aspira por la nariz
      [1.4, { hy: -3, st: 1.04, ha: 2, ty: 0.2, eo: 0.6 }],
      [1.75, { hy: 6, st: 0.98, ha: 6, ty: 0.6, eo: 0.85 }, { limp: 0.3, rx: 8, ry: 50, ha: 2, ty: -0.3, tx: 0.2 }],
      // el peluche levanta la cabeza y le acaricia la mejilla
      [2.15, {}, { limp: 0, ha: 7, ty: -0.9, tx: 0.45, rx: 36, ry: -20, zr: 2 }],
      [2.4, { ex: -0.3, ey: 0.9 }, { rx: 38, ry: -48 }],
      [2.6, { ha: 3 }, { rx: 47, ry: -38 }],
      [2.8, { ha: 0 }, { rx: 37, ry: -50 }],
      [3, { ha: -2, ms: 0.1, eo: 0.95 }, { rx: 47, ry: -38 }],
      [3.2, { ha: -5, tx: -0.35, ty: 0.5, ms: 0.5, hy: 1 }, { rx: 37, ry: -50, ms: 1, mo: 0 }],
      [3.5, { ms: 0.6 }, { rx: 47, ry: -38, ms: 1.2, mo: 0.35 }],
      [3.9, { ha: -4, tx: -0.35, ms: 0.5, eo: 0.95 }, { rx: 38, ry: -48, mo: 0.35 }],
      [4.4, { ha: 3, tx: -0.1, ms: -0.4, hy: 3 }, { rx: 10, ry: 36, mo: 0, ha: 3, limp: 0.1 }]
    ]
  },

  // Dormido, cabecea y se despierta a medias
  sleep: {
    box: P_BOX, dur: 5.6, still: 1, extra: 'zPunch', life: 1.8,
    base: [{ ...HUG_ARMS, ...SIT, glx: 2, gly: -50, grx: 20, gry: -32, ea: -1, eo: 0, mw: 0.4, ms: 0.4, mo: 0.1 }, { ...HUG, ...T_SIT, jy: -62, jx: -18, eo: 0, ea: -1, limp: 0.2 }],
    keys: [
      [0, { ha: 3, ty: 0.3, hy: 0, lean: 0, bend: 0, eo: 0, br: 0, mo: 0.08 }, { ha: 8, ty: 0.2 }],
      [1.3, { mo: 0.22 }], [2.4, { mo: 0.06 }],
      [3.3, { ha: 17, ty: 0.7, hy: 10, lean: 3, bend: 5, mo: 0.24, eo: 0 }, { ha: 14, ty: 0.5 }],
      [3.48, { ha: -5, ty: -0.1, hy: -7, lean: -2, bend: -2, br: 0.9, mo: 0.05, eo: 0.3 }, { ha: 2 }],
      [3.75, { ha: 1, ty: 0.1, hy: 0, eo: 0.42 }],
      [4.3, { eo: 0.3, br: 0.2 }], [4.55, { eo: 0, ha: 0, ty: 0.2 }]
    ]
  },
  sleepPoke: {
    box: P_BOX, dur: 2.4, loop: false, still: 1,
    base: [{ ...HUG_ARMS, ...SIT, glx: 2, gly: -50, grx: 20, gry: -32, ea: -1, mw: 0.6, ms: 0.2 }, { ...HUG, ...T_SIT, jy: -62, jx: -18, eo: 0, ea: -1 }],
    keys: [
      [0, { eo: 0, ha: 3, ty: 0.3, hy: 0, tx: 0, br: 0, lean: 0 }, { ha: 8 }],
      [0.16, { hy: -12, ha: -4, ty: -0.2, eo: 0.6, br: 1, lean: -2 }, { ha: -4 }],
      [0.4, { hy: 0, ha: 2, eo: 0.45 }],
      [0.8, { tx: -0.7, ha: -6, ex: -0.5, eo: 0.4 }], [1.3, { tx: 0.6, ha: 7, ex: 0.5, eo: 0.35, br: 0.4 }, { ha: 6 }],
      [1.75, { tx: 0, ha: 3, ex: 0, eo: 0.3 }], [2.05, { eo: 0, ty: 0.3, br: 0, lean: 0 }, { ha: 8 }]
    ]
  },

  // Lee con el libro sujeto por los bordes; pasa la página por detrás de la tapa y comenta con el peluche
  study: {
    box: [-178, -402, 412, 422], dur: 6.4, still: 0.8,
    base: [{ ...SIT, zl: 5, zr: 5, lo: 0.1, ro: 0.1, lh: 40, rh: 40 }, { ...T_SIT, jx: 176, jy: 0, jr: 0, z: 2 }, { prop: PROP.book, py: 6 }],
    keys: [
      [0, { lx: 66, ly: 80, rx: 66, ry: 80, ty: 0.7, ey: 0.8, ex: -0.8, tx: -0.2, ha: -2, lean: 0, mo: 0, br: 0 }, { lean: -7, ha: -8, tx: -0.8, ty: 0.3, ex: -0.5, ey: 0.4, mo: 0, rx: 12, ry: 50, lx: 12, ly: 50, hy: 0 }, { pg: 0, gripR: 1, pr: 0, py: 6 }],
      [0.9, { ex: 0.6, tx: 0.1, ha: 1 }, {}, { pr: 1 }], [1.05, { ex: -0.8, tx: -0.2 }], [1.9, { ex: 0.7, tx: 0.2, ha: 2, rx: 66, ry: 80 }, { ha: -5 }, { gripR: 1 }],
      [2, {}, {}, { gripR: 0 }],
      [2.25, { rx: 62, ry: 8, rh: 10, ro: 0.5, ex: 0.7 }, {}, { pg: 0 }], [2.42, { rx: 44, ry: -6, ro: 0.2 }, {}, { pg: 0.06 }],
      [2.85, { rx: -44, ry: -14, tx: -0.2, ex: -0.2, lean: -3, rh: -20 }, { ha: -12 }, { pg: 0.55 }],
      [3.1, { rx: -88, ry: 6, ex: -0.8, rh: -30 }, {}, { pg: [1, 'out'] }],
      [3.5, { rx: 40, ry: 10, lean: 0, rh: 10 }, { ha: -8 }, { gripR: 0 }],
      [3.8, { rx: 66, ry: 80, rh: 40, ro: 0.1, ex: -0.6, ty: 0.7, ey: 0.8, br: 0, mo: 0, ha: -1, tx: -0.1 }, { hy: 0, mo: 0 }, { pg: 1, gripR: 0.9 }],
      [3.81, {}, {}, { pg: 0, gripR: 1 }],
      // ¡ajá! Baja el libro y lo comenta
      [4.35, { ex: 0.2, eo: 1 }, {}, { py: 6 }],
      [4.6, { ty: -0.2, ey: 0, ex: 0, tx: 0, br: 1.1, mo: 0.5, ha: -4, hy: -6, eo: 1.08, ly: 86, ry: 86 }, { hy: -5, ha: 2, ty: -0.1, ey: 0 }, { py: 12, pr: 0 }],
      [5.05, { tx: 0.75, ex: 0.7, ha: 9, hy: 0, br: 0.6, mo: 0.4, eo: 1, lean: 3, ly: 84, ry: 84 }, { lx: 40, ly: -34, rx: 40, ry: -34, mo: 0.8, ha: -10, hy: 0 }, { pr: 4, py: 10 }],
      [5.25, {}, { lx: 34, ly: -46, rx: 34, ry: -46, hy: -6 }], [5.45, {}, { lx: 42, ly: -34, rx: 42, ry: -34, hy: 0 }],
      [5.7, { tx: 0.6, mo: 0.3, ha: 7 }, { lx: 34, ly: -44, rx: 34, ry: -44, mo: 0.7 }, { pr: 3 }]
    ]
  },

  // Examen: marca las respuestas, se queda pensando y acierta la última
  exam: {
    box: [-242, -440, 428, 460], dur: 7, still: 2.1,
    base: [{ zl: 5, zr: 2, lx: 42, ly: 84, lh: 50, lo: 0.1, ro: 0.1, ms: 0.6 }, { jx: -152, jy: 0, jr: 0, z: 2, tw: -0.9 }, { prop: PROP.sheet }],
    keys: [
      // escribe: la punta sigue el dibujo de cada visto (entra, baja a la esquina y sube)
      [0, { rx: -10, ry: 40, ty: 0.7, ey: 0.9, ex: -0.5, tx: -0.2, ha: -3, ba: -0.6, br: -0.1, mo: 0, lean: 0, y: -90, rh: 0, ms: 0.5, mw: 0.8 }, { y: -50, ha: 6, tx: 0.7, ty: 0, ex: 0.5, lean: 4, mo: 0, jy: 0, lx: 10, ly: 52, rx: 10, ry: 52, fly: -11, fry: -11 }, { ck: 0, pa: -6 }],
      [0.34, { rx: -69, ry: 26 }, {}, { ck: 0 }], [0.46, { rx: -62, ry: 35 }, {}, { ck: [0.27, 'lin'] }], [0.64, { rx: -46, ry: 13 }, {}, { ck: [0.88, 'lin'], pa: -6 }], [0.72, {}, {}, { ck: 1 }],
      [1.04, { rx: -74, ry: 57 }, {}, { ck: 1, pa: -16 }], [1.16, { rx: -66, ry: 67 }, {}, { ck: [1.27, 'lin'] }], [1.34, { rx: -52, ry: 47 }, { y: -50, fly: -11, fry: -11 }, { ck: [1.88, 'lin'], pa: -16 }], [1.42, {}, {}, { ck: 2 }],
      // piensa, con la goma del lápiz en el mentón
      [2, { rx: -4, ry: 27, rh: 34, ty: -0.5, ey: -0.8, ex: 0.7, tx: 0.45, ha: 9, ba: 0.2, br: 0.6, ms: 0.1, mw: 0.55, lean: 3 }, { y: -56, fly: -14, fry: -14, flr: 20, frr: 20, ty: -0.2 }, { pa: -84 }],
      [2.25, { rx: -7, ry: 33 }], [2.45, { rx: -4, ry: 27 }], [2.65, { rx: -7, ry: 33, ex: 0.7, ha: 9 }], [2.85, { rx: -4, ry: 27 }],
      [3.1, { ex: -0.6, ha: 5, tx: 0, ms: 0.1 }, { y: -50, fly: -11, fry: -11, flr: 0, frr: 0 }, { pa: -84 }],
      [3.35, { br: 1.2, ms: 0.9, eo: 1.1, hy: -7, ty: -0.2, ha: -2, mw: 0.9, lean: 0, rh: 20 }],
      [3.78, { rx: -75, ry: 87, rh: 0, ty: 0.8, ey: 0.9, ex: -0.4, ba: -0.5, br: 0, hy: 0, eo: 1, y: -86 }, { ha: 8 }, { ck: 2, pa: -22 }],
      [3.9, { rx: -66, ry: 95 }, {}, { ck: [2.27, 'lin'] }], [4.08, { rx: -52, ry: 71 }, {}, { ck: [2.88, 'lin'], pa: -22 }], [4.16, {}, {}, { ck: 3 }],
      // ¡listo! lápiz en alto
      [4.4, { y: -74, rx: 62, ry: 40, ha: 0, tx: 0 }, { y: -36, lx: 14, ly: 46, rx: 14, ry: 46, jy: 0 }, { pa: 50 }],
      [4.7, { y: -98, rx: 66, ry: -60, ty: -0.2, ey: 0, ex: 0, mo: 0.8, ms: 1, mw: 1, br: 1, ba: 0, ha: 8, lean: 4 }, { y: -54, jy: [-58, 'up'], lx: 44, ly: -40, rx: 44, ry: -40, mo: 0.9, ha: 0, fly: -20, fry: -20 }, { pa: 160 }],
      [5, { y: -90, rx: 72, ry: -50, ha: 5 }, { jy: [0, 'down'], fly: -11, fry: -11 }],
      [5.1, {}, { y: -36 }],
      [5.3, { y: -95, rx: 62, ry: -62, ha: 9, mo: 0.8 }, { y: -50, jy: 0, lx: 40, ly: -34, rx: 40, ry: -34 }],
      [5.8, { y: -90, rx: 66, ry: -54, mo: 0.6, ha: 5, ty: -0.1 }, { mo: 0.8, lx: 44, ly: -40, rx: 44, ry: -40 }, { ck: 3, pa: 160 }],
      [6.25, { rx: 40, ry: 40, mo: 0.1 }, { mo: 0.1 }, { ck: 0, pa: 60 }]
    ]
  },

  // Abrazo: se mece de un pie al otro
  hug: {
    box: P_BOX, dur: 4.8, still: 0.6,
    base: [{ ...HUG_ARMS, ms: 1.2, ea: 1 }, { ...HUG, limp: 0.1, ea: 1, zl: 2, zr: 2 }],
    keys: [
      [0, { x: -15, lean: -6, ha: -8, y: -88, frx: 46, fry: -30, frr: 10, fly: -16, flr: 0, eo: 0, tx: -0.2, ty: 0.3, mo: 0 }, { ha: 10, eo: 0, jr: -8, lx: 30, ly: 18, rx: 26, ry: 14, tx: 0.4, ty: -0.5, mo: 0 }],
      [0.6, { x: 0, lean: 0, y: -95, fry: -16, frr: 0, ha: 2 }, { jr: -3, ha: 6 }],
      [1.2, { x: 15, lean: 6, ha: 12, y: -88, flx: 46, fly: -30, flr: 10, tx: -0.3, ty: 0.4 }, { jr: 2, ha: 2 }],
      [1.8, { x: 0, lean: 0, y: -95, fly: -16, flr: 0, ha: 2 }, { jr: -3, ha: 6 }],
      [2.4, { x: -15, lean: -6, ha: -9, y: -88, fry: -30, frr: 10, eo: 0, mo: 0 }, { jr: -8, ha: 10, eo: 0 }],
      [2.95, { x: 0, lean: 0, y: -94, fry: -16, frr: 0, eo: 0, ha: 0 }, { eo: 0 }],
      // aprieta fuerte y mira al frente
      [3.1, { eo: 1, tx: 0, ty: 0 }, { eo: 1, ty: 0, tx: 0.1 }],
      [3.4, { y: -84, st: 0.97, ha: 8, mo: 0.6, br: 0.8, ty: 0 }, { ha: 8, mo: 0.6, jy: -10 }],
      [3.75, { y: -98, st: 1.03, ha: 10, mo: 0.7 }, { mo: 0.7, jy: -20, ha: 12 }],
      [4.1, { y: -90, st: 1, ha: 4, mo: 0.4, br: 0.3, eo: 1, fry: -16, fly: -16 }, { jy: -10, mo: 0.3, eo: 1 }],
      [4.2, { eo: 0 }, { eo: 0 }]
    ]
  },

  // Racha: se pone los lentes y señala
  cool: {
    wear: { p: { face: null } },
    box: P_BOX, dur: 2.5, loop: false, still: 1.3,
    base: [{ ...SIDE_ARM, zr: 2, ms: 0.9 }, { ...SIDE, limp: 0.3 }, { prop: PROP.shades }],
    keys: [
      [0, { gg: 1, sx: 10, sy: 150, sr: 24, ty: 0.3, ha: -4, y: -92, rx: 40, ry: 60, ro: 0.3, lean: 0, br: 0, mo: 0 }, { ha: 4, tx: 0.6, ty: -0.2, mo: 0, eo: 1 }],
      [0.16, { y: -82, sy: 158, ha: -7 }],
      [0.42, { sx: 2, sy: -14, sr: -7, ha: 6, ty: -0.2, y: -97, gg: 1 }, { mo: 0.6 }],
      [0.54, { sx: 0, sy: 4, sr: 2, ha: 2, y: -90, gg: 1 }],
      [0.66, { sy: 0, sr: 0, ha: -3 }],
      [0.86, { gg: 0, rx: 50, ry: 20, ha: -4, lean: -3, y: -82, tx: 0 }],
      [1.08, { rx: 88, ry: -52, ro: 0.05, ha: 10, lean: 5, y: -97, mo: 0.45, tx: 0.3, rh: 0 }, { ha: -4, mo: 0.8, eo: 1, limp: 0.3 }],
      [1.2, {}, { eo: 0 }],
      [1.32, { rx: 78, ry: -40, y: -88, ha: 5, lean: 3 }, { lx: 40, ly: -40, limp: 0 }],
      [1.56, { rx: 88, ry: -54, y: -97, ha: 11, lean: 5 }, { lx: 46, ly: -30 }],
      [1.8, { rx: 78, ry: -40, y: -88, ha: 5, lean: 3 }, { lx: 38, ly: -44 }],
      [2.04, { rx: 88, ry: -54, y: -97, ha: 11, lean: 5 }, { lx: 46, ly: -30 }],
      [2.3, { rx: 80, ry: -44, y: -91, ha: 7 }]
    ]
  },

  // Brinco corto al tocarlo
  hop: {
    box: P_BOX, dur: 1.5, loop: false, still: 0.6,
    base: [{ ...SIDE_ARM, zr: 2 }, { ...SIDE, limp: 0.7 }],
    keys: [
      [0, { y: -92, jy: 0, rx: 14, ry: 104, mo: 0, ha: 0, st: 1, ro: 0.3, flx: 42, frx: 42, fly: -16, fry: -16, flr: 0, frr: 0 }, { mo: 0 }],
      [0.2, { y: -48, st: 0.95, rx: 34, ry: 96, ty: 0.4, ha: -4, jy: 0, lean: -3 }, { jy: -56 }],
      [0.32, { y: -100, st: 1.05, jy: 0, flr: 24, frr: 24, fly: -12, fry: -12 }, { jy: -24 }],
      [0.56, { jy: [-84, 'up'], rx: 56, ry: -92, ro: 0, mo: 0.9, br: 1, ty: -0.4, ha: 7, flx: 66, frx: 56, fly: -36, fry: -26, lean: 4 }, { mo: 0.8 }],
      [0.8, { jy: [0, 'down'], y: -92, fly: -14, fry: -14, flx: 46, frx: 46, flr: 8, frr: 8 }],
      [0.92, { y: -56, st: 0.95, rx: 64, ry: -50, ty: 0.2, fly: -16, fry: -16, flr: 0, frr: 0 }, { jy: -50 }],
      [1.16, { y: -98, st: 1.01, rx: 64, ry: -66, ha: 4, mo: 0.6 }, { jy: -24 }],
      [1.42, { y: -92, st: 1, rx: 40, ry: 40, mo: 0.2, lean: 0, ty: 0, ha: 0 }, { mo: 0.2 }]
    ]
  },

  // Nivel nuevo: el peluche llega volando, Punch salta, lo abraza en el aire y cae con él
  levelup: {
    box: [-290, -620, 580, 650], dur: 4.3, loop: false, next: 'triumph', still: 4,
    base: [{ zl: 2, zr: 2, jx: -70 }, { z: 2, k: 1.05, c: 0 }, { prop: PROP.cape }],
    keys: [
      [0, { y: -92, jx: -70, jy: 0, tx: 0, ty: 0.1, ex: 0, ey: 0, br: 0, mo: 0, ha: 0, lean: 0, lx: 14, ly: 106, rx: 14, ry: 106, st: 1, lo: 0.3, ro: 0.3, flx: 42, frx: 42, fly: -16, fry: -16, flr: 0, frr: 0 },
        { jx: -420, jy: -150, jr: 62, lx: 16, ly: 48, rx: 10, ry: -60, flx: 10, frx: 10, mo: 0.7, limp: 0, ha: -18, tx: 0.3 }],
      [0.28, { tx: -0.8, ty: -0.4, ex: -0.8, ey: -0.5, br: 0.6 }, { jx: -230, jy: -320, jr: 52 }],
      [0.6, { tx: 0.1, ty: -1, ex: 0, ey: -1, br: 1.1, mo: 0.5, eo: 1.1, hy: -4 }, { jx: 10, jy: -440, jr: 40 }],
      [0.95, { tx: 0.75, ty: -0.8, ex: 0.7, ey: -0.8, ha: 8, lean: 3 }, { jx: 190, jy: -420, jr: 4, rx: 20, ry: -50, ha: -8 }],
      [1.2, { mo: 0.8, lx: 40, ly: 40, rx: 70, ry: -60, ro: 1, ha: 10 }, { jx: 185, jy: -385, jr: -12, tx: -0.7, ty: 0.5, lx: 46, ly: -20, rx: 30, ry: 30, ha: -10 }],
      [1.36, {}, { lx: 36, ly: -46 }], [1.5, { rx: 74, ry: -50 }, { jy: -398, lx: 50, ly: -22 }], [1.64, {}, { lx: 36, ly: -46 }],
      // anticipación: se agacha y lleva los brazos atrás
      [1.72, { y: -46, lean: -8, bend: -5, lx: 64, ly: 78, rx: 60, ry: 84, st: 0.94, ty: -0.9, mo: 0.1, br: -0.3, jx: -74, jy: 0, ro: 0.4, hy: 4, flr: 6, frr: 6 }, { jy: -385, lx: 50, ly: -22 }],
      [1.84, { y: -56, lx: 50, ly: 80, rx: 48, ry: 84 }],
      [1.96, { y: -104, lean: 10, bend: 6, st: 1.08, lx: 30, ly: -70, rx: 66, ry: -70, mo: 0.9, br: 1.2, jx: -62, jy: 0, lo: 1, ro: 1, hy: -4, fly: -10, fry: -10, flr: 40, frr: 40, gl: 0, gr: 0 }, { jx: 185, jy: -385, jr: -12, lx: 48, ly: -24, rx: 46, ry: -14, mo: 0.9 }],
      [2.12, { flx: 30, frx: 26, fly: -2, fry: 2, flr: 60, frr: 60 }],
      [2.3, { lx: 40, ly: -80, rx: 74, ry: -64, flx: 60, frx: 40, fly: -20, fry: -10, gl: 0, gr: 0, eo: 1.1 }, { c: 0, jx: 128, jy: -345, jr: -16, limp: 0 }],
      [2.44, { jx: 34, jy: [-206, 'up'], gl: 1, gr: 1, lean: 4, bend: 0, zl: 2, zr: 2, eo: 1.1 }, { c: 0, jx: 66, jy: -290 }],
      [2.445, { zl: 3, zr: 3 }, { c: 1, jx: 24, jy: -88 }],
      [2.5, { eo: 0 }, { eo: 1 }],
      [2.62, { jy: -206, ha: 10, ty: 0.3, st: 1, y: -92, flx: 64, frx: 64, fly: -44, fry: -44, flr: 24, frr: 24, mo: 0.6, lo: 0.3, ro: 0.3 }, { jx: -8, jy: -22, jr: -6, eo: 0, limp: 0.7, lx: 40, ly: 10, rx: 40, ry: 6 }],
      [2.98, { jx: 0, jy: [0, 'down'], y: -90, flx: 48, frx: 48, fly: -14, fry: -14, flr: 6, frr: 6, ha: 4, eo: 0 }, { jy: -20 }],
      [3.12, { y: -46, st: 0.92, hy: 6, ha: -2, lean: 0, fly: -16, fry: -16, flr: 0, frr: 0, flx: 50, frx: 50, jy: 0, mo: 0.2, gr: 1 }, { jy: -44, jx: -10, ha: -6 }],
      [3.28, { eo: 0, y: -58 }, { eo: 0 }],
      [3.36, { eo: 1, gr: 0, zr: 2, rx: 30, ry: 40, ro: 0 }, { eo: 1 }],
      [3.55, { y: -102, st: 1.05, hy: -3, rx: 60, ry: -84, ha: 8, ty: -0.2, mo: 0.95, br: 1.1, lean: 4, gl: 1, zl: 4, glx: 12, gly: -36, lh: 0 }, { jx: -84, jy: -30, jr: -8, limp: 0.3, lx: 42, ly: -36, mo: 0.9, ha: 6, ty: 0, tx: 0 }],
      [3.8, { y: -82, st: 0.98, rx: 66, ry: -60 }, { lx: 46, ly: -26 }],
      [4.05, { y: -97, st: 1.01, rx: 60, ry: -78 }, { lx: 38, ly: -42 }],
      [4.3, { y: -90, st: 1, rx: 62, ry: -70, flx: 44, frx: 44, jx: 0 }, { jy: -24 }]
    ]
  },
  // Festejo en bucle con ojos de estrella: puño arriba al ritmo
  triumph: {
    box: [-290, -620, 580, 650], dur: 2.4, still: 0.3,
    base: [{ ...SIDE_ARM, zr: 2, es: 1, mo: 0.8, br: 0.9, ro: 0, flx: 44, frx: 44 }, { ...SIDE, k: 1.05, limp: 0.15, mo: 0.8 }, { prop: PROP.cape }],
    keys: [
      [0, { y: -76, lean: -2, ha: -3, rx: 56, ry: -34, x: -5 }, { lx: 46, ly: -22, ha: -4, eo: 1 }],
      [0.3, { y: -100, lean: 4, ha: 8, rx: 60, ry: -94, x: 0 }, { lx: 34, ly: -48, ha: 8 }],
      [0.6, { y: -76, lean: 3, ha: 5, rx: 70, ry: -34, x: 5 }, { lx: 46, ly: -22, ha: 2, eo: 1 }],
      [0.7, {}, { eo: 0 }],
      [0.9, { y: -100, lean: -2, ha: -2, rx: 56, ry: -94, x: 0 }, { lx: 34, ly: -48, ha: -6 }],
      [1.2, { y: -76, lean: -4, ha: -7, rx: 56, ry: -34, x: -6, jy: 0, fly: -16, fry: -16 }, { lx: 46, ly: -22, ha: -4 }],
      [1.2, {}, { jy: -24 }], [1.34, { y: -56, st: 0.95, jy: 0, flr: 0, frr: 0 }, { jy: -48 }],
      [1.48, { y: -102, st: 1.05, jy: 0, flr: 30, frr: 30, fly: -12, fry: -12 }, { eo: 0, jy: -24 }],
      [1.72, { jy: [-70, 'up'], rx: 58, ry: -100, ha: 6, fly: -36, fry: -36, flx: 64, frx: 64 }, { lx: 40, ly: -48, rx: 30, ry: -20 }],
      [1.96, { jy: [0, 'down'], y: -92, fly: -15, fry: -15, flx: 46, frx: 46, flr: 4, frr: 4 }, { jy: -24 }],
      [2.08, { y: -56, st: 0.95, fly: -16, fry: -16, flr: 0, frr: 0, flx: 44, frx: 44 }, { eo: 0, jy: -48 }],
      [2.2, { st: 1, y: -74 }, { eo: 1, rx: 10, ry: 50, jy: -26 }]
    ]
  },

  // ---------- El peluche por su cuenta ----------
  toyWave: {
    cast: 'toy', box: T_BOX, dur: 4.6, still: 1.1,
    base: [null, { zr: 2 }],
    keys: solo([
      [0, { y: -50, x: 0, lean: 0, ha: 0, tx: 0, ty: 0, lx: 12, ly: 52, rx: 10, ry: 52, mo: 0, br: 0, eo: 1, fry: -11, frr: 0, jy: 0 }],
      [0.25, { y: -38, lean: -5, ha: -6, rx: 4, ry: 46 }],
      [0.5, { y: -55, x: -4, lean: 6, ha: 12, rx: 48, ry: -38, mo: 0.9, tx: 0.2, lx: 26, ly: 46 }],
      [0.68, { rx: 60, ry: -18, ha: 14, y: -50 }], [0.88, { rx: 40, ry: -50, ha: 7, y: -54 }], [1.08, { rx: 60, ry: -18, ha: 14, y: -50 }], [1.28, { rx: 40, ry: -50, ha: 7, y: -54 }], [1.48, { rx: 60, ry: -18, ha: 14, y: -50 }], [1.68, { rx: 42, ry: -46, ha: 8, mo: 0.9, y: -54 }],
      [2, { y: -44, x: 2, lean: -2, ha: -3, rx: 26, ry: 38, mo: 0.3, tx: 0, lx: 12, ly: 52 }],
      // balancea el pie, tímido
      [2.4, { y: -50, x: -8, lean: -5, ha: 8, rx: 12, ry: 46, ty: 0.3, frx: 24, fry: -18, frr: -10, eo: 1, mo: 0 }],
      [2.75, { frx: 8, fry: -20, frr: 14, ha: 11, ex: 0.4, ey: 0.4 }], [3.1, { frx: 30, fry: -20, frr: -12, ha: 7 }], [3.45, { frx: 8, fry: -20, frr: 14, ha: 11 }],
      [3.8, { x: 0, lean: 0, frx: 17, fry: -11, frr: 0, ha: 2, ty: 0, ex: 0, ey: 0, y: -50 }]
    ])
  },
  // Baile: salto en estrella y pasos a los lados
  toyDance: {
    cast: 'toy', box: T_BOX, dur: 3.6, still: 0.72,
    base: [null, { mo: 0.7 }],
    keys: solo([
      [0, { y: -50, x: 0, lean: 0, ha: 0, lx: 14, ly: 48, rx: 14, ry: 48, jy: 0, eo: 1, flx: 17, frx: 17, fly: -11, fry: -11, flr: 0, frr: 0, st: 1 }],
      [0.24, { y: -30, st: 0.92, lx: 40, ly: 40, rx: 40, ry: 40, ha: 0, ty: 0.4, jy: 0, mo: 0.1 }],
      [0.38, { y: -54, st: 1.06, lx: 34, ly: -10, rx: 34, ry: -10, jy: 0, flr: 30, frr: 30, fly: -8, fry: -8, eo: 1 }],
      [0.46, { eo: 0 }],
      [0.7, { jy: [-66, 'up'], lx: 48, ly: -38, rx: 48, ry: -38, flx: 42, frx: 42, fly: -24, fry: -24, flr: 20, frr: 20, ty: -0.4, mo: 1, st: 1.02 }],
      [1.02, { jy: [0, 'down'], y: -50, flx: 20, frx: 20, fly: -10, fry: -10, flr: 0, frr: 0 }],
      [1.12, { y: -30, st: 0.92, lx: 50, ly: 0, rx: 50, ry: 0, ty: 0.2, eo: 0 }],
      [1.2, { eo: 1 }],
      [1.36, { y: -53, st: 1, lx: 36, ly: 24, rx: 36, ry: 24, ty: 0, mo: 0.6, fly: -11, fry: -11, flx: 17, frx: 17 }],
      // pasos: un brazo arriba, el otro a la cadera
      [1.7, { x: -12, lean: -9, ha: 8, y: -44, lx: 40, ly: -44, rx: 22, ry: 34, fry: -22, frr: 12, fly: -11 }],
      [1.95, { x: 0, lean: 0, ha: 0, y: -53, fry: -11, frr: 0 }],
      [2.2, { x: 12, lean: 9, ha: -8, y: -44, lx: 22, ly: 34, rx: 40, ry: -44, fly: -22, flr: 12 }],
      [2.45, { x: 0, lean: 0, ha: 0, y: -53, fly: -11, flr: 0 }],
      [2.7, { x: -12, lean: -9, ha: 8, y: -44, lx: 40, ly: -44, rx: 22, ry: 34, fry: -22, frr: 12 }],
      [2.95, { x: 0, lean: 0, ha: 0, y: -53, fry: -11, frr: 0 }],
      [3.2, { x: 8, lean: 6, ha: -6, y: -46, lx: 22, ly: 34, rx: 40, ry: -40, mo: 0.8 }]
    ])
  },
  // Vuela: un brazo al frente, piernas que patalean, capa al viento
  toyFly: {
    cast: 'toy', box: [-92, -200, 236, 216], dur: 2.8, still: 0.5,
    base: [null, { zr: 2, lx: 26, ly: 46, mo: 0.8, br: 1 }, { prop: PROP.cape, shade: 0 }],
    keys: solo([
      [0, { jy: 0, jx: 0, jr: 50, flx: 14, fly: -12, frx: 8, fry: -24, ha: -30, rx: 38, ry: -52, lean: 0, tx: 0.3, ty: -0.2 }],
      [0.35, { flx: 8, fly: -24, frx: 14, fry: -12 }], [0.7, { jy: -16, jr: 55, flx: 14, fly: -12, frx: 8, fry: -24, ha: -38, lean: 3, rx: 44, ry: -47 }],
      [1.05, { flx: 8, fly: -24, frx: 14, fry: -12 }], [1.4, { jy: 0, jr: 48, flx: 14, fly: -12, frx: 8, fry: -24, ha: -26, lean: -3, rx: 36, ry: -54, tx: -0.4, ty: 0 }],
      [1.75, { flx: 8, fly: -24, frx: 14, fry: -12 }], [2.1, { jy: -14, jr: 54, flx: 14, fly: -12, frx: 8, fry: -24, ha: -34, lean: 2, tx: -0.2 }],
      [2.45, { flx: 8, fly: -24, frx: 14, fry: -12 }]
    ])
  },
  // Ánimo: aprieta un corazón contra el pecho, lo acerca hasta la pantalla para regalártelo y se lo vuelve a guardar
  toyHeart: {
    cast: 'toy', box: T_BOX, dur: 4.6, still: 2.2,
    base: [null, { zl: 1, zr: 1, lx: 8, ly: 34, rx: 8, ry: 34, bl: 0.5 }, { prop: PROP.heart, hh: 1 }],
    keys: solo([
      [0, { x: -5, lean: -5, ha: 11, ty: 0.3, tx: -0.2, y: -50, eo: 0, mo: 0, fry: -18, frr: 12, fly: -11, flr: 0, st: 1, lz: 0, rz: 0, hz: 0, br: 0.3 }, { heart: 0.84, hx: 0, hy: 38, hr: 6, hw: 33, hv: 4 }],
      [0.6, { x: 5, lean: 5, ha: -9, tx: 0.2, fry: -11, frr: 0, fly: -18, flr: 12 }, { hr: -6 }],
      [1.1, { x: 0, lean: 0, ha: 0, tx: 0, fly: -11, flr: 0, eo: 0 }, { hr: 0 }],
      [1.25, { eo: 1, ty: 0 }],
      // se encoge para tomar impulso
      [1.5, { y: -40, st: 0.93, ha: 0, ty: 0.35, mo: 0, br: 0, lz: 0, rz: 0, hz: 0.02 }, { heart: 0.8, hy: 36, hw: 33 }],
      // y lo estira hacia ti: el corazón y las manos crecen, y la cabeza se queda atrás
      [1.8, { y: -57, st: 1.05, ha: 5, ty: -0.15, mo: 0.85, br: 1, lz: 1, rz: 1, hz: -0.05 }, { heart: 1.3, hy: 62, hr: -5, hw: 38, hv: 2 }],
      [2.1, { y: -51, st: 1, ha: 3, lz: 0.7, rz: 0.7, hz: -0.03 }, { heart: 1.17, hy: 58, hr: -3 }],
      [2.6, { y: -54, x: 3, lean: 3, ha: 8, tx: 0.15 }, { heart: 1.22, hr: 5 }], [3.1, { y: -51, x: -3, lean: -3, ha: -6, tx: -0.15, mo: 0.7 }, { heart: 1.17, hr: -5 }],
      [3.55, { y: -53, x: 0, lean: 0, ha: 3, tx: 0, eo: 1, lz: 0.7, rz: 0.7 }, { heart: 1.2, hy: 58, hr: 0, hw: 38, hv: 2 }],
      [4.05, { y: -48, st: 0.98, mo: 0.1, br: 0.3, eo: 1, lz: 0, rz: 0, hz: 0 }, { heart: 0.8, hy: 37, hw: 32, hv: 4 }], [4.2, { eo: 0 }]
    ])
  },
  // Merienda: muerde, mastica y saca otro plátano de la espalda
  toyBanana: {
    cast: 'toy', box: T_BOX, dur: 5.6, still: 0.5,
    base: [null, { ...T_SIT, zr: 2 }, { prop: PROP.banana }],
    keys: solo([
      [0, { rx: 30, ry: 10, lx: 12, ly: 48, ha: 0, tx: 0, ty: 0, mo: 0, mw: 1, eo: 1, ex: 0.6, ey: 0.4, lean: 0, zr: 2, rh: 0 }, { bite: 0 }],
      [0.35, { rx: 36, ry: -16, mo: 0.5, ha: 6, tx: 0.4, ty: 0.1 }], [0.55, { rx: 26, ry: -16, mo: 1, ha: 10 }], [0.68, { rx: 24, ry: -14, mo: 0.05, ha: 4, eo: 0 }, { bite: 1 }],
      [0.95, { rx: 40, ry: 6, ha: 0, mo: 0.28, mw: 0.6, tx: 0 }], [1.13, { mo: 0.03, mw: 0.8 }], [1.31, { mo: 0.28, mw: 0.6, ha: -4 }], [1.49, { mo: 0.03, mw: 0.8 }], [1.67, { mo: 0.28, mw: 0.6, ha: 4, eo: 0 }], [1.8, { eo: 1 }], [1.85, { mo: 0, mw: 1, rx: 42, ry: 4 }],
      [2.15, { rx: 36, ry: -16, mo: 0.5, ha: 6, tx: 0.4 }], [2.35, { rx: 26, ry: -16, mo: 1, ha: 10 }], [2.48, { rx: 24, ry: -14, mo: 0.05, ha: 4, eo: 0 }, { bite: 2 }],
      [2.75, { rx: 40, ry: 6, ha: 0, mo: 0.28, mw: 0.6, tx: 0 }], [2.93, { mo: 0.03, mw: 0.8 }], [3.11, { mo: 0.28, mw: 0.6, ha: -4 }], [3.29, { mo: 0.03, mw: 0.8, eo: 0 }], [3.45, { eo: 1, mo: 0, mw: 1 }],
      // se asoma a ver si queda algo y busca otro detrás
      [3.8, { rx: 30, ry: -2, tx: 0.6, ty: 0.4, ex: 0.9, ey: 0.7, ha: 12, eo: 1.1, mo: 0.2 }], [4.15, { tx: 0.5, ha: 12 }],
      [4.4, { rx: 24, ry: 34, lean: -6, tx: 0.8, ha: 6, zr: 0, ex: 1, ey: 0.6, mo: 0.1 }, { bite: 2 }], [4.65, { rx: -6, ry: 36, lean: -8 }, { bite: 0 }], [4.9, { rx: 24, ry: 36, lean: -4, zr: 2 }],
      [5.15, { rx: 44, ry: -26, lean: 4, ha: -6, tx: 0, mo: 0.9, br: 1, eo: 1, hy: -4 }], [5.35, { rx: 40, ry: -18, hy: 0, mo: 0.8 }]
    ])
  },
  toyNap: {
    wear: { t: { hat: null } },
    cast: 'toy', box: [-94, -244, 206, 258], dur: 5.2, still: 1, extra: 'zToy', life: 1.6,
    base: [null, { ...T_SIT, ea: -1, eo: 0, mw: 0.45, ms: 0.4, lx: 2, ly: 46, rx: 2, ry: 46 }, { prop: PROP.cap }],
    keys: solo([
      [0, { ha: 4, ty: 0.2, hy: 0, lean: 0, bend: 0, mo: 0.15, eo: 0 }], [1.2, { mo: 0.4 }], [2.2, { mo: 0.12 }],
      [3, { ha: 20, ty: 0.7, hy: 6, lean: 6, bend: 6, mo: 0.4, eo: 0 }],
      [3.16, { ha: -8, ty: -0.2, hy: -5, lean: -3, bend: -2, mo: 0.1, eo: 0.35 }], [3.45, { ha: 2, hy: 0, ty: 0, eo: 0.4, lean: 0, bend: 0 }], [4, { eo: 0.25 }], [4.2, { eo: 0, ha: 0 }]
    ])
  },
  toyNapPoke: {
    wear: { t: { hat: null } },
    cast: 'toy', box: [-94, -244, 206, 258], dur: 2.4, loop: false, still: 1,
    base: [null, { ...T_SIT, ea: -1, mw: 0.5, ms: 0.2, lx: 2, ly: 46, rx: 2, ry: 46 }, { prop: PROP.cap }],
    keys: solo([
      [0, { eo: 0, ha: 4, hy: 0, tx: 0, ty: 0.2 }], [0.16, { hy: -9, ha: -5, eo: 0.8, ty: -0.2 }], [0.4, { hy: 0, ha: 3, eo: 0.5 }],
      [0.75, { tx: -0.8, ha: -8, ex: -0.5, rx: 2, ry: 46 }],
      // se frota un ojo
      [1.1, { tx: 0.2, ha: 6, ex: 0, rx: 4, ry: -24, eo: 0.35, zr: 2 }], [1.25, { rx: -2, ry: -28 }], [1.4, { rx: 6, ry: -22 }], [1.55, { rx: -2, ry: -28, eo: 0.2 }], [1.9, { rx: 2, ry: 46, eo: 0.2, tx: 0 }], [2.15, { eo: 0, ha: 4, ty: 0.2 }]
    ])
  },
  // Duda: se rasca la cabeza y golpetea con el pie
  toyThink: {
    cast: 'toy', box: [-94, -214, 206, 228], dur: 4.8, still: 0.8, extra: 'ask',
    base: [null, { zr: 2, ms: 0.1, mw: 0.6, br: 0.5 }],
    keys: solo([
      [0, { rx: 30, ry: -46, lx: 24, ly: 34, ha: -10, tx: 0.3, ty: -0.5, ex: 0.7, ey: -0.8, x: -4, lean: -3, y: -50, frr: 0, eo: 1 }],
      [0.18, { rx: 36, ry: -40 }], [0.36, { rx: 28, ry: -48 }], [0.54, { rx: 36, ry: -40 }], [0.72, { rx: 28, ry: -48 }], [0.9, { rx: 36, ry: -40, ha: -8 }], [1.08, { rx: 28, ry: -48, ex: 0.6, ty: -0.5 }],
      [1.5, { rx: 34, ry: -38, ha: 10, tx: -0.5, ex: -0.8, x: 5, lean: 4, frr: 0 }],
      [1.8, { frr: -24 }], [1.95, { frr: 0 }], [2.1, { frr: -24 }], [2.25, { frr: 0 }], [2.4, { frr: -24 }], [2.55, { frr: 0, ha: 11, ex: -0.8 }],
      // mano al mentón, entrecierra los ojos
      [2.95, { rx: 2, ry: -8, ha: -6, tx: 0, ty: 0.2, ex: 0, ey: 0, x: 0, lean: 0, eo: 0.6, ms: -0.3 }],
      [3.3, { rx: 4, ry: -4, ha: -8 }], [3.6, { rx: 2, ry: -9, ha: -5, eo: 0.55 }], [3.95, { rx: 4, ry: -5, ha: -8, eo: 0.6, ms: -0.3 }],
      [4.35, { eo: 1, ms: 0.1, rx: 26, ry: -34 }]
    ])
  },
  toyHop: {
    cast: 'toy', box: T_BOX, dur: 1.4, loop: false, still: 0.55,
    keys: solo([
      [0, { y: -50, jy: 0, jr: 0, lx: 12, ly: 50, rx: 12, ry: 50, mo: 0, st: 1, flx: 17, frx: 17, fly: -11, fry: -11, flr: 0, frr: 0 }],
      [0.18, { y: -28, st: 0.9, lx: 38, ly: 42, rx: 38, ry: 42, ty: 0.4, jy: 0 }],
      [0.3, { y: -54, st: 1.06, jy: 0, flr: 30, frr: 30, fly: -8, fry: -8 }],
      [0.54, { jy: [-58, 'up'], lx: 46, ly: -40, rx: 46, ry: -40, flx: 38, frx: 38, fly: -24, fry: -24, mo: 1, ty: -0.4 }],
      [0.78, { jy: [0, 'down'], y: -50, flx: 20, frx: 20, fly: -10, fry: -10, flr: 0, frr: 0 }],
      [0.88, { y: -32, st: 0.92, lx: 48, ly: 4, rx: 48, ry: 4, ty: 0.2, fly: -11, fry: -11 }],
      [1.1, { y: -53, st: 1, lx: 30, ly: 34, rx: 30, ry: 34, mo: 0.5, ty: 0 }], [1.36, { y: -50, mo: 0.2, lx: 12, ly: 50, rx: 12, ry: 50 }]
    ])
  },

  ...PUNCH_CLIPS,
  ...TOY_CLIPS,
  ...MORE_CLIPS
};
for (const name of Object.keys(CLIPS)) if (!MORE_CLIPS[name]) CLIPS[name] = deepen(name, CLIPS[name]); // MORE_CLIPS ya la trae puesta
