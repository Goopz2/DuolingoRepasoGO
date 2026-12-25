// Actuaciones con las expresiones nuevas: amor, mareo, guiño, rubor, lengua afuera, susto, estornudo…
// El formato de las claves está explicado en clips.js. Al final se saca la versión del peluche de casi todas.
import { deepen } from './depth.js';
import { P_BOX, T_BOX, SIDE, SIDE_ARM, HUG, HUG_ARMS, SIT, T_SIT, beat } from './stances.js';

const WIDE = [-206, -440, 412, 460];
const SITTING = [-178, -402, 412, 422];
// Con el peluche en brazos (solo queda libre la mano derecha) y con el peluche parado al lado (las dos libres)
const side = (clip) => ({ box: P_BOX, ...clip, base: [{ ...SIDE_ARM, zr: 2, ...clip.base?.[0] }, { ...SIDE, ...clip.base?.[1] }, clip.base?.[2]] });
const pair = (clip) => ({ box: WIDE, ...clip, base: [{ zl: 2, zr: 2, jx: -46, ...clip.base?.[0] }, { jx: 134, jy: 0, jr: 0, z: 2, ...clip.base?.[1] }, clip.base?.[2]] });

// Poses de calma con las que empiezan y terminan casi todas
const CALM = { y: -92, x: 0, lean: 0, bend: 0, st: 1, ha: 0, hy: 0, tx: 0, ty: 0, ex: 0, ey: 0, eo: 1, mo: 0, br: 0, ba: 0, ms: 0.9, mw: 1 };
const R0 = { rx: 14, ry: 104, ro: 0.35, rh: 0 };
const L0 = { lx: 14, ly: 104, lo: 0.35, lh: 0 };
const T0 = { y: -50, x: 0, lean: 0, st: 1, ha: 0, hy: 0, tx: 0, ty: 0, ex: 0, eo: 1, mo: 0, br: 0, ms: 0.9, lx: 12, ly: 52, rx: 12, ry: 52 };
const H0 = { ha: 0, tx: 0, ty: 0, ex: 0, ey: 0, eo: 1, mo: 0, limp: 0.4, lx: 10, ly: 54, rx: 10, ry: 54, jr: -7, jy: -24 };
// Las dos manos en espejo
const both = (x, y, o, h = 0) => ({ lx: x, ly: y, rx: x, ry: y, ...(o == null ? {} : { lo: o, ro: o, lh: h, rh: h }) });

// Abrazo a uno mismo: cada mano llega al brazo contrario, una más arriba que la otra
const WRAP = { lx: -86, ly: 12, rx: -86, ry: 18, lo: 0, ro: 0, lh: 0, rh: 0 };
const T_WRAP = { lx: -38, ly: 18, rx: -38, ry: 12 };

