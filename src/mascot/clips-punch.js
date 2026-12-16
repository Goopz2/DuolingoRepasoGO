// Más actuaciones de Punch. El formato de las claves está explicado en clips.js.
import { PROP } from './rig.js';
import { P_BOX, SIDE, SIDE_ARM, SIT, T_SIT, beat } from './stances.js';

const WIDE = [-206, -440, 412, 460];
const SITTING = [-178, -402, 412, 422];
// Peluche de pie a la derecha, con Punch corrido a la izquierda
const BESIDE = { jx: 132, jy: 0, jr: 0, z: 2 };

export const PUNCH_CLIPS = {
  // Programa en la laptop: teclea con todo, lee, y le sale
  laptop: {
    box: SITTING, dur: 5.6, still: 0.6,
    base: [{ ...SIT, zl: 5, zr: 5, lx: 12, rx: 12, mw: 0.7, ms: 0.5 }, { ...T_SIT, jx: 176, z: 2 }, { prop: PROP.laptop, py: 10 }],
    keys: [
      ...beat(0, 1.6, 0.16, [{ ly: 82, ry: 92, lx: 10, rx: 18 }], [{ ly: 92, ry: 82, lx: 18, rx: 10 }]),
      ...beat(2.5, 3.5, 0.125, [{ ly: 80, ry: 94, lx: 8, rx: 20 }], [{ ly: 94, ry: 80, lx: 20, rx: 8 }]),
      [0, { ha: -2, ty: 0.6, ey: 0.8, ex: -0.6, tx: -0.15, lean: 0, br: -0.2, ba: -0.5, mo: 0, hy: 0, eo: 1 }, { lean: -8, ha: -8, tx: -0.8, ty: 0.2, ex: -0.6, ey: 0.3, mo: 0, lx: 12, ly: 50, rx: 12, ry: 50, hy: 0 }, { pr: 0 }],
      [0.8, { ex: 0.6, ha: 2 }], [1.6, { ex: -0.6, ha: -1 }],
      // se acerca a leer y entrecierra los ojos
      [1.95, { hy: 12, ty: 0.9, ha: 5, eo: 0.6, ex: 0.4, lx: 60, ly: 84, rx: 60, ry: 84 }, { ha: -2 }], [2.3, { hy: 12, ex: -0.4, eo: 0.6, lx: 60, ly: 84, rx: 60, ry: 84 }],
      [2.5, { hy: 0, eo: 1, ha: 0, ba: -0.8 }], [3.5, { ha: 2, ba: -0.8, mo: 0 }],
      [3.62, { ry: 60, rx: 14 }], [3.72, { ry: 96, rx: 14, ha: 3 }, {}, { pr: 1.5 }], [3.85, {}, { mo: 0 }, { pr: 0 }],
      // ¡funciona!
      [4.1, { lx: 70, ly: 50, rx: 70, ry: 50, ba: 0, br: 0.3, ty: 0.2, ey: 0 }, { lx: 20, ly: 44, rx: 20, ry: 44 }],
      [4.4, { lx: 74, ly: -78, rx: 74, ry: -78, lo: 0.9, ro: 0.9, mo: 0.9, br: 1.1, ha: -5, hy: -6, ty: -0.2, ex: 0, tx: 0, ms: 1, mw: 1 }, { lx: 42, ly: -40, rx: 42, ry: -40, mo: 0.9, hy: -5, ha: 4, tx: -0.3, ex: 0 }],
      [4.65, { lx: 66, ly: -86, rx: 66, ry: -86, ha: 5 }, { lx: 34, ly: -48, rx: 34, ry: -48 }], [4.9, { lx: 76, ly: -74, rx: 76, ry: -74, ha: -4, mo: 0.8, lo: 0.9, ro: 0.9 }, { lx: 42, ly: -38, rx: 42, ry: -38, mo: 0.7 }],
      [5.25, { lx: 44, ly: 50, rx: 44, ry: 50, mo: 0.2, br: 0.2, lo: 0.3, ro: 0.3, ms: 0.6, mw: 0.8 }, { mo: 0.1 }]
    ]
  },

  // Baila con audífonos, moviendo los brazos; el peluche le copia el paso
  groove: {
    box: WIDE, dur: 2.4, still: 0.6, extra: 'notesP',
    wear: { p: { hat: ['phones', '#FF4B4B', '#3A2A22'] }, t: { hat: ['phones', '#1CB0F6', '#3A2A22'] } },
    base: [{ zl: 2, zr: 2, jx: -42, ms: 1.1 }, { ...BESIDE, mo: 0.4, ea: 1 }],
    keys: [
      [0, { x: -20, lean: -8, bend: 5, ha: 10, y: -84, lx: 62, ly: -34, rx: 34, ry: 66, flx: 50, frx: 44, fry: -32, frr: 14, fly: -16, flr: 0, lo: 0.1, ro: 0.6, eo: 0, mo: 0.2 }, { x: -9, lean: -9, ha: 12, y: -44, lx: 40, ly: -30, rx: 22, ry: 36, fry: -22, frr: 14, fly: -11, flr: 0, eo: 0 }],
      [0.3, { x: 0, lean: 0, bend: 0, ha: 0, y: -98, lx: 50, ly: 14, rx: 50, ry: 14, fry: -16, frr: 0 }, { x: 0, lean: 0, ha: 0, y: -54, lx: 32, ly: 6, rx: 32, ry: 6, fry: -11, frr: 0 }],
      [0.6, { x: 20, lean: 8, bend: -5, ha: -10, y: -84, rx: 62, ry: -34, lx: 34, ly: 66, fly: -32, flr: 14, fry: -16, ro: 0.1, lo: 0.6, mo: 0.6 }, { x: 9, lean: 9, ha: -12, y: -44, rx: 40, ry: -30, lx: 22, ly: 36, fly: -22, flr: 14, mo: 0.7 }],
      [0.9, { x: 0, lean: 0, bend: 0, ha: 0, y: -98, lx: 50, ly: 14, rx: 50, ry: 14, fly: -16, flr: 0 }, { x: 0, lean: 0, ha: 0, y: -54, lx: 32, ly: 6, rx: 32, ry: 6, fly: -11, flr: 0, eo: 0 }],
      [1, { eo: 0 }, { eo: 1 }], [1.1, { eo: 1 }],
      // ola con los brazos
      [1.2, { x: -8, lean: -5, ha: 6, y: -86, lx: 92, ly: -10, rx: 86, ry: 36, lo: 0.8, ro: 0.8, mo: 0.7 }, { x: -5, lean: -5, ha: 8, y: -46, lx: 50, ly: -6, rx: 44, ry: 24, mo: 0.7 }],
      [1.5, { x: 0, y: -97, lean: 0, lx: 94, ly: 10, rx: 94, ry: 8 }, { x: 0, y: -54, lean: 0, lx: 50, ly: 8, rx: 50, ry: 8 }],
      [1.8, { x: 8, lean: 5, ha: -6, y: -86, lx: 86, ly: 36, rx: 92, ry: -12, mo: 0.7, eo: 1 }, { x: 5, lean: 5, ha: -8, y: -46, lx: 44, ly: 24, rx: 50, ry: -8, eo: 1 }],
      [2.1, { x: -2, lean: 0, ha: 0, y: -98, lx: 70, ly: 4, rx: 60, ry: 40, eo: 0 }, { x: 0, lean: 0, ha: 0, y: -54, eo: 0 }]
    ]
  },

  // Toca la guitarra sentado y canta a ratos
  guitar: {
    box: [-230, -402, 464, 422], dur: 4.8, still: 0.5, extra: 'notesP',
    base: [{ ...SIT, zl: 2, zr: 2, lo: 0.35, ro: 0.2, ms: 1 }, { ...T_SIT, jx: 178, z: 2, mo: 0.5 }, { prop: PROP.guitar, py: 8 }],
    keys: [
      ...beat(0, 4.5, 0.3, [{ rx: 14, ry: 42, rh: 8 }], [{ rx: 6, ry: 66, rh: -8 }]),
      [0, { lx: 78, ly: -2, lh: 30, ha: -7, lean: -3, tx: -0.4, ty: 0.4, ey: 0.6, ex: -0.5, mo: 0, eo: 1, br: 0.2, y: -40 }, { x: -6, lean: -7, ha: 9, lx: 30, ly: 16, rx: 30, ry: 16, eo: 0, mo: 0.5 }, { pr: 0 }],
      [0.6, { ha: -3, y: -43 }, { x: 6, lean: 7, ha: -9, lx: 36, ly: -14, rx: 36, ry: -14 }], [1.2, { lx: 60, ly: 8, ha: -8, y: -40 }, { x: -6, lean: -7, ha: 9, lx: 30, ly: 16, rx: 30, ry: 16 }],
      [1.8, { ha: -3, y: -43, lx: 60, ly: 8 }, { x: 6, lean: 7, ha: -9, lx: 36, ly: -14, rx: 36, ry: -14, eo: 0 }], [2, { eo: 1 }, { eo: 1 }],
      // levanta la cara y canta
      [2.4, { lx: 84, ly: -4, ha: 8, lean: 4, tx: 0.2, ty: -0.4, ey: 0, ex: 0, eo: 0, mo: 0.9, br: 0.9, y: -40 }, { x: -6, lean: -7, ha: 10, lx: 40, ly: -34, rx: 40, ry: -34, mo: 1 }, { pr: 3 }],
      [2.7, { mo: 0.5 }], [3, { mo: 1, ha: 12, y: -44 }, { x: 6, lean: 7, ha: -10, lx: 32, ly: -44, rx: 32, ry: -44 }], [3.3, { mo: 0.5 }],
      [3.6, { mo: 0.9, ha: 6, y: -40, lx: 70, ly: 2 }, { x: -6, lean: -7, ha: 10, lx: 40, ly: -34, rx: 40, ry: -34, eo: 1, mo: 1 }, { pr: 3 }], [3.9, { mo: 0.4, eo: 0 }], [4.1, { eo: 1, mo: 0.1, ha: 2, tx: 0 }, { eo: 0, mo: 0.5 }],
      [4.4, { ty: 0.3, ha: -4, lean: 0 }, { x: 4, lean: 4, ha: -5 }, { pr: 0 }]
    ]
  },

  // Entrena con mancuernas: una, otra, y las dos arriba con esfuerzo
  lift: {
    box: [-240, -440, 460, 460], dur: 5.4, still: 4.1,
    base: [{ zl: 2, zr: 2, lo: 0, ro: 0, jx: -20, flx: 50, frx: 50 }, { ...BESIDE, jx: 160 }, { prop: PROP.dumbbell }],
    keys: [
      [0, { lx: 34, ly: 84, rx: 34, ry: 84, y: -90, lean: 0, ha: 0, ty: 0, tx: 0, ex: 0, ey: 0, br: 0, ba: 0, mo: 0, ms: 0.8, mw: 1, eo: 1, st: 1 }, { ha: -6, tx: -0.7, ex: -0.5, mo: 0, lx: 12, ly: 50, rx: 12, ry: 50, y: -50, jy: 0 }, { pa: 6, pb: -6 }],
      [0.5, { rx: 42, ry: -14, lean: 3, ha: 5, tx: 0.4, ty: 0.3, ex: 0.6, ey: 0.5, br: -0.2 }, {}, { pa: 18 }], [0.72, { rx: 41, ry: -10 }], [1.15, { rx: 34, ry: 84, lean: 0, ha: 0, tx: 0, ex: 0 }, {}, { pa: 6, pb: -6 }],
      [1.6, { lx: 42, ly: -14, rx: 34, ry: 84, lean: -3, ha: -5, tx: -0.4, ex: -0.6 }, {}, { pb: -18 }], [1.82, { lx: 41, ly: -10 }], [2.25, { lx: 34, ly: 84, rx: 34, ry: 84, lean: 0, ha: 0, tx: 0, ty: 0.2, ex: 0 }, { ha: -2 }, { pb: -6, pa: 6 }],
      // respira, se agacha y empuja
      [2.6, { y: -62, st: 0.95, lx: 46, ly: -4, rx: 46, ry: -4, ba: -1, br: -0.5, ms: -0.4, mw: 0.8, ty: 0.3 }, { lx: 16, ly: 44, rx: 16, ry: 44, y: -40 }, { pa: 10, pb: -10 }],
      [2.8, { eo: 1 }], [2.95, { y: -84, eo: 0, ms: -0.6, mo: 0.3, lx: 62, ly: -40, rx: 60, ry: -34 }, {}, { pa: -6, pb: 8 }],
      [3.15, { lx: 66, ly: -50, rx: 62, ry: -44, ha: 3 }], [3.3, { lx: 62, ly: -48, rx: 68, ry: -54, ha: -3 }], [3.45, { lx: 68, ly: -60, rx: 62, ry: -56, ha: 3 }], [3.6, { lx: 64, ly: -66, rx: 68, ry: -70, ha: -2, ms: -0.5 }, { y: -44, lx: 16, ly: 44, rx: 16, ry: 44 }],
      [3.8, { y: -100, st: 1.05, lx: 98, ly: -88, rx: 98, ry: -88, ba: 0, br: 1, ms: 1, mw: 1, mo: 0.9, ty: -0.2, ha: 0 }, { y: -54, jy: [-46, 'up'], lx: 42, ly: -38, rx: 42, ry: -38, mo: 1, ha: -4 }, { pa: 0, pb: 0 }],
      [3.95, { eo: 1 }], [4.1, { y: -95, lx: 100, ly: -84, rx: 100, ry: -84 }, { jy: [0, 'down'] }], [4.3, { lx: 98, ly: -88, rx: 98, ry: -88, ha: 4 }, { y: -38, jy: 0 }], [4.55, { y: -96, mo: 0.7, br: 0.8, lx: 99, ly: -85, rx: 99, ry: -85 }, { y: -52, lx: 36, ly: -44, rx: 36, ry: -44, mo: 0.8 }],
      [4.95, { y: -80, lx: 52, ly: 30, rx: 52, ry: 30, mo: 0.2, br: 0, ha: 0, st: 0.98 }, { mo: 0.2 }, { pa: 8, pb: -8 }]
    ]
  },

  // Malabares con plátanos (jt marca el recorrido de los plátanos)
  juggle: {
    box: [-216, -510, 440, 530], dur: 2.4, still: 0.4,
    base: [{ zl: 2, zr: 2, lo: 0.7, ro: 0.7, jx: -34, br: 0.7, ms: 1 }, { ...BESIDE, jx: 168 }, { prop: PROP.juggle }],
    keys: [
      ...[0, 0.4, 0.8, 1.2, 1.6, 2].flatMap((t) => [
        [t, { ly: 40, ry: 18, lx: 66, rx: 74, lean: -2, y: -90 }],
        [Math.round((t + 0.2) * 100) / 100, { ly: 18, ry: 40, lx: 74, rx: 66, lean: 2, y: -94 }]
      ]),
      [0, { ty: -0.6, ey: -0.8, ex: -0.5, tx: -0.2, ha: -4, mo: 0.3 }, { ty: -0.6, ey: -0.8, ex: -0.8, tx: -0.6, ha: -10, mo: 0.4, y: -50, lx: 14, ly: 46, rx: 14, ry: 46, jy: 0 }, { jt: 0 }],
      [0.6, { ex: 0.5, tx: 0.2, ha: 4 }, { ex: -0.3, ha: -4 }], [1.2, { ex: -0.5, tx: -0.2, ha: -4, mo: 0.6 }, { ex: -0.8, ha: -10, y: -36, lx: 20, ly: 40, rx: 20, ry: 40, jy: 0 }],
      [1.45, {}, { jy: [-30, 'up'], y: -54, lx: 40, ly: -38, rx: 40, ry: -38, mo: 1 }], [1.7, {}, { jy: [0, 'down'], y: -46 }], [1.8, { ex: 0.5, tx: 0.2, ha: 4 }, { jy: 0, lx: 34, ly: -30, rx: 34, ry: -30 }],
      [2.4, {}, {}, { jt: [1, 'lin'] }]
    ]
  },

  // Detective: busca con la lupa, se la pone en el ojo y encuentra algo
  search: {
    box: [-210, -440, 420, 460], dur: 5.2, still: 2.2,
    wear: { p: { hat: ['sleuth', '#B98252', '#8A5A34'] } },
    base: [{ ...SIDE_ARM, jx: -32, zr: 2, ro: 0, ms: 0.5 }, SIDE, { prop: PROP.lens }],
    keys: [
      // husmea el suelo a la derecha
      [0, { x: 8, lean: 14, bend: 6, ha: 4, tx: 0.7, ty: 0.8, ex: 0.8, ey: 0.9, rx: 62, ry: 74, y: -78, mo: 0, br: -0.2, ba: -0.5, hy: 0, eo: 1 }, { ha: 10, tx: 0.7, ty: 0.4, ex: 0.7, ey: 0.6, mo: 0, limp: 0.3, lx: 12, ly: 50 }, { pa: 104, big: 0 }],
      [0.5, { rx: 82, ry: 56, ha: 8 }, { ha: 14 }, { pa: 96 }], [1, { rx: 54, ry: 80, ha: 2, x: 4 }, {}, { pa: 108 }], [1.35, { rx: 70, ry: 66, ha: 6 }, {}, { pa: 98 }], [1.62, {}, {}, { big: 0 }],
      // se asoma con el ojo gigante
      [1.75, { x: 0, lean: 0, bend: 0, tx: 0, ty: 0, ex: 0, ey: 0, rx: 0, ry: -38, y: -92, ba: 0, br: 0.8, ha: 5, hy: 4 }, { ha: 0, tx: 0.2, ty: 0, ex: 0, ey: 0 }, { pa: 0, big: 1 }],
      [2.2, { ex: -0.8, ha: 8, rx: 0, ry: -38 }], [2.35, { ex: -0.8 }], [2.65, { ex: 0.8, ha: -2, ey: 0.2 }], [2.85, { ex: 0.8 }], [3.1, { ex: 0, ey: 0, ha: 5, rx: 0, ry: -38, hy: 4, br: 0.8 }, { ha: 0, limp: 0.3, lx: 12, ly: 50 }, { pa: 0, big: 1 }],
      // ¡lo encontró!
      [3.4, { rx: 46, ry: 36, y: -74, mo: 0.1, hy: 0 }, {}, { pa: 12, big: 0 }],
      [3.7, { rx: 78, ry: -34, y: -99, mo: 0.9, ms: 1, br: 1.2, ha: 9, lean: 4, ty: -0.2 }, { mo: 0.9, ha: 8, limp: 0, lx: 40, ly: -40 }, { pa: 20 }],
      [4, { rx: 70, ry: -46, y: -90, ha: 4 }, { lx: 32, ly: -50 }, { pa: 8 }], [4.3, { rx: 78, ry: -34, y: -96, ha: 8, mo: 0.8 }, { lx: 42, ly: -38, mo: 0.8 }, { pa: 20 }],
      [4.7, { rx: 60, ry: 40, mo: 0.1, ms: 0.5, br: 0, lean: 6 }, { mo: 0, lx: 12, ly: 50 }, { pa: 70, big: 0 }]
    ]
  },

  // Chocolate caliente: sopla, bebe y suspira contento
  cocoa: {
    box: SITTING, dur: 5.8, still: 0.4,
    base: [{ ...SIT, zr: 2, zl: 1, lx: 10, ly: 92, lo: 0.3, ro: 0, rh: 0 }, { ...T_SIT, jx: 168, jr: 0, z: 2 }, { prop: PROP.mug }],
    keys: [
      [0, { rx: 18, ry: 36, ha: 0, lean: 0, tx: 0, ty: 0.2, ex: 0.1, ey: 0.6, mo: 0, mw: 1, ms: 0.8, eo: 1, br: 0, st: 1, hy: 0 }, { lean: -9, ha: -12, tx: -0.6, eo: 1, ex: -0.5, ey: 0, mo: 0, lx: 10, ly: 48, rx: 10, ry: 48 }, { pa: 0 }],
      // sopla
      [0.6, { rx: 4, ry: 4, ha: 4, ty: 0.4, mw: 0.35, ms: 0, mo: 0.12, hy: -4, st: 1.04 }], [0.9, { hy: 3, st: 0.98, mo: 0.2 }], [1.2, { hy: -3, st: 1.04, mo: 0.08 }], [1.5, { hy: 3, st: 0.98, mo: 0.2, mw: 0.35, eo: 1 }],
      // bebe
      [1.95, { rx: -6, ry: -32, ha: -4, ty: -0.1, mw: 0.5, mo: 0.1, hy: 0, st: 1, eo: 0 }, {}, { pa: -10 }], [2.4, { rx: -8, ry: -38, ha: -9, ty: -0.35 }, {}, { pa: -26 }], [2.8, { rx: -8, ry: -36, ha: -8, eo: 0 }, { eo: 1 }, { pa: -24 }],
      // suspiro
      [3.3, { rx: 18, ry: 30, ha: 5, ty: 0, mo: 0.5, mw: 1, ms: 1.2, st: 1.03, br: 0.8, hy: -4, eo: 0 }, { eo: 0, mo: 0.3 }, { pa: 0 }], [3.8, { st: 0.97, hy: 3, mo: 0.1, br: 0.2 }], [4, { eo: 1 }, { eo: 1 }],
      [4.4, { tx: 0.7, ex: 0.7, ey: 0.4, ha: 9, mo: 0.3, ms: 1, lean: 3 }, { tx: -0.4, ty: -0.3, ha: -16, mo: 0.6 }], [5.1, { tx: 0.6, ha: 8, mo: 0.2, rx: 20, ry: 34 }, { ha: -12, mo: 0.5 }]
    ]
  },

  // ---------- Al acertar ----------
  // Puño cerrado hacia abajo: «¡sí!»
  fist: {
    box: P_BOX, dur: 2.6, still: 0.72,
    base: [{ ...SIDE_ARM, zr: 2, ro: 0 }, { ...SIDE, limp: 0.4 }],
    keys: [
      [0, { rx: 20, ry: 90, y: -92, lean: 0, ha: 0, ty: 0, br: 0, ba: 0, mo: 0.2, eo: 1, st: 1, frx: 42, fry: -16, frr: 0 }, { mo: 0.2, ha: 0, lx: 10, ly: 54, limp: 0.4, jy: -24 }],
      [0.3, { rx: 66, ry: -66, y: -98, st: 1.04, lean: 5, ha: 8, ty: -0.2, br: 0.8, mo: 0.4, frx: 50, fry: -40, frr: 14 }, { ha: 8 }],
      [0.42, { eo: 0 }],
      [0.6, { rx: 34, ry: 26, y: -66, st: 0.94, lean: -6, bend: -4, ha: -10, ty: 0.4, ba: -0.8, br: 0, mo: 0.8, frx: 46, fry: -16, frr: 0 }, { ha: -8, mo: 0.9, limp: 0.6, jy: -30 }],
      [0.8, { rx: 36, ry: 18, y: -72 }], [0.95, { rx: 34, ry: 28, y: -66, mo: 0.7 }, { jy: -30 }],
      [1.25, { rx: 68, ry: -54, y: -96, st: 1.02, lean: 4, bend: 0, ha: 7, ty: -0.1, ba: 0, br: 0.8, eo: 0 }, { jy: -24, limp: 0, lx: 40, ly: -40, ha: 6 }], [1.35, { eo: 1 }],
      [1.5, { rx: 60, ry: -66, y: -88, ha: 2 }, { lx: 32, ly: -50 }], [1.75, { rx: 68, ry: -54, y: -95, ha: 8 }, { lx: 42, ly: -38 }], [2, { rx: 60, ry: -64, y: -90, ha: 3, mo: 0.7 }, { lx: 34, ly: -48, mo: 0.8 }], [2.3, { rx: 44, ry: 30, mo: 0.3, br: 0.2 }, { mo: 0.3 }]
    ]
  },
  // Aplauden los dos
  clap: {
    box: WIDE, dur: 2.4, still: 0.75,
    base: [{ zl: 2, zr: 2, lo: 0.6, ro: 0.6, jx: -40, mo: 0.7, br: 0.6 }, { ...BESIDE, jx: 128, zl: 2, zr: 2, mo: 0.8 }],
    keys: [
      ...beat(0, 2.2, 0.2, [{ lx: -32, ly: 34, rx: -32, ry: 34, lh: 30, rh: 30, y: -90 }, { lx: -12, ly: 16, rx: -12, ry: 16, y: -48 }], [{ lx: 16, ly: 26, rx: 16, ry: 26, lh: 10, rh: 10, y: -95 }, { lx: 18, ly: 8, rx: 18, ry: 8, y: -53 }]),
      [0, { ha: -6, tx: 0, ex: 0, eo: 1, lean: -2 }, { ha: 8, jy: 0, eo: 0, tx: 0, ex: 0 }], [0.6, { ha: 7, lean: 2, eo: 1 }, { ha: -8 }], [0.7, { eo: 0 }], [1.2, { ha: -6, lean: -2, eo: 0 }, { ha: 8, jy: 0, eo: 0 }], [1.3, { eo: 1 }, { eo: 1 }],
      [1.5, { tx: 0.6, ex: 0.6 }, { jy: [-34, 'up'], tx: -0.4, ex: -0.4 }], [1.75, { ha: 9, lean: 3 }, { jy: [0, 'down'], ha: -4 }], [2, { tx: 0.3, ex: 0.3 }, { jy: 0, tx: 0, ex: 0, eo: 1 }]
    ]
  },

  // ---------- Al fallar ----------
  // Se lleva la mano a la frente y luego sonríe: no pasa nada
  oops: {
    box: P_BOX, dur: 4.2, still: 0.9,
    base: [{ ...SIDE_ARM, zr: 2 }, { ...SIDE, limp: 0.3 }],
    keys: [
      [0, { rx: 30, ry: 70, ro: 0.5, ha: 0, hy: 0, ty: 0, lean: 0, ms: 0.2, mw: 0.8, mo: 0.2, br: 0.6, ba: 0.3, eo: 1, ex: 0, ey: 0, y: -92, tx: 0, rh: 0 }, { ha: 0, tx: 0.5, ty: -0.3, mo: 0, lx: 10, ly: 54, rx: 12, ry: 50, ms: 0.5, limp: 0.3 }],
      [0.22, { rx: 60, ry: -50, ro: 0.6, hy: -5, eo: 1 }],
      [0.42, { rx: -26, ry: -110, ro: 0.35, rh: -30, eo: 0, ha: -8, hy: 10, ty: 0.5, ms: -0.6, mo: 0, br: -0.2, ba: 0.8, y: -84 }, { ha: -4 }],
      [0.6, { hy: 5 }], [0.9, { rx: -20, ry: -106, ha: -4 }], [1.2, { rx: -28, ry: -108, ha: -9, hy: 7 }, { tx: 0.6, ty: -0.5, ha: 8 }], [1.5, { rx: -22, ry: -106, ha: -4, eo: 0, ty: 0.5 }, { limp: 0.3 }],
      // el peluche le da unas palmadas y él se recompone
      [1.75, {}, { limp: 0, lx: 14, ly: 40, rx: 36, ry: -14 }], [1.95, { ha: -2 }, { rx: 42, ry: 4 }], [2.15, {}, { rx: 34, ry: -18 }], [2.35, { rx: -18, ry: -100, eo: 0, mo: 0, ms: -0.3 }, { rx: 42, ry: 4 }],
      [2.5, { eo: 1, ba: 0.4 }], [2.75, { rx: 70, ry: -60, ro: 0.9, ha: 7, hy: 0, ty: 0, ms: 0.7, mo: 0.3, br: 0.6, ba: 0, y: -94, rh: 0, lean: 3 }, { rx: 12, ry: 50, mo: 0.5, ha: 5, ms: 1, limp: 0 }],
      [3.1, { rx: 84, ry: 2, ha: 9, mo: 0.5, ms: 1 }], [3.5, { rx: 78, ry: 8, ha: 4, tx: 0.1 }, { mo: 0.3, limp: 0.3 }]
    ]
  },
  // Se encoge de hombros junto al peluche
  shrug: {
    box: WIDE, dur: 3.8, still: 0.8,
    base: [{ zl: 2, zr: 2, jx: -40, ms: 0.3, mw: 0.8 }, { ...BESIDE, jx: 130, ms: 0.2 }],
    keys: [
      [0, { lx: 18, ly: 96, rx: 18, ry: 96, lo: 0.3, ro: 0.3, hy: 0, ha: 0, br: 0, ba: 0, mo: 0, lh: 0, rh: 0, y: -90, eo: 1, tx: 0, ex: 0, ms: -0.2, st: 1 }, { lx: 12, ly: 50, rx: 12, ry: 50, ha: 0, hy: 0, mo: 0, eo: 1, tx: 0, ty: 0, ex: 0, y: -50, ms: 0.2 }],
      [0.45, { lx: 82, ly: 20, rx: 82, ry: 20, lo: 1, ro: 1, lh: 50, rh: 50, hy: 14, ha: 12, br: 1, ba: 0.6, y: -96, st: 1.03 }, { ha: -2 }],
      [0.75, { lx: 80, ly: 26, rx: 80, ry: 26, hy: 12, ha: 10 }, { lx: 46, ly: 8, rx: 46, ry: 8, hy: 7, ha: -14 }], [1.35, { lx: 82, ly: 22, rx: 82, ry: 22, ha: 12, hy: 13, st: 1.03 }, { ha: -12, hy: 6, lx: 46, ly: 8, rx: 46, ry: 8 }],
      // se miran y se ríen
      [1.75, { lx: 34, ly: 84, rx: 34, ry: 84, hy: 0, lh: 0, rh: 0, st: 1, ha: 6, tx: 0.7, ex: 0.7, ba: 0, br: 0.2, ms: 0.6 }, { lx: 14, ly: 48, rx: 14, ry: 48, hy: 0, ha: -6, tx: -0.7, ex: -0.7, ty: -0.3 }],
      [2.1, { ms: 1, mo: 0.6, ha: 10, y: -94, br: 0.6 }, { ms: 1, mo: 0.8, ha: -10, y: -54 }], [2.25, { eo: 0, y: -87 }, { eo: 0, y: -46 }], [2.4, { y: -95 }, { y: -54 }], [2.55, { y: -87 }, { y: -46 }], [2.7, { y: -95, eo: 0, mo: 0.6 }, { y: -54, eo: 0, mo: 0.8 }],
      [2.85, { eo: 1 }, { eo: 1 }], [3.2, { tx: 0, ex: 0, mo: 0.2, ha: 2, y: -90, lx: 20, ly: 92, rx: 20, ry: 92, lo: 0.3, ro: 0.3, ms: 0.6 }, { tx: 0, ex: 0, ty: 0, mo: 0.2, ha: 0, y: -50 }]
    ]
  },

  // Cosquillas al tocarlo: se dobla de la risa
  tickle: {
    box: P_BOX, dur: 1.9, loop: false, still: 0.7,
    base: [{ ...SIDE_ARM, zr: 2 }, { ...SIDE, limp: 0.5 }],
    keys: [
      [0, { rx: 14, ry: 104, ha: 0, lean: 0, bend: 0, y: -92, mo: 0.2, eo: 1, br: 0, ty: 0, x: 0, hy: 0, ro: 0.3 }, { mo: 0.2, eo: 1, ha: 0 }],
      [0.14, { rx: 30, ry: 50, hy: -8, br: 1.1, mo: 0.4, eo: 1 }, { eo: 1 }], [0.26, { eo: 0 }, { eo: 0 }],
      [0.34, { rx: -42, ry: 66, ro: 0.5, lean: -10, bend: -6, ha: -10, y: -76, mo: 0.9, hy: 0, x: -6 }, { mo: 1, ha: 12 }],
      [0.48, { y: -84, hy: 5 }], [0.62, { y: -72, ha: -4, lean: 6, bend: 6, x: 4, hy: -2 }, { ha: -6 }], [0.76, { y: -84, hy: 5 }], [0.9, { y: -72, ha: -12, lean: -8, x: -5, hy: -2 }, { ha: 12 }], [1.04, { y: -84, hy: 4 }], [1.18, { y: -74, ha: 4, lean: 4, bend: 0, x: 2, rx: -40, ry: 62, mo: 0.9, hy: 0, eo: 0 }, { ha: 0, eo: 0, mo: 0.9 }],
      [1.32, { eo: 1 }, { eo: 1 }], [1.6, { rx: 20, ry: 90, ro: 0.3, y: -94, ha: 3, lean: 0, x: 0, mo: 0.4, br: 0.3 }, { mo: 0.3 }], [1.85, { rx: 14, ry: 104, y: -92, ha: 0, mo: 0.2, br: 0 }, { mo: 0.2 }]
    ]
  }
};
