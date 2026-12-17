// Actuaciones del Barón Eclipse (Punch) y Luna (peluche). Solo se ven con ese aspecto puesto.
// mag: magia de Punch (0 a 1) · my: cuánto sube el eclipse sobre su mano · boom: onda expansiva · tmag: magia de Luna
import { PROP } from './rig.js';
import { SIT, solo } from './stances.js';

const BOX = [-236, -506, 472, 526];
const FLOAT = { c: 0, limp: 0, z: 2, zl: 2, zr: 2, flx: 13, frx: 17, fly: -14, fry: -5, flr: 34, frr: 40 };
const STAND = { zl: 1, zr: 1, ba: -0.55, br: -0.25, flx: 48, frx: 48 };
const luna = (clip) => ({ cast: 'toy', box: [-112, -246, 224, 262], ...clip, keys: solo(clip.keys) });

export const ECLIPSE_CLIPS = {
  // Firma: conjura un eclipse en la palma, Luna lo rodea con su magia y él lo estalla cerrando el puño
  eclipse: {
    box: BOX, dur: 7.2, still: 2.9, cape: 1,
    base: [STAND, { ...FLOAT, jx: -158 }, { prop: 0 }],
    keys: [
      [0, { y: -92, lean: 0, ha: 0, tx: 0, ty: 0.1, hy: 0, lx: 40, ly: 78, lo: 0.1, lh: 0, rx: 34, ry: 86, ro: 0.2, rh: 0, mo: 0, ex: 0, ey: 0, st: 1 }, { jy: -40, jr: -4, ha: 4, tx: 0.4, ty: 0, lx: 22, ly: 34, rx: 22, ry: 34, mo: 0, eo: 1 }, { mag: 0, tmag: 0, my: 0, boom: 0 }],
      [0.55, { y: -82, rx: 30, ry: 74, ha: -4, ty: 0.35, ey: 0.4, ex: 0.4 }, { jy: -52 }, { mag: 0 }],
      // alza la mano: nace el eclipse
      [0.95, { zr: 2 }],
      [1.15, { y: -96, rx: 82, ry: -2, rh: -118, ro: 0.8, lean: 3, ha: 5, tx: 0.6, ty: -0.1, ex: 0.7, ey: -0.1, st: 1.02 }, { jy: -66, tx: 0.7 }, { mag: 0.35, my: 0 }],
      [1.6, { rx: 88, ry: -14, ha: 8, mo: 0.2 }, { jy: -74, ha: 10, lx: 34, ly: -18, rx: 38, ry: -20, mo: 0.4 }, { mag: 1, tmag: 0.5, my: 6 }],
      [2.2, { y: -90, rx: 84, ry: -8, ha: 5, lean: 2 }, { jy: -62, lx: 42, ly: -34, rx: 44, ry: -36, mo: 0.5 }, { mag: 0.9, tmag: 1, my: 14 }],
      [2.9, { y: -96, rx: 88, ry: -16, ha: 9, tx: 0.5, lean: 4, mo: 0.45 }, { jy: -82, ha: -4, lx: 36, ly: -42, rx: 38, ry: -44, jr: 4 }, { mag: 1, tmag: 1, my: 8 }],
      [3.5, { y: -91, rx: 84, ry: -8, ha: 4, tx: 0.1, ex: 0, ey: 0, lean: 1, mo: 0.2 }, { jy: -66, ha: 4, tx: 0.5, lx: 42, ly: -30, rx: 44, ry: -32, jr: -4 }, { mag: 0.95, my: 14 }],
      // lo lanza hacia arriba y cierra el puño
      [3.95, { y: -74, rx: 74, ry: 22, ha: -5, ty: 0.2, lean: -3, mo: 0 }, { jy: -60 }, { mag: 1, my: 0 }],
      [4.25, { y: -102, rx: 78, ry: -86, rh: -20, ro: 0.9, ha: 6, ty: -0.5, ey: -0.8, ex: 0.4, lean: 4, st: 1.05, mo: 0.7 }, { jy: -84, ty: -0.5, mo: 0.8 }, { mag: 1, my: [74, 'up'], tmag: 1 }],
      [4.5, { rx: 80, ry: -88, ro: 0 }, {}, { mag: 1, my: 70, boom: 0 }],
      [4.56, { ro: 0, y: -98 }, { eo: 0 }, { mag: 0, boom: 0.02 }],
      [4.85, { y: -88, rx: 70, ry: -62, ha: 2, lean: -2 }, { eo: 0, jy: -54, lx: 48, ly: -16, rx: 48, ry: -16 }, { boom: [0.75, 'out'] }],
      [5.2, { mo: 0.85, ba: -0.4, ha: 9, ty: -0.3, ey: 0, ex: 0 }, { eo: 1, mo: 0.9, jy: -70, ha: 8 }, { boom: 1, tmag: 0.5 }],
      [5.21, {}, {}, { boom: 0 }],
      // ríe con las manos en la cintura
      [5.4, { zr: 1 }],
      [5.45, { rx: 44, ry: 66, rh: 40, lx: 46, ly: 66, lh: 40, hy: -5, ha: 5 }, { jy: -58, ha: -4 }], [5.65, { hy: 3, ha: 9 }], [5.85, { hy: -5, ha: 5 }], [6.05, { hy: 3, ha: 9, mo: 0.8 }, { jy: -50, mo: 0.6 }, { tmag: 0 }],
      [6.5, { hy: 0, ha: 1, mo: 0.1, ty: 0, y: -90 }, { mo: 0, ha: 2 }]
    ]
  },

  // Descanso: firme, con la capa meciéndose y Luna flotando a su lado
  eclipseRest: {
    box: BOX, dur: 6, still: 0.2, cape: 0.35,
    base: [{ ...STAND, lx: 42, ly: 80, rx: 42, ry: 80, lo: 0.05, ro: 0.05 }, { ...FLOAT, jx: -158, lx: 18, ly: 42, rx: 18, ry: 42 }],
    keys: [[0, { ha: 0 }, { jy: -34 }], [1.5, {}, { jy: -44, ha: 2 }], [3, { ha: 1 }, { jy: -34 }], [4.5, {}, { jy: -44, ha: -2 }]]
  },

  // Acierto: se eleva con los brazos abiertos y una corona de luz; Luna gira sobre sí misma
  eclipseWin: {
    box: BOX, dur: 3.4, still: 1.3, cape: 1.7,
    base: [{ ...STAND, zl: 2, zr: 2, ba: -0.3, flr: 24, frr: 24 }, { ...FLOAT, jx: -150 }],
    keys: [
      [0, { y: -64, jy: 0, lx: 34, ly: 70, rx: 34, ry: 70, lh: 0, rh: 0, lo: 0.1, ro: 0.1, ha: 0, ty: 0.5, mo: 0, flx: 48, frx: 48, fly: -16, fry: -16 }, { jy: -30, jr: 0, lx: 18, ly: 44, rx: 18, ry: 44, mo: 0.2, eo: 1 }, { mag: 0.2, tmag: 0.2, my: 20, boom: 0 }],
      [0.42, { y: -100, jy: [-24, 'up'], lx: 84, ly: -50, rx: 84, ry: -50, lh: 60, rh: -60, lo: 1, ro: 1, ty: -0.5, ey: -0.5, mo: 0.9, br: 0.5, fly: -8, fry: -8, flx: 34, frx: 34, st: 1.05 }, { jy: -90, jr: 0, lx: 46, ly: -36, rx: 46, ry: -36, mo: 0.9 }, { mag: 1, tmag: 1, boom: 0.02 }],
      [0.85, { jy: -50, lx: 92, ly: -32, rx: 92, ry: -32, ha: 4 }, { jy: -110 }, { boom: [1, 'out'] }],
      [0.86, {}, {}, { boom: 0 }],
      [1.28, {}, { jr: 360 }],
      [1.29, {}, { jr: [0, 'hold'] }],
      [1.3, { jy: -40, lx: 86, ly: -50, rx: 86, ry: -50, ha: -4, mo: 0.8 }, { jy: -90, eo: 0, ha: 8 }, { my: 28 }],
      [1.9, { jy: -52, lx: 92, ly: -34, rx: 92, ry: -34, ha: 5 }, { jy: -106, eo: 0, ha: -8, lx: 42, ly: -44, rx: 42, ry: -44 }, { my: 18 }],
      [2.4, { jy: -38, lx: 84, ly: -46, rx: 84, ry: -46, ha: 0, mo: 0.6, ty: -0.3 }, { jy: -84, eo: 1, ha: 4 }, { mag: 1, tmag: 1 }],
      [2.85, { jy: [0, 'down'], y: -78, fly: -16, fry: -16, flx: 48, frx: 48, ty: 0.2, ey: 0 }, { jy: -50, mo: 0.4 }, { mag: 0.5, tmag: 0.5 }],
      [3.1, { y: -70, jy: 0, mo: 0.2 }, {}, { mag: 0.2 }]
    ]
  },

  // Error: el hechizo se le apaga en la mano; mira la palma, resopla, y Luna se lo reanima
  eclipseFail: {
    box: BOX, dur: 5, still: 2.1, cape: 0.5,
    base: [{ ...STAND, br: 0, ba: 0.2, ms: -0.4 }, { ...FLOAT, jx: -152 }],
    keys: [
      [0, { zr: 2, y: -92, rx: 72, ry: 6, rh: -112, ro: 0.7, lx: 38, ly: 82, tx: 0.5, ty: 0.2, ex: 0.7, ey: 0.4, ha: 5, hy: 0, lean: 2, eo: 1 }, { jy: -48, tx: 0.6, ty: 0, ha: 0, lx: 20, ly: 38, rx: 20, ry: 38, mo: 0 }, { mag: 0.8, tmag: 0, my: 4 }],
      [0.5, { rx: 74, ry: 2 }, {}, { mag: 0.35 }], [0.7, { hy: -5 }, {}, { mag: 0.75, my: 10 }], [0.9, {}, {}, { mag: 0.15 }], [1.05, { br: 0.8, eo: 1.08, hy: -7 }, {}, { mag: 0.45 }], [1.2, {}, { mo: 0.3, ha: -8 }, { mag: 0 }],
      [1.5, { hy: 0, ha: 0, br: 0.3, rh: -90 }], [1.75, { rh: -130, rx: 70, ry: 6 }], [1.95, { rh: -95 }],
      [2.2, { zr: 1 }],
      // baja los hombros
      [2.4, { y: -84, rx: 34, ry: 88, rh: 0, ro: 0.3, ha: 10, hy: 8, ty: 0.7, ey: 0.6, ex: -0.2, tx: -0.1, eo: 0.62, bend: 4, br: 0 }, { jy: -58, tx: 0.8, ty: -0.3 }, { mag: 0 }],
      [2.9, { hy: 10 }, { jx: -128, jy: -74, rx: 40, ry: -30, ha: 8 }, { tmag: 0.8 }],
      // Luna le devuelve la chispa
      [3.3, { tx: -0.6, ex: -0.7, ey: 0.1, ha: -2, hy: 2, eo: 0.95 }, { rx: 46, ry: -22, mo: 0.6 }, { tmag: 1 }],
      [3.6, { zr: 2 }],
      [3.8, { rx: 62, ry: 20, rh: -100, ro: 0.6, tx: 0.2, ex: 0.4, ms: 0.6, bend: 0, y: -92, hy: -4 }, { jx: -140, jy: -64, mo: 0.8 }, { mag: 0.3 }],
      [4.3, { rx: 72, ry: 4, rh: -112, mo: 0.2, br: 0.3, hy: 0 }, { jx: -152, jy: -50, rx: 24, ry: 30, mo: 0.4 }, { mag: 0.8, tmag: 0.3 }]
    ]
  },

  // Piensa en su trono, con el mentón en el puño, mientras Luna lee flotando
  eclipseThrone: {
    box: [-256, -548, 552, 568], dur: 6.6, still: 1.2, cape: 0.25,
    base: [{ ...SIT, zl: 1, zr: 5, ba: -0.5, br: -0.2, y: -62, flx: 62, frx: 62, fly: -16, fry: -16 }, { ...FLOAT, jx: 218, jr: -4 }, { prop: PROP.throne, tmag: 0.35 }],
    keys: [
      [0, { rx: 12, ry: 26, rh: 150, ro: 0, lx: 70, ly: 34, lh: 30, lo: 0.4, ha: 12, lean: 4, tx: 0.1, ty: 0.25, ex: -0.3, ey: 0.3, mo: 0, eo: 0.85 }, { jy: -70, ha: 4, tx: -0.4, ty: 0.3, lx: 26, ly: 10, rx: 26, ry: 10, mo: 0 }, { mag: 0 }],
      // tamborilea los dedos
      [0.8, { lo: 0.4 }], [0.92, { lo: 0.05 }], [1.04, { lo: 0.4 }], [1.16, { lo: 0.05 }], [1.28, { lo: 0.4, ex: 0.4 }, { jy: -84, ha: -4 }],
      [2.2, { ha: 9, ex: 0.4, ey: 0 }, { jy: -72 }], [2.8, { ha: 12, ex: -0.3 }, { jy: -86, ha: 6 }],
      // idea: levanta el dedo y aparece una chispa
      [3.4, { eo: 0.6, ey: 0.4 }], [3.7, { eo: 1.08, ha: -3, hy: -6, lean: 0, rx: 64, ry: -30, rh: -20, ro: 0.1, br: 0.6, ty: -0.2, ex: 0.3, ey: -0.4, mo: 0.5 }, { jy: -92, tx: -0.7, lx: 40, ly: -34, rx: 40, ry: -34, mo: 0.8 }, { mag: 0.8, tmag: 1, my: 4 }],
      [4.6, { rx: 68, ry: -36, ha: 2, hy: 0, mo: 0.35, eo: 1 }, { jy: -80, ha: 8 }, { mag: 0.7 }],
      [5.3, { rx: 60, ry: -24, mo: 0.1, br: 0 }, { jy: -88, ha: -2, mo: 0.3 }, { mag: 0.5, tmag: 0.5 }],
      [5.9, { rx: 16, ry: 24, rh: 140, ro: 0, ha: 10, lean: 4, ty: 0.2, ex: 0, ey: 0.2, eo: 0.9 }, { jy: -72, lx: 26, ly: 10, rx: 26, ry: 10 }, { mag: 0 }]
    ]
  },

  // Luna sola: flota y traza su círculo
  luna: luna({
    dur: 5, still: 1.5, base: [null, { ...FLOAT, jx: 0 }],
    keys: [
      [0, { jy: -14, jr: -3, ha: 4, tx: 0, ty: 0, lx: 20, ly: 38, rx: 20, ry: 38, mo: 0, eo: 1 }, { tmag: 0.25 }],
      [0.9, { jy: -26, ha: -4 }], [1.5, { jy: -20, rx: 44, ry: -30, lx: 26, ly: 20, tx: 0.4, ha: 8, mo: 0.5 }, { tmag: 1 }],
      [2.1, { jy: -30, rx: 36, ry: -44, ha: 4 }], [2.7, { jy: -20, rx: 48, ry: -26, ha: 9, mo: 0.4 }], [3.3, { jy: -28, lx: 42, ly: -34, rx: 42, ry: -34, tx: 0, ha: 0, mo: 0.7, jr: 3 }, { tmag: 1 }],
      [3.8, { eo: 1 }], [3.95, { eo: 0 }], [4.3, { eo: 0, jy: -18, lx: 34, ly: -10, rx: 34, ry: -10 }], [4.5, { eo: 1, mo: 0.1 }, { tmag: 0.4 }]
    ]
  }),
  lunaWin: luna({
    dur: 2.6, still: 0.5, base: [null, { ...FLOAT, jx: 0 }, { tmag: 1 }],
    keys: [
      [0, { jy: -8, jr: 0, lx: 18, ly: 44, rx: 18, ry: 44, mo: 0.3, eo: 1 }, { tmag: 0.4 }],
      [0.35, { jy: [-46, 'up'], lx: 46, ly: -38, rx: 46, ry: -38, mo: 0.9 }, { tmag: 1 }],
      [1.1, { jr: 360, jy: -40 }], [1.11, { jr: [0, 'hold'], eo: 1 }], [1.25, { eo: 0, ha: 8 }], [1.6, { ha: -8, jy: -30, lx: 40, ly: -46, rx: 40, ry: -46 }], [1.95, { ha: 8, eo: 0, jy: -36 }], [2.2, { eo: 1, ha: 0, jy: -16, mo: 0.5 }]
    ]
  }),
  lunaFail: luna({
    dur: 4.4, still: 0.9, base: [null, { ...FLOAT, jx: 0, ms: 0.1 }],
    keys: [
      [0, { jy: -12, rx: 8, ry: 2, lx: 16, ly: 40, ha: 8, tx: 0.2, ty: -0.2, ex: 0.4, ey: -0.6, ba: 0.4, mo: 0, eo: 1 }, { tmag: 0.2 }],
      [1.2, { jy: -20, ha: 11, ex: -0.4 }], [2, { ha: 6, ex: 0.4 }], [2.5, { rx: 40, ry: -32, ha: -3, ms: 1, mo: 0.6, ba: 0, ey: 0, ex: 0, jy: -26 }, { tmag: 1 }], [3.3, { rx: 34, ry: -42, ha: 4, jy: -16 }, { tmag: 0.9 }], [3.9, { mo: 0.1 }, { tmag: 0.4 }]
    ]
  })
};

// Qué hace cada aspecto legendario en lugar de las actuaciones normales.
const map = (to, names) => Object.fromEntries(names.map((n) => [n, to]));
export const SKIN_ACTS = {
  eclipse: {
    rest: 'eclipseRest',
    ...map('eclipse', ['wave', 'search', 'lift', 'juggle', 'guitar', 'hop']),
    ...map('eclipseThrone', ['study', 'laptop', 'exam', 'cocoa']),
    ...map('eclipseWin', ['celebrate', 'fist', 'clap', 'groove', 'cool']),
    ...map('eclipseFail', ['sad', 'oops', 'shrug', 'hug']),
    ...map('luna', ['toyWave', 'toyRead', 'toyPlant', 'toyBanana', 'toySkate', 'toyFly', 'toyBalloon']),
    ...map('lunaWin', ['toyDance', 'toyClap', 'toySpin', 'toyHeart']),
    ...map('lunaFail', ['toyThink', 'toyPeek'])
  }
};
