// Colores y trazos básicos con los que se dibujan los personajes, su ropa y sus objetos.
export const C = {
  fur: '#8A543D', furDark: '#69402E', furLight: '#FCD9C0',
  skin: '#FFC4AC', skinDark: '#EBA48A', muzzle: '#FFDFCE', ink: '#3C3C3C', lip: '#8C2323', tongue: '#FF5A5A',
  plush: '#FF9600', plushDark: '#E07A00', cream: '#FFDDB8', creamLight: '#FFEBD6', creamDark: '#F2B87E',
  green: '#58CC02', greenDark: '#46A302', blue: '#1CB0F6', blueDark: '#1899D6', sky: '#BFE9FF', gold: '#FFC800', goldDark: '#E5A400',
  pink: '#FF8F86', red: '#FF4B4B', redDark: '#D93636', white: '#FFFFFF', line: '#D7DEE5', tear: '#7FD4FF', wood: '#FFE3B8'
};

const turn = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
export const n1 = (v) => Math.round(v * 10) / 10;
export const pt = (p) => `${n1(p[0])} ${n1(p[1])}`;
const starPath = (cx, cy, r) => {
  let d = '';
  for (let i = 0; i < 10; i += 1) { const [x, y] = turn(0, -(i % 2 ? r * 0.5 : r), (i * Math.PI) / 5); d += `${i ? 'L' : 'M'}${pt([cx + x, cy + y])}`; }
  return `${d}Z`;
};

export const el = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
export const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const pen = (c, w) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
export const line = (d, c, w, extra = '') => `<path d="${d}" ${pen(c, w)} ${extra}/>`;
export const star = (x, y, r, fill) => path(starPath(x, y, r), fill, `stroke="${fill}" stroke-width="${n1(r * 0.26)}" stroke-linejoin="round"`);

