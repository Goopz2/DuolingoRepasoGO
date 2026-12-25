// Vestuario de Punch y su peluche. Cada conjunto viste a los dos a juego.
// Los gorros (hat) están en hats.js; face y neck son dibujos pegados a la cara o al cuello; shirt y cape siguen la curva del cuerpo.
import { C, el, path, line, star } from './svg.js';

export const OUTFITS = {
  scholar: { p: { face: 'round', shirt: ['tee', '#1CB0F6', '#1899D6'] }, t: { neck: ['bow', '#1CB0F6', '#1577AA'] } },
  winter: { p: { hat: ['beanie', '#CE82FF', '#A560E8'], neck: ['scarf', '#CE82FF', '#A560E8'] }, t: { hat: ['beanie', '#1CB0F6', '#1899D6'], neck: ['scarf', '#1CB0F6', '#1899D6'] } },
  santa: { p: { hat: ['santa', '#FF4B4B', '#D93636'], neck: ['scarf', '#58CC02', '#46A302'] }, t: { hat: ['santa', '#FF4B4B', '#D93636'], neck: ['bow', '#58CC02', '#46A302'] } },
  sport: { p: { hat: ['band', '#FF4B4B', '#D93636'], shirt: ['number', '#FF9600', '#E08200'] }, t: { hat: ['band', '#1CB0F6', '#1899D6'] } },
  hero: { p: { cape: ['#FF4B4B', '#D93636'], shirt: ['star', '#1CB0F6', '#1899D6'] }, t: { hat: ['mask', '#1CB0F6', '#1899D6'] } },
  party: { p: { hat: ['party', '#FF86D0', '#FFC800'], neck: ['bow', '#CE82FF', '#8E4FC4'] }, t: { hat: ['party', '#1CB0F6', '#FFC800'] } },
  explorer: { p: { hat: ['safari', '#E5C58F', '#C49A5A'] }, t: { hat: ['safari', '#E5C58F', '#C49A5A'] } },
  artist: { p: { hat: ['beret', '#FF4B4B', '#D93636'], shirt: ['tee', '#2B70C9', '#1F56A0'] }, t: { hat: ['beret', '#2B70C9', '#1F56A0'] } },
  grad: { p: { hat: ['grad', '#2B3A67', '#FFC800'], shirt: ['gown', '#2B3A67', '#FFC800'] }, t: { hat: ['grad', '#2B3A67', '#FFC800'] } },
  // Exclusivos de la tienda
  king: { p: { hat: ['crown', '#FFC800', '#E5A400'], cape: ['#CE2B37', '#A01F2A'] }, t: { hat: ['crown', '#FFC800', '#E5A400'], neck: ['bow', '#CE2B37', '#A01F2A'] } },
  wizard: { p: { hat: ['wizard', '#5B3FD6', '#FFC800'], cape: ['#5B3FD6', '#3F2AA3'] }, t: { hat: ['wizard', '#1CB0F6', '#FFC800'] } },
  pirate: { p: { hat: ['pirate', '#2E3440', '#FFC800'], shirt: ['tee', '#E0353F', '#B4232C'] }, t: { hat: ['pirate', '#A01F2A', '#FFC800'] } },
  viking: { p: { hat: ['viking', '#B8C0CC', '#8A5A34'], neck: ['scarf', '#D9A05B', '#B37A38'] }, t: { hat: ['viking', '#B8C0CC', '#8A5A34'] } }
};

// Une el conjunto con lo que exige la actuación (p. ej. audífonos para bailar).
export function dress(outfit, needs) {
  const base = OUTFITS[outfit] || {};
  if (!needs) return base;
  return { p: { ...base.p, ...needs.p }, t: { ...base.t, ...needs.t } };
}

// Con estos puestos el mechón queda escondido.
export const coversTuft = (hat) => !!hat && !['band', 'mask', 'phones'].includes(hat[0]);

export const faceArt = {
  round: `${[166, 234].map((x) => `<ellipse cx="${x}" cy="138" rx="35" ry="41" fill="none" stroke="#2F2F2F" stroke-width="7"/>`).join('')}${line('M131 134L106 128M269 134L294 128', '#2F2F2F', 7)}`
};

// Cuello: origen en la base del cuello, a tamaño de Punch. `tail` cuelga y se balancea.
export const neckArt = {
  scarf: (a, b, id) => (id === 't' ? {
    body: line('M-66 8Q0 58 66 8', a, 34) + line('M-64 19Q0 68 64 19', b, 6, 'opacity=".55"'), tail: `${path('M14 40L50 34L58 92L26 96Z', a)}${line('M27 96L28 107M38 95L39 106M49 93L50 104', b, 6)}${line('M23 78L56 73', C.white, 8, 'opacity=".75"')}`, knot: el(31, 40, 19, 17, b)
  } : { body: line('M-84 -11Q0 26 84 -11', a, 32) + line('M-84 0Q0 37 84 0', b, 5, 'opacity=".55"'), tail: `${path('M14 8L48 2L56 74L24 78Z', a)}${line('M24 78L25 88M35 77L36 87M46 75L47 85', b, 5)}${line('M22 56L53 51', C.white, 7, 'opacity=".75"')}`, knot: el(30, 8, 18, 16, b) }),
  bow: (a, b) => ({ body: path('M0 14L-36 -8Q-42 14 -36 36ZM0 14L36 -8Q42 14 36 36Z', a) + line('M-26 6L-12 12M26 6L12 12M-26 22L-12 16M26 22L12 16', b, 4), tail: '', knot: el(0, 14, 11, 11, b) })
};

// Adorno del pecho, centrado en la barriga
export const chestArt = {
  tee: () => '',
  number: (a, b) => `<text x="0" y="24" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="62" fill="#fff" stroke="${b}" stroke-width="3">1</text>`,
  star: () => star(0, 2, 30, C.gold),
  gown: (a, b) => line('M-12 -58L0 -22V58M12 -58L0 -22', b, 7)
};