const PUNCH = {
  // Bostezo con estirón: se le pega al peluche
  yawn: pair({
    calm: true, dur: 5, still: 1.4, gaze: 0.3,
    keys: [
      [0, { ...CALM, ...R0, ...L0, ea: 1 }, { ...T0, ea: 1 }],
      [0.4, { hy: 5, ty: 0.2, eo: 0.7, ha: -3, y: -86 }],
      [0.95, { mo: 0.75, mw: 0.75, eo: 0, ea: -1, br: 0.9, ty: -0.45, ha: -8, hy: -5, st: 1.05, y: -98, lean: -4, lx: 66, ly: -106, lo: 0.1, rx: -8, ry: -40, ro: 0.6, rh: 10 }],
      [1.5, { mo: 1, mw: 0.85, st: 1.07, lx: 58, ly: -114, lo: 0.9, ha: -11, lean: -6 }, { tx: -0.5, ex: -0.6, ha: -4, br: 0.4 }],
      [1.95, { mo: 0.9, lx: 64, ly: -108, ha: -9 }, { ha: 0, tx: -0.3, eo: 1 }],
      [2.3, { mo: 0.15, mw: 0.8, ty: 0.15, hy: 4, st: 0.98, y: -88, lean: 0, ha: 3, ...L0, rx: 24, ry: 60, br: 0.2, eo: 0.45, ea: 1 }, { mo: 0.7, mw: 0.8, eo: 0, ea: -1, ty: -0.4, hy: -4, st: 1.05, lx: 34, ly: -46, rx: 34, ry: -46 }],
      // saborea y parpadea pesado
      [2.55, { mo: 0.02, eo: 0.5 }], [2.75, { mo: 0.2 }, { mo: 1, lx: 30, ly: -52, rx: 30, ry: -52 }], [2.95, { mo: 0 }], [3.15, { eo: 0.4, tx: 0 }, { mo: 0.6 }],
      [3.45, { tx: 0.5, ha: 6, eo: 0.7, ...R0 }, { mo: 0, eo: 0.5, lx: 14, ly: 48, rx: 14, ry: 48, ty: 0.2, hy: 2, st: 0.98 }], [3.62, { tx: -0.5, ha: -5 }], [3.8, { tx: 0.35, ha: 4, eo: 1 }], [4, { tx: 0, ha: 0, br: 0.8, ms: 1.1, mo: 0.35, hy: -3 }, { eo: 1, mo: 0.4, br: 0.4, ea: 1 }],
      [4.5, { mo: 0.1, br: 0.3, hy: 0 }, { mo: 0.1 }]
    ]
  }),
  // Calentamiento: se inclina a un lado y al otro, y una sentadilla
  stretch: pair({
    calm: true, dur: 4.8, still: 0.9,
    keys: [
      [0, { ...CALM, ...R0, ...L0 }, T0],
      [0.45, { y: -84, ...both(70, -20, 0.6) }, { y: -44, ...both(34, -8) }],
      [0.9, { y: -97, st: 1.05, lean: -11, bend: -9, ha: -5, x: 7, lx: 34, ly: 62, lo: 0.4, rx: 58, ry: -118, ro: 0.8, rh: -20, eo: 0, ms: 1.1, mo: 0.2, br: 0.6 }, { lean: -10, bend: -8, ha: -5, lx: 16, ly: 34, rx: 29, ry: -56, eo: 0, y: -53 }],
      [1.35, { lean: -13, bend: -10, rx: 54, ry: -120 }], [1.75, { lean: 0, bend: 0, x: 0, st: 1, y: -88, ...both(74, -30, 0.7), eo: 1 }, { lean: 0, bend: 0, y: -46, ...both(36, -12), eo: 1 }],
      [2.2, { y: -97, st: 1.05, lean: 11, bend: 9, ha: 5, x: -7, rx: 34, ry: 62, ro: 0.4, rh: 0, lx: 58, ly: -118, lo: 0.8, lh: -20, eo: 0 }, { lean: 10, bend: 8, ha: 5, rx: 16, ry: 34, lx: 29, ly: -56, eo: 0, y: -53 }],
      [2.6, { lean: 13, bend: 10, lx: 54, ly: -120, eo: 0 }], [2.75, { eo: 1 }, { eo: 1 }],
      [3.1, { y: -54, st: 0.96, lean: 0, bend: 0, x: 0, ha: 0, ...both(52, 16, 0.2), lh: 0, br: -0.2, ms: 0.4, mo: 0 }, { y: -30, lean: 0, bend: 0, ha: 0, ...both(26, 8) }],
      [3.35, { y: -58 }], [3.7, { y: -99, st: 1.05, ...both(62, -98, 0.9), br: 1, ms: 1.1, mo: 0.8, ty: -0.2 }, { y: -55, ...both(34, -46), mo: 0.8, ty: -0.2 }],
      [4.1, { y: -90, st: 1, ...both(70, -80, 0.9), mo: 0.6 }, { y: -49, ...both(38, -40), mo: 0.6 }], [4.5, { y: -93, lx: 30, ly: 80, rx: 30, ry: 80, lo: 0.35, ro: 0.35, mo: 0.1, br: 0.2, ty: 0 }, { ...both(16, 46), mo: 0.1, ty: 0 }]
    ]
  }),
  // ¡A… a… achís!
  sneeze: side({
    calm: true, dur: 4.6, still: 1.45, extra: 'achuP', gaze: 0.2,
    keys: [
      [0, { ...CALM, ...R0, bl: 0 }, H0, { fx: 0 }],
      [0.35, { ex: 0.1, ey: 0.6, br: 0.7, mw: 0.6, ms: 0.2, hy: -3 }],
      [0.7, { mo: 0.35, mw: 0.6, eo: 0.82, ba: 0.4, br: 1.1, ty: -0.35, ha: -5, st: 1.03, y: -95, rx: 66, ry: 44, ro: 0.8 }, { tx: 0.6, ty: -0.4, ex: 0.5 }],
      [0.95, { mo: 0.2, ty: -0.2, hy: 0 }], [1.35, { mo: 0.65, eo: 0.6, ba: 0.5, ty: -0.65, ha: -8, hy: -8, st: 1.06, y: -99, rx: 86, ry: 6 }, { limp: 0.2, jr: -10, ha: -6 }],
      [1.62, { mo: 0.7, eo: 0, ty: -0.7, st: 1.07 }, { eo: 1 }, { fx: 0 }],
      [1.74, { mo: 0.9, mw: 1.1, eo: 0, ty: 0.95, ha: 4, hy: 15, st: 0.9, y: -66, bend: 4, rx: 52, ry: 64, ba: -0.8, br: -0.6 }, { limp: 1, jr: 12, eo: 0, ha: 12, br: 1 }, { fx: 0.12 }],
      [2.05, { y: -74, mo: 0.4 }, { jr: -14 }, { fx: [0.7, 'out'] }], [2.3, { y: -88, st: 1, hy: 2, ty: 0.3, bend: 0, mo: 0, mw: 0.7, ba: 0, br: 0.3 }, { jr: -7, limp: 0.4 }, { fx: 1 }], [2.31, {}, {}, { fx: [0, 'hold'] }],
      // se rasca la nariz, un poco apenado
      [2.6, { eo: 0.6, rx: -42, ry: -36, ro: 0.1, rh: 20, ha: -4 }, { eo: 1, ha: 0, tx: 0.5 }], [2.78, { rx: -32, ry: -40 }], [2.96, { rx: -44, ry: -35 }], [3.14, { rx: -32, ry: -40, eo: 0.8 }],
      [3.45, { ...R0, eo: 1, ty: 0, ha: 7, ms: 1.1, mw: 1, mo: 0.4, br: 0.7, bl: 0.9, hy: 0 }, { mo: 0.5, ha: 8 }], [4.1, { ha: 4, mo: 0.2, bl: 0.6 }, { mo: 0.2 }]
    ]
  }),
  // Mareado: todo le da vueltas y se sacude
  dizzy: side({
    dur: 3.6, still: 1, extra: 'orbitP', gaze: 0,
    keys: [
      [0, { ...CALM, ...R0, ed: 1, fly: -16, fry: -16 }, { ...H0, ed: 1 }, { fx: 0 }],
      [0.35, { x: -13, lean: -8, ha: 13, y: -84, rx: 84, ry: 24, ro: 0.8, ms: -0.2, mw: 0.7, mo: 0.15, br: 0.6, ba: 0.4 }, { ha: -12, mo: 0.2 }, { fx: 1 }],
      [0.75, { x: 4, lean: 3, ha: 2, y: -95, hy: 5 }], [1.1, { x: 14, lean: 9, ha: -13, y: -83, hy: 0, rx: 92, ry: -6 }, { ha: 13 }], [1.5, { x: -3, lean: -3, ha: 0, y: -95, hy: 5 }],
      [1.85, { x: -12, lean: -8, ha: 12, y: -84, hy: 0, rx: 84, ry: 28, mo: 0.25 }, { ha: -11 }], [2.2, { x: 0, lean: 0, ha: 0, y: -90, ed: 1 }, { ed: 1, ha: 0 }, { fx: 1 }],
      // se sacude
      [2.3, { ed: 0, eo: 0, rx: 30, ry: 84 }, { ed: 0, eo: 0 }, { fx: 0 }], [2.4, { tx: 0.7, ha: 8 }, { tx: -0.6 }], [2.52, { tx: -0.7, ha: -8 }, { tx: 0.6 }], [2.64, { tx: 0.6, ha: 7 }, { tx: -0.5 }], [2.76, { tx: -0.4, ha: -4 }, { tx: 0.3 }],
      [2.92, { tx: 0, ha: 5, eo: 1, ba: 0, ms: 1.1, mw: 1, mo: 0.5, br: 0.8, ro: 0.35 }, { tx: 0, eo: 1, mo: 0.5, ha: 6 }], [3.3, { mo: 0.2, ha: 2, ed: 0 }, { ed: 0, mo: 0.2 }],
      [3.59, { ed: 0 }, { ed: 0 }]
    ]
  }),
  // Enamorado: ojos de corazón y manos en las mejillas
  love: pair({
    dur: 4, still: 0.8, extra: 'heartsP',
    base: [{ eh: 1, bl: 0.8, ms: 1.2 }, { eh: 1, bl: 0.6 }],
    keys: [
      [0, { y: -90, x: -7, lean: -5, ha: 9, hy: 0, ...both(15, -48, 0.45, -20), mo: 0.35, br: 0.7, fry: -16, frr: 0, fly: -16, flr: 0 }, { x: 4, lean: 5, ha: -9, y: -50, ...both(14, -26), mo: 0.4 }],
      [0.5, { y: -97, x: 0, lean: 0, ha: 2, ...both(18, -54) }, { x: 0, lean: 0, ha: 0, y: -54 }],
      [1, { y: -90, x: 8, lean: 6, ha: -9, ...both(15, -48), fly: -34, flr: 14, mo: 0.5 }, { x: -4, lean: -5, ha: 9, y: -50 }],
      [1.5, { y: -97, x: 0, lean: 0, ha: 0, fly: -16, flr: 0, ...both(18, -54) }, { x: 0, lean: 0, y: -54, ha: 0 }],
      // suspira y se abraza
      [2, { y: -84, x: -5, lean: -4, ha: 8, ...WRAP, mo: 0.1, st: 0.98 }, { x: 4, lean: 5, ha: -9, y: -50, ...T_WRAP }],
      [2.5, { y: -99, st: 1.04, ha: 4, hy: -4, mo: 0.6 }, { y: -56, st: 1.04, ha: 0 }], [3, { y: -88, st: 0.99, hy: 0, x: 6, lean: 5, ha: -8, ...WRAP, mo: 0.2 }, { y: -48, st: 1, x: -4, lean: -5, ha: 9, ...T_WRAP }],
      [3.5, { y: -96, x: 0, lean: 0, ha: 0, st: 1, ...both(0, -20, 0.45, 10) }, { y: -54, x: 0, lean: 0, ha: 0, ...both(0, -10) }]
    ]
  }),
  // Manda un beso volado y guiña el ojo
  kiss: side({
    calm: true, dur: 3.6, still: 1.75, extra: 'kissP',
    keys: [
      [0, { ...CALM, ...R0, wk: 0, bl: 0 }, H0, { fx: 0 }],
      [0.3, { y: -84, ha: -5, rx: 40, ry: 50 }],
      [0.62, { y: -94, rx: -34, ry: -36, ro: 0.4, rh: 10, ha: 4, ty: 0.1, mw: 0.35, ms: 0.1, mo: 0.08, eo: 0, br: 0.4, bl: 0.5 }, { tx: 0.6, ty: -0.4, ex: 0.4 }],
      [0.95, { hy: 5, mo: 0.02, rx: -38, ry: -34 }], [1.1, { hy: -4, mo: 0.2, mw: 0.4, ha: 6 }, {}, { fx: 0 }], [1.2, { eo: 1, wk: 1 }],
      [1.4, { rx: 98, ry: -10, ro: 1, rh: 20, y: -97, lean: 5, ha: 9, ms: 1.25, mw: 1, mo: 0.4, bl: 0.9, br: 0.7 }, { ha: -4, mo: 0.6, limp: 0, lx: 30, ly: -30 }, { fx: 0.18 }],
      [1.9, { rx: 104, ry: -2, ha: 7, lean: 4, wk: 1 }, { lx: 38, ly: -42 }], [2.0, { wk: 0 }], [2.2, { rx: 100, ry: -14, ro: 1, rh: 10 }, { lx: 30, ly: -48 }], [2.4, { rx: 108, ry: 2, rh: -16 }, { lx: 38, ly: -40 }, { fx: [1, 'lin'] }], [2.41, {}, {}, { fx: [0, 'hold'] }],
      [2.6, { rx: 90, ry: -14, rh: 10, y: -92, ha: 5 }, { lx: 30, ly: -46, mo: 0.6 }], [2.85, { rx: 104, ry: 0, rh: -12 }], [3.2, { ...R0, lean: 0, ha: 0, mo: 0.15, bl: 0.4 }, { lx: 12, ly: 50, limp: 0.4, mo: 0.1 }]
    ]
  }),
  // ¡Choca esos cinco!
  highfive: side({
    dur: 2.3, loop: false, still: 0.72, extra: 'sparkP',
    keys: [
      [0, { ...CALM, ...R0, eo: 1 }, H0, { fx: 0 }],
      [0.2, { y: -76, rx: 48, ry: 40, ro: 0.8, ha: -5, lean: -4, br: 0.6, mo: 0.3 }, { jy: -30 }],
      [0.46, { y: -99, rx: 104, ry: -58, ro: 1, rh: 14, ha: 8, lean: 5, mo: 0.85, br: 1 }, { jy: -24, mo: 0.6 }],
      [0.58, { rx: 94, ry: -46 }, {}, { fx: 0 }], [0.68, { rx: 112, ry: -64, y: -102, st: 1.04 }, { mo: 0.9 }, { fx: 1 }], [0.78, { eo: 0 }, { eo: 0 }], [0.86, { rx: 94, ry: -40, y: -84, st: 0.98, ha: 3 }, { limp: 0, lx: 34, ly: -30 }],
      [1.08, { rx: 106, ry: -56, y: -96, st: 1, ha: 9 }, { lx: 42, ly: -44 }], [1.3, { rx: 96, ry: -46, y: -90, eo: 0 }, { lx: 34, ly: -50, eo: 0 }, { fx: 1 }], [1.42, { eo: 1 }, { eo: 1 }], [1.7, { rx: 44, ry: 40, mo: 0.4, ro: 0.4, lean: 0, ha: 3 }, { lx: 40, ly: -30 }, { fx: 0 }],
      [2.2, { ...CALM, ...R0, mo: 0.15 }, H0]
    ]
  }),
  // Saludo de capitán
  salute: side({
    calm: true, dur: 3.4, still: 0.8,
    keys: [
      [0, { ...CALM, ...R0, wk: 0 }, H0],
      [0.25, { y: -80, rx: 40, ry: 60, ha: -3 }],
      [0.5, { y: -101, st: 1.04, rx: 43, ry: -103, ro: 0.08, rh: -56, ha: 3, ms: 0.5, br: 0.6, flx: 36, frx: 36 }, { limp: 0, lx: 20, ly: -47, ha: 3, ms: 0.5 }],
      [0.62, { y: -98 }], [1.3, { y: -99, rx: 43, ry: -103, ms: 0.6, st: 1.04 }, { lx: 20, ly: -47 }], [1.45, { wk: 1, ms: 1.2, mo: 0.3 }], [1.75, { wk: 1 }], [1.85, { wk: 0 }],
      [2.05, { rx: 82, ry: -76, ro: 0.9, rh: 0, ha: 9, lean: 4, mo: 0.8, y: -94, st: 1 }, { lx: 40, ly: -36, mo: 0.8, ha: 6 }], [2.35, { rx: 92, ry: -58, ha: 6 }, { lx: 34, ly: -46 }], [2.75, { rx: 40, ry: 50, mo: 0.2, lean: 0, ro: 0.4, flx: 42, frx: 42 }, { lx: 20, ly: 30, mo: 0.2 }]
    ]
  }),
  // Le da pena: se tapa la boca, se sonroja y juega con el pie
  shy: pair({
    calm: true, dur: 4.4, still: 1, extra: 'heartsT',
    keys: [
      [0, { ...CALM, ...R0, ...L0, bl: 0.2, frx: 42, fry: -16, frr: 0 }, { ...T0, bl: 0 }, { fx: 0 }],
      [0.5, { bl: 1, tx: -0.55, ty: 0.35, ex: -0.7, ey: 0.4, ha: -9, ...both(-26, 34, 0.4, 30), mw: 0.6, y: -86, br: 0.5, ba: 0.4 }, { tx: -0.6, ex: -0.7, ha: -5, br: 0.5 }, { fx: 0 }],
      [0.85, { frx: 52, fry: -22, frr: 14, x: -5 }], [1.15, { frx: 34, fry: -24, frr: -16, ha: -12 }, {}, { fx: 1 }], [1.45, { frx: 52, fry: -22, frr: 14, ha: -8 }], [1.75, { frx: 40, fry: -18, frr: 0 }],
      // espía de reojo
      [2, { ex: 0.6, tx: -0.3, ty: 0.2, ha: -4, bl: 1 }, { mo: 0.6, ...both(20, -4) }], [2.45, { ex: 0.6 }, { ...both(8, 12) }],
      [2.75, { ...both(8, -42, 0.5, -10), eo: 0, tx: 0.3, ha: 8, ty: 0.3, hy: 5, mw: 0.8, ms: 1.2 }, { ...both(20, -4), mo: 0.7 }], [3.1, { hy: -2, ha: 5 }, { ...both(8, 12) }], [3.4, { hy: 5, ha: 9, eo: 0 }, { ...both(18, 0) }, { fx: 1 }],
      [3.65, { eo: 1, ha: 5, tx: 0, ex: 0, ey: 0, ba: 0, ty: 0, hy: 0, mo: 0.35, mw: 1, bl: 0.8 }, { mo: 0.3 }, { fx: 0 }], [4.05, { ...both(24, 88, 0.35), mo: 0.1, x: 0, y: -92, ha: 0, bl: 0.5 }, { ...both(12, 50), tx: 0, ex: 0, ha: 0 }]
    ]
  }),
  // ¡Ay! Un sustito y se ríe
  surprise: pair({
    dur: 2.9, loop: false, still: 0.42, extra: 'bangP',
    keys: [
      [0, { ...CALM, ...R0, ...L0, jy: 0, pu: 1, bl: 0, fly: -16, fry: -16 }, { ...T0, jy: 0 }, { fx: 0 }],
      [0.1, { y: -70, st: 0.94, mo: 0.1, ...both(40, 60, 0.8) }, { y: -36 }, { fx: 0 }],
      [0.18, { y: -100, st: 1.06, jy: 0, eo: 1.14, pu: 0.72, br: 1.4, mo: 0.75, mw: 0.62, ms: 0.5 }, { y: -54, jy: 0, mo: 0.7, br: 1.2 }, { fx: 1 }],
      [0.38, { jy: [-46, 'up'], ...both(82, -64, 1), hy: -6, ty: -0.2, fly: -30, fry: -30, lean: -3 }, { jy: [-34, 'up'], ...both(42, -36) }], [0.6, { jy: [0, 'down'], y: -92, fly: -16, fry: -16 }, { jy: [0, 'down'], y: -50 }], [0.7, { y: -68, st: 0.95, jy: 0 }, { y: -34, jy: 0 }],
      [0.95, { y: -92, st: 1, ...both(15, -48, 0.6, -20), hy: 0, mo: 0.6, eo: 1.1, lean: 0 }, { y: -50, ...both(8, -26) }, { fx: 1 }],
      [1.3, { ...both(16, -50), pu: 0.8, tx: 0.2 }, { tx: -0.5, ex: -0.6 }, { fx: 0 }],
      // se da cuenta de que no era nada
      [1.6, { pu: 1, eo: 1, mw: 1, ms: 1.1, mo: 0.2, br: 0.5, hy: 5, ty: 0.1, bl: 0.7, tx: 0 }], [1.72, { eo: 0 }, { eo: 0 }], [1.85, { mo: 0.8, hy: -2, ...both(-18, 58, 0.5), ha: 7 }, { mo: 0.8, ha: -8, tx: 0, ex: 0, ...both(6, 28) }], [2.02, { hy: 5, y: -84 }, { y: -45 }], [2.19, { hy: -2, y: -93, ha: -4 }, { y: -52, ha: 5 }], [2.36, { hy: 4, y: -86, eo: 0 }, { y: -46, eo: 0 }],
      [2.5, { eo: 1, mo: 0.4 }, { eo: 1, mo: 0.4 }], [2.85, { ...CALM, ...R0, ...L0, mo: 0.15, bl: 0.2 }, { ...T0, mo: 0.15 }]
    ]
  }),
  // Piensa… ¡y se le prende el foco!
  idea: side({
    calm: true, dur: 4.8, still: 2.5, extra: 'bulbP',
    keys: [
      [0, { ...CALM, ...R0, ro: 0.3 }, H0, { fx: 0 }],
      [0.45, { rx: -28, ry: -6, ro: 0.2, rh: 22, tx: 0.4, ty: -0.45, ex: 0.7, ey: -0.8, ha: 7, br: 0.4, ms: 0.15, mw: 0.6, lean: 3 }, { tx: 0.3, ty: -0.5, ha: 5 }],
      [0.85, { rx: -24, ry: 0 }], [1.05, { rx: -29, ry: -7, ha: 9 }], [1.45, { ex: -0.7, tx: -0.35, ha: -7, lean: -2, rx: -25, ry: 0 }, { tx: -0.2, ha: -4 }], [1.75, { rx: -29, ry: -6, ex: -0.7, mo: 0 }, { mo: 0 }, { fx: 0 }],
      [1.95, { ex: 0, ey: 0, tx: 0, ty: 0, ha: 0, hy: 6, y: -82, br: 1.2, eo: 1.1, mw: 0.7 }, { tx: 0.4, ty: -0.5, ha: 0 }, { fx: [1, 'out'] }],
      [2.2, { y: -101, st: 1.05, hy: -5, rx: 62, ry: -92, ro: 0, rh: 0, ms: 1.1, mw: 1, mo: 0.9, ha: 8, lean: 5, ty: -0.2 }, { mo: 0.9, br: 1, limp: 0, lx: 34, ly: -28 }],
      [2.5, { y: -88, st: 0.99, rx: 60, ry: -70, hy: 0 }, { lx: 40, ly: -44 }], [2.8, { y: -97, rx: 62, ry: -92, ha: 5, mo: 0.8 }, { lx: 32, ly: -48 }], [3.1, { y: -89, rx: 60, ry: -72, ha: 9, eo: 1 }, { lx: 40, ly: -36 }], [3.4, { y: -96, rx: 62, ry: -90, mo: 0.7 }, { lx: 33, ly: -46, mo: 0.8 }, { fx: 1 }],
      [3.9, { ...R0, lean: 0, ha: 3, mo: 0.3, br: 0.4, ty: 0, y: -91 }, { lx: 14, ly: 48, mo: 0.2, limp: 0.3 }, { fx: 0 }]
    ]
  }),
  // Reverencia de artista
  bow: pair({
    calm: true, dur: 3.8, still: 1, gaze: 0.4,
    keys: [
      [0, { ...CALM, ...R0, ...L0 }, T0],
      [0.4, { y: -99, st: 1.04, lx: 86, ly: -20, lo: 0.9, rx: 60, ry: -10, ro: 0.8, ha: -5, mo: 0.6, br: 0.8, lean: -3 }, { y: -54, lx: 40, ly: -10, rx: 28, ry: -4, mo: 0.6 }],
      [0.9, { y: -72, st: 0.86, hy: 26, ty: 1, ha: 0, lean: 0, rx: -34, ry: 48, ro: 0.4, rh: 20, lx: 92, ly: 18, eo: 0, mo: 0, ms: 1.1, frx: 36, flx: 48 }, { lx: 42, ly: 8 }], [1.1, {}, { y: -36, st: 0.86, hy: 12, ty: 1, rx: -14, ry: 24, eo: 0, mo: 0 }],
      [1.5, { y: -74, hy: 24, st: 0.87, lx: 94, ly: 14, rx: -34, ry: 48, eo: 0 }], [1.65, { eo: 1 }, { hy: 11 }],
      [2, { y: -99, st: 1.04, hy: -4, ty: -0.2, ...both(84, -56, 1), rh: 0, mo: 0.85, br: 1, ha: 6, flx: 42, frx: 42 }, { y: -55, st: 1.03, hy: 0, ty: -0.2, ...both(42, -34), mo: 0.8, eo: 1 }],
      [2.35, { y: -90, st: 1, ...both(92, -40), ha: 2, hy: 0 }, { y: -48, st: 1, ...both(46, -26) }], [2.7, { y: -95, ...both(84, -56), ha: -5, mo: 0.7 }, { y: -53, ...both(42, -34) }], [3.2, { ...both(30, 70, 0.4), mo: 0.2, ha: 0, br: 0.2, ty: 0, y: -91 }, { ...both(16, 40), mo: 0.2, ty: 0 }]
    ]
  }),
  // Baile del robot: poses secas, con pausa
  robot: pair({
    dur: 4.8, still: 0.5, extra: 'notesP', life: 0.3,
    base: [{ ms: 0.25, mw: 0.7, lo: 0.05, ro: 0.05 }, { ms: 0.2, mw: 0.8 }],
    keys: [
      ...[
        [{ y: -92, lean: 0, ha: 0, tx: 0, x: 0, lx: 66, ly: -34, rx: 54, ry: 58, eo: 1, br: 0.2 }, { y: -50, lean: 0, ha: 0, tx: 0, x: 0, lx: 32, ly: -18, rx: 28, ry: 30, eo: 1 }],
        [{ y: -86, lean: 6, ha: -8, tx: 0.7, x: 6 }, { y: -46, lean: -6, ha: 8, tx: -0.7, x: -3 }],
        [{ y: -92, lean: 0, ha: 0, tx: 0, x: 0, lx: 54, ly: 58, rx: 66, ry: -34 }, { y: -50, lean: 0, ha: 0, tx: 0, x: 0, lx: 28, ly: 30, rx: 32, ry: -18 }],
        [{ y: -86, lean: -6, ha: 8, tx: -0.7, x: -6 }, { y: -46, lean: 6, ha: -8, tx: 0.7, x: 3 }],
        [{ y: -74, lean: 0, ha: 0, tx: 0, x: 0, lx: 60, ly: 22, rx: 60, ry: 22, br: -0.2 }, { y: -40, lean: 0, ha: 0, tx: 0, x: 0, lx: 30, ly: 12, rx: 30, ry: 12 }],
        [{ y: -99, lx: 58, ly: -92, rx: 58, ry: -92, br: 0.9 }, { y: -55, lx: 34, ly: -46, rx: 34, ry: -46 }],
        [{ y: -86, ha: 14, lean: 3, lx: 60, ly: 22, rx: 58, ry: -92, br: 0.2 }, { y: -46, ha: -14, lx: 30, ly: 12, rx: 34, ry: -46 }],
        [{ y: -92, ha: -14, lean: -3, lx: 58, ly: -92, rx: 60, ry: 22 }, { y: -50, ha: 14, lx: 34, ly: -46, rx: 30, ry: 12 }],
        // se le escapa la risa
        [{ ha: 0, lean: 0, tx: 0, lx: 60, ly: 30, rx: 60, ry: 30, eo: 1, mo: 0, ms: 0.25 }, { ha: 0, lx: 28, ly: 16, rx: 28, ry: 16, mo: 0, ms: 0.2 }],
        [{ y: -84, eo: 0, mo: 0.8, ms: 1.1, br: 0.8, hy: 5 }, { y: -45, eo: 0, mo: 0.8, ms: 1 }],
        [{ y: -95, hy: -2, ha: 6, eo: 0, mo: 0.7 }, { y: -53, ha: -7, eo: 0 }],
        [{ y: -88, ha: 0, hy: 0, eo: 1, mo: 0.2, ms: 0.6 }, { y: -48, ha: 0, eo: 1, mo: 0.1, ms: 0.6 }]
      ].flatMap(([p, t], i) => [[Math.round((i * 0.4 + 0.12) * 100) / 100, p, t], [Math.round((i * 0.4 + 0.38) * 100) / 100, p, t]])
    ]
  }),
  // Disco: dedo al cielo, dedo al piso
  disco: pair({
    dur: 3.2, still: 0.1, extra: 'notesP',
    base: [{ ro: 0, ms: 1.1 }, { mo: 0.5 }],
    keys: [
      ...[0, 0.8].flatMap((t) => [
        [t, { rx: 74, ry: -92, x: 12, lean: 7, ha: -8, y: -97, lx: 32, ly: 66, lo: 0.4, fly: -16, flr: 0, tx: 0.3, ty: -0.25 }, { lx: 36, ly: -44, x: -6, lean: -7, ha: 8, y: -54, rx: 16, ry: 34 }],
        [t + 0.4, { rx: -44, ry: 58, x: -10, lean: -6, ha: 8, y: -82, fly: -28, flr: 12, tx: -0.2, ty: 0.25 }, { lx: -14, ly: 28, x: 6, lean: 6, ha: -8, y: -45 }]
      ]),
      [0, { eo: 0, mo: 0.6, br: 0.7 }, { eo: 0 }], [0.7, { eo: 0, mo: 0.3 }, { eo: 0 }], [0.8, { eo: 1 }, { eo: 1 }], [1.5, { eo: 1, mo: 0.6 }],
      // rueda con los brazos
      ...beat(1.6, 2.8, 0.15, [{ lx: -12, ly: 20, rx: -12, ry: 54, lo: 0.1 }, { lx: -4, ly: 10, rx: -4, ry: 28 }], [{ lx: -12, ly: 54, rx: -12, ry: 20, lo: 0.1 }, { lx: -4, ly: 28, rx: -4, ry: 10 }]),
      [1.6, { x: 0, lean: -4, ha: 5, y: -86, tx: 0, ty: 0, fly: -16, flr: 0, eo: 0 }, { x: 0, lean: 4, ha: -5, y: -46, eo: 0 }], [1.9, { y: -96, lean: 0 }, { y: -54, lean: 0 }], [2.2, { y: -86, lean: 5, ha: -6, mo: 0.8 }, { y: -46, lean: -4, ha: 6 }], [2.5, { y: -96, lean: 0, eo: 0 }, { y: -54, lean: 0, eo: 0 }], [2.8, { y: -84, x: -8, lean: -5, ha: 6, mo: 0.6, ty: 0.2 }, { y: -46, x: 4, lean: 4, ha: -6 }]
    ]
  }),
  // Baile del pollito
  chicken: pair({
    dur: 3.2, still: 0.15, extra: 'notesP',
    base: [{ lo: 0.2, ro: 0.2 }, {}],
    keys: [
      ...beat(0, 1.5, 0.15, [{ ...both(26, 2) }, { ...both(14, 0) }], [{ ...both(8, 34) }, { ...both(4, 18) }]),
      [0, { ...CALM, x: 0, mo: 0.35, br: 0.7, ms: 1, tg: 0, fly: -16, fry: -16, flr: 0, frr: 0 }, { ...T0, lx: 14, ly: 0, rx: 14, ry: 0, mo: 0.6 }], [0.3, { y: -82, ha: 6 }, { y: -44, ha: -6 }], [0.6, { y: -95, ha: -6 }, { y: -53, ha: 6 }], [0.9, { y: -80, ha: 6 }, { y: -43, ha: -6 }], [1.2, { y: -95, ha: -6 }, { y: -53, ha: 6 }],
      // colita y palmas
      [1.6, { y: -72, x: -10, lean: -6, ha: 8, ...both(18, 48), mo: 0.5, tg: 0 }, { y: -38, x: 5, lean: 6, ha: -8, ...both(10, 24) }], [1.8, { x: 10, lean: 6, ha: -8 }, { x: -5, lean: -6, ha: 8 }], [2, { x: -10, lean: -6, ha: 8 }, { x: 5, lean: 6, ha: -8 }], [2.2, { x: 8, lean: 4, ha: -6 }, { x: -4, lean: -4, ha: 6 }],
      [2.4, { x: 0, lean: 0, ha: 0, y: -96, ...both(18, 20, 0.6), mo: 0.8 }, { x: 0, lean: 0, ha: 0, y: -54, ...both(18, 8), mo: 0.8 }], [2.55, { ...both(-32, 32) }, { ...both(-12, 14) }], [2.7, { ...both(18, 20) }, { ...both(18, 8) }], [2.85, { ...both(-32, 32), y: -88 }, { ...both(-12, 14), y: -48 }], [3, { ...both(16, 20, 0.3), eo: 1 }, { ...both(16, 8) }]
    ]
  }),
  // ¿Dónde está Punch? ¡Aquí!
  peekaboo: pair({
    calm: true, dur: 4, still: 1.9, gaze: 0.2,
    keys: [
      [0, { ...CALM, ...R0, ...L0, bl: 0 }, T0],
      [0.35, { ...both(-4, -98, 0.55, -10), hy: 6, ty: 0.3, y: -84, eo: 0, mo: 0, ms: 1.1 }, { tx: -0.7, ex: -0.7, ha: -8, br: 0.6 }],
      [0.6, { ha: 6 }], [0.85, { ha: -6 }], [1.1, { ha: 5 }, { x: -6, lean: -6, ha: -10, ty: -0.3 }], [1.38, { ha: 0, y: -78, hy: 9, ...both(-4, -98), eo: 0, mo: 0 }, { y: -48, mo: 0 }],
      [1.55, { ...both(78, -62, 1, 0), hy: -6, ty: -0.2, y: -101, st: 1.04, eo: 1.08, mo: 1, ms: 1.1, br: 1.2, bl: 0.6 }, { x: 0, lean: 6, y: -54, mo: 0.9, ...both(40, -30), br: 1, ha: 6 }], [1.75, { ...both(88, -48), hy: 0 }], [2.1, { ...both(80, -60), y: -90, st: 1, ha: 7, mo: 0.8, eo: 1 }, { ...both(34, -44), eo: 0, y: -46, mo: 0.9 }], [2.4, { ...both(88, -48), y: -96, ha: -4 }, { ...both(40, -32), y: -54, eo: 0, lean: 0 }],
      [2.55, { eo: 0 }, { eo: 1 }], [2.75, { ...both(15, -46, 0.45, -20), ha: 6, mo: 0.5, y: -88, eo: 0 }, { ...both(10, 20), y: -50, ha: 0 }], [3.1, { ha: -4, hy: 4 }], [3.3, { eo: 1, hy: 0, mo: 0.3 }], [3.65, { ...both(26, 86, 0.35), ha: 0, mo: 0.1, br: 0.2, ty: 0 }, { ...both(12, 50), mo: 0.1, tx: -0.2, ex: -0.2, ty: 0 }]
    ]
  }),
  // Mueca: lengua afuera, ojos bizcos y manos en las orejas
  silly: pair({
    calm: true, dur: 3.4, still: 0.8, gaze: 0,
    keys: [
      [0, { ...CALM, ...R0, ...L0, tg: 0, ec: 0 }, { ...T0, tg: 0, ec: 0 }],
      [0.3, { y: -80, ...both(60, -20, 0.5) }, { y: -44, ...both(26, -8) }],
      [0.58, { y: -98, ...both(58, -98, 1, 18), tg: 1, ec: 0.9, mo: 0.25, ms: 1.1, br: 0.9, ha: 8 }, { tx: -0.5, ex: -0.6, ha: -5 }],
      [0.76, { lh: -14, rh: -14, ha: 2 }], [0.94, { lh: 18, rh: 18, ha: -7 }, { y: -50, ...both(28, -47), tx: 0, ex: 0, tg: 1, ec: 0.9, ha: 8, mo: 0.3 }], [1.12, { lh: -14, rh: -14, y: -90 }], [1.3, { lh: 18, rh: 18, ha: 8, y: -97 }, { ha: -8 }], [1.48, { lh: -14, rh: -14 }], [1.66, { lh: 18, rh: 18, ha: -6 }, { ha: 8 }], [1.84, { lh: -14, rh: -14, y: -90, tg: 1, ec: 0.9 }, { tg: 1, ec: 0.9 }], [2, { lh: 10, rh: 10, ...both(58, -98) }, { ...both(28, -47) }],
      [2.2, { tg: 0, ec: 0, eo: 0, mo: 0.85, ...both(-16, 60, 0.5), y: -80, hy: 4 }, { tg: 0, ec: 0, eo: 0, mo: 0.8, ...both(6, 28), y: -44, ha: -4 }], [2.4, { y: -92, hy: -2, ha: 6 }, { y: -52 }], [2.6, { y: -82, hy: 4, eo: 0 }, { y: -45, eo: 0 }], [2.75, { eo: 1, mo: 0.4, y: -92, hy: 0 }, { eo: 1, mo: 0.4, y: -50 }], [3.1, { ...both(20, 94, 0.35), ha: 0, mo: 0.1 }, { ...both(12, 50), mo: 0.1, ha: 0 }]
    ]
  }),
  // Presume los músculos y le da un beso al brazo
  muscles: pair({
    calm: true, dur: 4.6, still: 2.6, extra: 'sparkP',
    keys: [
      [0, { ...CALM, ...R0, ...L0 }, T0, { fx: 0 }],
      [0.35, { y: -82, ...both(44, 60, 0) }, { y: -44, ...both(20, 30) }],
      [0.65, { y: -96, rx: 56, ry: -48, ro: 0, lx: 32, ly: 66, lo: 0.3, lean: 5, ha: 8, tx: 0.5, ex: 0.6, ms: 1.1, eo: 0.8, br: 0.5 }, { y: -53, tx: -0.6, ex: -0.6 }], [0.85, { rx: 46, ry: -58 }], [1.05, { rx: 56, ry: -48 }], [1.2, { rx: 48, ry: -57 }, { rx: 28, ry: -22, lx: 16, ly: 34, tx: 0.4, ex: 0.4, ha: 6 }],
      [1.55, { lx: 56, ly: -48, lo: 0, rx: 32, ry: 66, ro: 0.3, lean: -5, ha: -8, tx: -0.5, ex: -0.6 }, { lx: 28, ly: -22, rx: 16, ry: 34, tx: -0.4, ex: -0.4, ha: -6 }], [1.75, { lx: 46, ly: -58 }], [1.95, { lx: 56, ly: -48 }],
      [2.3, { y: -78, ...both(48, 40, 0), lean: 0, ha: 0, tx: 0, ex: 0, eo: 1, br: -0.3, ba: -0.4 }, { y: -40, ...both(24, 20), tx: 0, ex: 0, ha: 0 }, { fx: 0 }], [2.55, { y: -100, st: 1.05, ...both(56, -52, 0), br: 0.9, ba: 0, mo: 0.85, ms: 1.1 }, { y: -55, ...both(28, -26), mo: 0.8 }, { fx: 1 }], [2.8, { y: -94, st: 1, ...both(48, -60) }, { ...both(23, -30) }], [3.1, { y: -98, ...both(56, -50), mo: 0.7 }, { ...both(28, -24) }, { fx: 1 }],
      // beso al músculo
      [3.4, { rx: 30, ry: -48, tx: 0.65, ha: 14, eo: 0, mw: 0.4, mo: 0.08, ms: 0.1, ty: 0.1, lx: 32, ly: 66, lo: 0.3 }, { tx: -0.6, ex: -0.6, mo: 0.2 }, { fx: 0 }], [3.62, { ha: 18, hy: 3 }], [3.8, { eo: 1, ha: 6, tx: 0, mw: 1, ms: 1.2, mo: 0.5, hy: 0 }, { mo: 0.8, eo: 0 }], [4, {}, { eo: 1 }], [4.25, { rx: 24, ry: 88, ro: 0.35, lx: 20, ly: 94, mo: 0.15, ha: 0, br: 0.1, ty: 0 }, { ...both(12, 50), mo: 0.1, tx: 0, ex: 0 }]
    ]
  }),
  // Avioncito: brazos abiertos y a planear
  glide: pair({
    dur: 3.2, still: 0.4, extra: 'wind',
    base: [{ lo: 0.3, ro: 0.3, ms: 1.1 }, { jx: 138, ms: 1 }],
    keys: [
      ...beat(0, 3, 0.2, [{ fly: -34, flr: 16, fry: -16, frr: 0 }, { fly: -22, flr: 14, fry: -11, frr: 0 }], [{ fly: -16, flr: 0, fry: -34, frr: 16 }, { fly: -11, flr: 0, fry: -22, frr: 14 }]),
      [0, { lx: 104, ly: 40, rx: 100, ry: -66, lean: -10, x: -8, ha: 7, y: -90, mo: 0.6, br: 0.8, eo: 1, tx: -0.2 }, { lx: 48, ly: 22, rx: 46, ry: -30, lean: -10, x: -4, ha: 6, y: -49, mo: 0.7, eo: 1 }],
      [0.8, { lx: 108, ly: -14, rx: 106, ry: -40, lean: 0, x: 0, ha: 0, y: -96, tx: 0 }, { lx: 50, ly: -4, rx: 50, ry: -8, lean: 0, x: 0, ha: 0, y: -53 }],
      [1.6, { lx: 104, ly: -34, rx: 96, ry: -78, lean: 9, x: 8, ha: -7, y: -90, mo: 0.9, tx: 0.2, eo: 1 }, { lx: 46, ly: -26, rx: 48, ry: 18, lean: 10, x: 4, ha: -7, y: -49, mo: 0.9, eo: 1 }], [1.72, { eo: 0 }, { eo: 0 }], [2.3, { eo: 0 }, { eo: 0 }],
      [2.4, { lx: 108, ly: -10, rx: 106, ry: -42, lean: 0, x: 0, ha: 0, y: -96, tx: 0, eo: 1 }, { lx: 50, ly: -4, rx: 50, ry: -8, lean: 0, x: 0, ha: 0, y: -53, eo: 1 }]
    ]
  }),
  // Arrulla al peluche hasta que cierra los ojos
  cradle: {
    box: P_BOX, dur: 5.6, still: 0.6, extra: 'heartsP', gaze: 0.4,
    base: [{ ...HUG_ARMS, ms: 1.05 }, { ...HUG, limp: 0.3, ea: -1, ms: 0.7, bl: 0.5 }],
    keys: [
      [0, { x: -11, lean: -6, ha: 6, y: -88, tx: -0.15, ty: 0.6, ey: 0.8, ex: -0.1, eo: 1, fry: -26, frr: 8, fly: -16, flr: 0, mo: 0.05, br: 0.4 }, { jr: -11, eo: 1, ha: 8, ty: -0.2, mo: 0 }, { fx: 0 }],
      [0.7, { x: 0, lean: 0, ha: 3, y: -95, fry: -16, frr: 0 }, { jr: -4, eo: 0.6 }], [1.4, { x: 11, lean: 6, ha: 0, y: -88, fly: -26, flr: 8, mo: 0.25 }, { jr: 3, ha: 3 }, { fx: 1 }], [2.1, { x: 0, lean: 0, ha: 3, y: -95, fly: -16, flr: 0, mo: 0.05 }, { jr: -4, eo: 0.35 }],
      [2.8, { x: -11, lean: -6, ha: 7, y: -88, fry: -26, frr: 8, mo: 0.25 }, { jr: -11, ha: 11, eo: 0 }], [3.5, { x: 0, lean: 0, ha: 3, y: -95, fry: -16, frr: 0, mo: 0.05, eo: 1 }, { jr: -4 }],
      // te mira y sonríe bajito
      [4, { ty: 0, ey: 0, ex: 0, tx: 0, ha: 8, ms: 1.2 }, { eo: 0, ha: 10 }, { fx: 1 }], [4.12, { wk: 0 }], [4.3, { wk: 1 }], [4.7, { wk: 1 }], [4.82, { wk: 0 }], [5.1, { ty: 0.5, ey: 0.6, ha: 6, ms: 1.05 }, { eo: 0 }, { fx: 0 }], [5.3, {}, { eo: 0.7 }]
    ]
  },
  // Ojitos de cachorro: «¿un ratito más?»
  beg: pair({
    dur: 4.4, still: 0.9,
    base: [{ pu: 1.16, ba: 0.9, br: 0.7 }, { pu: 1.12, ba: 0.8, br: 0.6 }],
    keys: [
      [0, { ...CALM, br: 0.7, ba: 0.9, ms: 0.1, mw: 0.6, ...both(-31, 12, 0.35, 0), ty: 0.15, ey: -0.3, hy: 4, y: -84, ha: 6 }, { ...T0, br: 0.6, ms: 0.1, mw: 0.7, ...both(-14, 5), ha: -6, ey: -0.3 }],
      [0.45, { ha: 10, hy: 0, y: -88 }, { ha: -10, y: -47 }], [0.9, { ...both(-31, 4), ha: 11, y: -90, ms: 0.3 }, { ...both(-14, 1), ha: -11, y: -50 }], [1.1, { ...both(-31, 12), y: -84 }, { ...both(-14, 5), y: -46 }], [1.3, { ...both(-31, 4), y: -90 }, { ...both(-14, 1), y: -51 }], [1.5, { ...both(-31, 12), y: -84 }, { ...both(-14, 5), y: -46 }], [1.7, { ...both(-31, 5), y: -89 }, { ...both(-14, 2), y: -50 }],
      [2.2, { ha: -9, tx: -0.1 }, { ha: 9 }], [2.7, { ha: -10, ms: 0.5, tx: 0 }, { ha: 10, mo: 0.2, ms: 0.6 }],
      // se miran, cómplices
      [3, { tx: 0.65, ex: 0.7, ha: 3, ey: 0.3, ms: 0.6 }, { ...both(-11, -7), tx: -0.65, ex: -0.7, ha: 4, ey: -0.3, mo: 0 }], [3.5, { tx: 0.6, ex: 0.7, ms: 0.6 }, { tx: -0.6, ex: -0.7 }], [3.8, { tx: 0, ex: 0, ey: -0.3, ha: 6, ms: 0.2 }, { tx: 0, ex: 0, ha: -6, ms: 0.1, ey: -0.3 }]
    ]
  }),
  // «¡Otra vez!»: respira, aprieta el puño y asiente
  again: side({
    calm: true, dur: 3.8, still: 1.5,
    keys: [
      [0, { ...CALM, ...R0 }, H0],
      [0.45, { st: 1.05, hy: -5, eo: 0, y: -97, rx: 26, ry: 70, ro: 0.3, mo: 0.1, mw: 0.6, br: 0.5 }, { tx: 0.6, ty: -0.4, ex: 0.5 }], [0.9, { st: 0.97, hy: 5, y: -88, mo: 0.2, br: 0, mw: 0.7 }],
      [1.05, { eo: 1 }], [1.3, { rx: 44, ry: -26, ro: 0, ba: -0.4, br: 0.1, ms: 0.7, mw: 0.9, mo: 0, hy: 0, st: 1, y: -92, lean: 3 }, { ha: 6 }],
      [1.5, { hy: 6, ty: 0.35, rx: 44, ry: -20 }, { hy: 4 }], [1.68, { hy: -2, ty: -0.05 }, { hy: -1 }], [1.86, { hy: 6, ty: 0.35 }, { hy: 4 }], [2.04, { hy: 0, ty: 0, y: -80, rx: 44, ry: -20, mo: 0, br: 0.1 }, { hy: 0, mo: 0 }],
      [2.3, { rx: 60, ry: -94, y: -101, st: 1.04, ba: 0, br: 1, mo: 0.9, ms: 1.05, ha: 7, lean: 5, ty: -0.2 }, { limp: 0, lx: 34, ly: -46, mo: 0.9, ha: 7, tx: 0, ty: 0, ex: 0 }], [2.55, { rx: 58, ry: -56, y: -86, st: 0.98 }, { lx: 42, ly: -28 }], [2.8, { rx: 60, ry: -90, y: -97, st: 1, mo: 0.8 }, { lx: 34, ly: -46, mo: 0.8 }], [3.3, { rx: 26, ry: 80, ro: 0.35, mo: 0.2, br: 0.2, lean: 0, ha: 2, ty: 0 }, { lx: 14, ly: 46, mo: 0.2, limp: 0.3 }]
    ]
  }),
  // Ataque de risa: sentado, pataleando
  laugh: {
    box: SITTING, dur: 3.2, still: 0.7,
    base: [{ ...SIT, zl: 2, zr: 2, ms: 1.1, lo: 0.5, ro: 0.5 }, { ...T_SIT, jx: 176, z: 2 }],
    keys: [
      ...beat(0, 1.8, 0.15, [{ hy: 5, y: -36, fly: -15, fry: -32, flr: 14, frr: 0 }, { hy: 3, y: -19, fly: -10, fry: -20 }], [{ hy: -4, y: -43, fly: -32, fry: -15, flr: 0, frr: 14 }, { hy: -2, y: -24, fly: -20, fry: -10 }]),
      [0, { lean: -7, bend: -4, ha: -9, ...both(-24, 62), eo: 0, mo: 1, br: 0.9, bl: 0.6, tx: 0, ex: 0 }, { lean: 6, ha: 9, ...both(4, 26), eo: 0, mo: 1, tx: 0, ex: 0 }], [0.6, { lean: 6, bend: 4, ha: 8, mo: 0.85 }, { lean: -6, ha: -9, mo: 0.8 }], [1.2, { lean: -5, bend: -2, ha: -6, mo: 1 }, { lean: 6, ha: 9, mo: 1 }],
      // se seca una lágrima
      [1.7, { rx: -24, ry: 62, mo: 0.85 }], [1.95, { lean: 0, bend: 0, ha: 5, hy: 0, y: -40, fly: -15, fry: -15, flr: 14, frr: 14, rx: 6, ry: -84, ro: 0.2, mo: 0.4, eo: 0, br: 0.5 }, { lean: 0, ha: 0, hy: 0, y: -22, fly: -10, fry: -10, mo: 0.4, eo: 0 }], [2.1, { eo: 1, rx: 12, ry: -80 }, { eo: 1 }],
      [2.35, { tx: 0.6, ex: 0.7, mo: 0.2, rx: 10, ry: 70 }, { tx: -0.6, ex: -0.7, mo: 0.2 }], [2.65, { mo: 0.1, ms: 0.9, tx: 0.6, ex: 0.7 }, { mo: 0.05, tx: -0.6, ex: -0.7 }], [2.8, { mo: 0.5, hy: -4, ms: 1.1 }, { mo: 0.6 }], [2.95, { eo: 0, tx: 0.2, ex: 0.2 }, { eo: 0, tx: -0.2, ex: -0.2 }], [3.05, { eo: 0, rx: -10, ry: 64 }, { eo: 0 }]
    ]
  },
  // Le tocaron la nariz: se pone bizco y arruga la trompa
  boop: side({
    dur: 2.2, loop: false, still: 0.35, gaze: 0,
    keys: [
      [0, { ...CALM, ...R0, ec: 0, bl: 0 }, H0],
      [0.1, { hy: 9, ty: -0.15, ec: 1, eo: 1.1, br: 0.9, mw: 0.45, ms: 0.2, mo: 0.12, st: 0.98 }, { tx: 0.6, ex: 0.6, ty: -0.3 }],
      [0.5, { hy: 4, ec: 1, ey: 0.3 }], [0.7, { tx: 0.16, mw: 0.6 }], [0.8, { tx: -0.16, mw: 0.42 }], [0.9, { tx: 0.16, mw: 0.6 }], [1, { tx: -0.1, mw: 0.45, ec: 1, rx: 14, ry: 104, mo: 0.12 }, { mo: 0 }],
      [1.15, { ec: 0, eo: 0, tx: 0, ey: 0, bl: 0.8, ms: 1.2, mw: 1, mo: 0.7, ha: 8, hy: -3, rx: 12, ry: -44, ro: 0.4 }, { mo: 0.7, eo: 0, ha: 8 }], [1.35, { hy: 4, ha: 4 }], [1.52, { hy: -2, ha: 9, eo: 0 }, { eo: 0 }], [1.68, { eo: 1, mo: 0.4 }, { eo: 1 }], [2.1, { ...CALM, ...R0, mo: 0.15, bl: 0.2 }, { ...H0, mo: 0.1 }]
    ]
  }),
  // Mimos en la cabeza: cierra los ojos y se deja querer
  patted: side({
    dur: 2.4, still: 0.6, extra: 'heartsP', gaze: 0,
    base: [{ ea: 1, eo: 0, bl: 0.9, ms: 1.25 }, { limp: 0.3 }],
    keys: [
      [0, { hy: 9, ha: -8, ty: 0.15, lean: -3, x: -4, y: -86, mo: 0.15, rx: 14, ry: 100, st: 0.98, br: 0.3 }, { tx: 0.5, ty: -0.5, eo: 1, ha: -5, mo: 0.3 }],
      [0.6, { hy: 4, ha: 1, lean: 0, x: 0, y: -90 }, { ha: 4 }], [1.2, { hy: 9, ha: 10, lean: 3, x: 4, y: -86, mo: 0.3 }, { ha: 8, mo: 0.5 }], [1.8, { hy: 4, ha: 1, lean: 0, x: 0, y: -90 }, { ha: 2 }]
    ]
  }),
  // Pirueta: toma impulso, da la vuelta entera en el aire y remata. El peluche lo intenta y termina mareado
  twirl: pair({
    calm: true, dur: 5.2, still: 1.45, gaze: 0.3,
    keys: [
      [0, { ...CALM, ...R0, ...L0, yw: 0, jy: 0, lz: 0, rz: 0, flx: 42, frx: 42, fly: -16, fry: -16 }, { ...T0, yw: 0, jy: 0, ed: 0 }],
      [0.4, { y: -66, st: 0.94, yw: -42, tx: 0.5, ha: -4, lean: -3, lx: 62, ly: 26, rx: 58, ry: 40, rz: 0.25, br: 0.5, ms: 1.1 }, { tx: -0.55, ex: -0.6 }],
      [0.56, { y: -63, yw: -46, tx: 0.55 }],
      [0.66, { y: -101, st: 1.06, jy: 0, lean: 0, tx: 0, ha: 0, br: 1 }, { ty: -0.3 }], [0.68, { eo: 0 }],
      [0.86, { jy: [-52, 'up'], ...both(6, 40, 0.1), fly: -30, fry: -30, flx: 30, frx: 30 }],
      [1.06, { jy: [0, 'down'], fly: -16, fry: -16, flx: 48, frx: 48, y: -92, eo: 0 }], [1.1, { yw: [368, 'io'] }],
      [1.16, { y: -62, st: 0.93, jy: 0, mo: 0.4, eo: 1, ...both(60, 40, 0.8) }, { ty: 0 }],
      [1.36, { y: -100, st: 1.04, yw: 360, mo: 0.95, ha: 7, lean: 4, ...both(86, -58, 1), lz: 0.35, rz: 0.35 }, { mo: 0.8, br: 0.8, ...both(38, -30), tx: -0.5 }],
      [1.7, { y: -94, st: 1, ha: 5, ...both(82, -50) }, { ...both(30, -42) }], [2.1, { mo: 0.7, ...both(80, -46), br: 0.8 }, { mo: 0.6, ...both(36, -30) }],
      [2.11, { yw: [0, 'hold'] }],
      // le toca al peluche
      [2.45, { ...both(16, 100, 0.4), lz: 0, rz: 0, tx: 0.7, ex: 0.7, ty: 0.25, ey: 0.4, ha: 5, lean: 2, mo: 0.2, flx: 42, frx: 42 }, { y: -34, st: 0.94, yw: -40, tx: 0.4, ex: 0, ...both(8, 34), mo: 0.1 }],
      [2.6, {}, { y: -55, st: 1.05, jy: 0, tx: 0, ed: 0, eo: 1 }], [2.8, { br: 1, hy: -4 }, { jy: [-30, 'up'], ...both(6, 20) }], [3, { mo: 0.5 }, { jy: [0, 'down'] }],
      [3.3, {}, { yw: [720, 'io'], y: -44, st: 0.96, jy: 0, ed: 1, mo: 0.3, mw: 0.7, ...both(40, -4) }], [3.31, {}, { yw: [0, 'hold'] }],
      [3.55, { mo: 0.8, ha: 8 }, { lean: 11, ha: 12, x: 5, ...both(42, -12) }], [3.85, { hy: 4 }, { lean: -11, ha: -12, x: -5, ...both(36, 10) }], [4.15, { hy: -2, mo: 0.8 }, { lean: 8, ha: 9, x: 3, ed: 1 }], [4.4, { hy: 3 }, { lean: -4, ha: -5, x: -2, ed: 1, eo: 1 }], [4.5, {}, { ed: 0, eo: 0 }], [4.62, { mo: 0.5 }, { eo: 1, lean: 0, ha: 4, mo: 0.5, mw: 1, tx: -0.5, ex: -0.5 }], [4.95, { ...CALM, mo: 0.2, tx: 0.3, ex: 0.3 }, { ...T0, mo: 0.2 }]
    ]
  }),
  // ¿Eh? Para la oreja
  listen: side({
    dur: 3, loop: false, still: 0.8, extra: 'askP',
    keys: [
      [0, { ...CALM, ...R0 }, H0, { fx: 0 }],
      [0.12, { tx: -0.5, ha: -8, hy: -4, eo: 0 }], [0.24, { tx: 0.4, ha: 6 }], [0.36, { tx: -0.2, ha: -3, eo: 1 }],
      [0.7, { rx: 66, ry: -92, ro: 0.7, rh: 26, tx: -0.45, ex: 0.7, ha: 13, lean: 8, x: 6, br: 0.9, ms: 0.4, mw: 0.6, y: -88 }, { tx: 0.6, ha: 6, br: 0.5 }, { fx: 0 }], [0.9, {}, {}, { fx: 1 }],
      [1.2, { ha: 16, lean: 10 }], [1.7, { ha: 14, rx: 66, ry: -92, ex: 0.7, tx: -0.45 }, {}, { fx: 1 }],
      [2.05, { rx: 60, ry: -74, ha: 4, tx: 0, ex: 0, lean: 2, x: 0, br: 1, ms: 1.1, mw: 1, mo: 0.6, y: -96 }, { mo: 0.5, tx: 0.2 }, { fx: 0 }], [2.45, { rx: 50, ry: 10, mo: 0.5 }], [2.9, { ...CALM, ...R0, mo: 0.15 }, H0]
    ]
  }),
  // Cosquillas en el pie: salta en una pata
  footsie: side({
    dur: 2.4, loop: false, still: 0.5,
    keys: [
      [0, { ...CALM, ...R0, jy: 0, frx: 42, fry: -16, frr: 0, fly: -16 }, H0],
      [0.14, { frx: 40, fry: -52, frr: -12, y: -98, br: 1.2, eo: 1.1, mo: 0.5, mw: 0.8, lean: -5, x: -7, rx: 74, ry: -20, ro: 1, jy: 0 }, { mo: 0.4, br: 0.6 }],
      [0.3, { eo: 0, mo: 0.9, mw: 1, y: -88, jy: 0 }, { eo: 0, mo: 0.8 }], [0.46, { jy: [-22, 'up'], fly: -20, ha: -8, frr: 14 }], [0.62, { jy: [0, 'down'], fly: -16 }], [0.7, { y: -82, jy: 0, rx: 84, ry: 4 }, { ha: 8 }], [0.86, { jy: 0, y: -94, frr: -12 }], [1.02, { jy: [-22, 'up'], fly: -20, ha: 6, frr: 14 }], [1.18, { jy: [0, 'down'], fly: -16, fry: -50, frx: 40 }], [1.28, { y: -82, jy: 0, rx: 74, ry: -20 }, { ha: -4, eo: 0 }],
      [1.5, { frx: 42, fry: -16, frr: 0, y: -88, lean: 0, x: 0, ha: 4, eo: 0, mo: 0.6 }], [1.65, { eo: 1 }, { eo: 1 }], [1.9, { mo: 0.4, ro: 0.4 }, { mo: 0.3 }], [2.3, { ...CALM, ...R0, mo: 0.15 }, H0]
    ]
  }),
  // Se despierta y se despereza
  // Abrazo para ti: abre los brazos y aprieta
  bighug: pair({
    dur: 3.2, still: 1.6, extra: 'heartsP', gaze: 0.2,
    base: [{ bl: 0.8, ms: 1.25 }, { bl: 0.6 }],
    keys: [
      [0, { y: -96, st: 1.02, ...both(94, -24, 0.9), eo: 1, mo: 0.7, br: 0.9, ha: 0, hy: 0, lean: 0, x: 0 }, { y: -54, ...both(46, -14), eo: 1, mo: 0.7, ha: 0, lean: 0 }], [0.3, { ...both(98, -10) }, { ...both(48, -6) }],
      [0.6, { y: -84, st: 0.96, ...WRAP, hy: 6, mo: 0.2, ha: 5 }, { y: -46, ...T_WRAP, mo: 0.2, ha: -5 }], [0.72, { eo: 0 }, { eo: 0 }],
      [1.1, { x: -7, lean: -5, ha: 8, y: -90, st: 0.99 }, { lean: 5, ha: -9 }], [1.7, { x: 7, lean: 5, ha: -6 }, { lean: -5, ha: 8 }], [2.3, { x: -5, lean: -4, ha: 7, ...WRAP, eo: 0, mo: 0.2 }, { lean: 4, ha: -8, ...T_WRAP, eo: 0 }], [2.5, { eo: 1 }, { eo: 1 }], [2.75, { ...both(40, 20, 0.6, 10), x: 0, lean: 0, ha: 0, y: -88, hy: 0 }, { ...both(18, 10), lean: 0, ha: 0 }]
    ]
  })
};

for (const [name, clip] of Object.entries(PUNCH)) PUNCH[name] = deepen(name, clip);

// ---------- El peluche, por su cuenta ----------
// Tiene las mismas proporciones que Punch a la mitad de tamaño: hace lo mismo, a su escala.
const HALF = { x: 0.48, hy: 0.5, jy: 0.62, lx: 0.48, ly: 0.48, rx: 0.48, ry: 0.48 };
const SHIFT = { y: (v) => -50 + (v + 92) * 0.54, flx: (v) => 17 + (v - 42) * 0.46, frx: (v) => 17 + (v - 42) * 0.46, fly: (v) => -11 + (v + 16) * 0.55, fry: (v) => -11 + (v + 16) * 0.55 };
const SEAT = { y: (v) => -22 + (v + 40) * 0.5, flx: (v) => 36 + (v - 84) * 0.45, frx: (v) => 36 + (v - 84) * 0.45, fly: (v) => -10 + (v + 15) * 0.55, fry: (v) => -10 + (v + 15) * 0.55, flr: (v) => v - 2, frr: (v) => v - 2 };
const SKIP = new Set(['jx', 'gl', 'gr', 'glx', 'gly', 'grx', 'gry', 'lo', 'ro', 'zl', 'zr', 'zleg']);
const shrink = (pose, sit) => {
  const o = {};
  for (const [k, raw] of Object.entries(pose || {})) {
    if (SKIP.has(k)) continue;
    const f = (sit ? SEAT[k] : undefined) || SHIFT[k] || ((v) => v * (HALF[k] ?? 1));
    o[k] = Array.isArray(raw) ? [f(raw[0]), raw[1]] : f(raw);
  }
  if (pose?.lx === WRAP.lx) Object.assign(o, T_WRAP); // su mentón queda más abajo: el abrazo va debajo, sin taparlo
  return o;
};
// `held`: Punch la hace con una mano; el otro brazo del peluche copia a la mano libre o queda suelto
function plush(clip, more = {}, fix = (t) => t) {
  const sit = clip.base[0].zleg === 1;
  const base = { ...(sit ? T_SIT : {}), zl: 2, zr: 2 };
  for (const k of ['eh', 'bl', 'ms', 'mw', 'ea', 'pu', 'ba', 'br', 'eo']) if (clip.base[0][k] !== undefined) base[k] = clip.base[0][k];
  const keys = clip.keys.map(([t, p, , s]) => [t, null, fix(shrink(p, sit)), s || null]);
  return { cast: 'toy', box: T_BOX, dur: clip.dur, still: clip.still, loop: clip.loop, gaze: clip.gaze, life: clip.life, calm: clip.calm, extra: clip.extra === 'wind' ? 'wind' : clip.extra?.replace(/[PT]$/, 'T'), base: [null, base], keys, ...more };
}
const TWIN = { toyYawn: 'yawn', toyStretch: 'stretch', toySneeze: 'sneeze', toyDizzy: 'dizzy', toyLove: 'love', toyKiss: 'kiss', toyFive: 'highfive', toySalute: 'salute', toyShy: 'shy', toySurprise: 'surprise', toyIdea: 'idea', toyBow: 'bow', toyRobot: 'robot', toyDisco: 'disco', toyChicken: 'chicken', toyBoo: 'peekaboo', toySilly: 'silly', toyMuscles: 'muscles', toyGlide: 'glide', toyBeg: 'beg', toyAgain: 'again', toyLaugh: 'laugh', toyBoop: 'boop', toyPatted: 'patted', toyListen: 'listen', toyFootsie: 'footsie', toyBighug: 'bighug' };
// Su cara es más ancha: en las mejillas, las manos van más afuera para no tapar la boca
const CHEEKS = { toyLove: (t) => (t.ly < -20 ? { ...t, lx: 14, ly: -26, rx: 14, ry: -26 } : t) };
export const MORE_CLIPS = { ...PUNCH, ...Object.fromEntries(Object.entries(TWIN).map(([name, from]) => [name, plush(PUNCH[from], {}, CHEEKS[name])])) };
