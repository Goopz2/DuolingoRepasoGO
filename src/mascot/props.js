// Objetos que usan Punch y su peluche. Arte fijo; draw.js los ubica y los mueve cuadro a cuadro.
import { C, el, path, line, star } from './svg.js';

// Mano cerrada sobre el borde de un objeto: palma por fuera y dedos por delante, en una sola pieza.
// Mientras sujeta, la mano suelta del brazo no se dibuja (draw.js) y el brazo llega justo aquí (rig.js).
const grip = (x, dir, ys, w, reach, dark, light) => {
  const top = ys[0] - w * 0.35;
  const low = ys.at(-1) + w * 0.35;
  const palm = `M${x - dir * w * 0.5} ${top}V${low}`;
  const finger = (y) => `M${x} ${y}h${dir * reach}`;
  const edge = w * 0.36;
  return line(palm, dark, w * 1.9 + edge) + ys.map((y) => line(finger(y), dark, w + edge)).join('') + line(palm, light, w * 1.9) + ys.map((y) => line(finger(y), light, w)).join('')
    + ys.slice(1).map((y, i) => line(`M${x + dir * w * 0.2} ${(y + ys[i]) / 2}h${dir * reach * 0.9}`, dark, edge * 0.8)).join('');
};
export const gripHand = (x, dir, ys) => grip(x, dir, ys, 12, 20, C.skinDark, C.skin);
export const toyGrip = (x, dir, ys) => grip(x, dir, ys, 7.5, 9, '#EBCB9F', C.cream);

const banana = `${path('M-34 -8C-30 16 -8 30 18 24C30 21 38 12 38 4C24 12 -4 8 -20 -16C-26 -22 -36 -18 -34 -8Z', C.gold)}${path('M-34 -8C-36 -18 -26 -22 -20 -16L-24 -4ZM30 15L38 4L42 7L35 18Z', C.ink)}${line('M-20 4Q-4 18 18 16', C.goldDark, 4, 'opacity=".7"')}`;

export const ART = {
  laptop: `<rect x="-94" y="-66" width="188" height="122" rx="14" fill="#AEBBC8"/><rect x="-94" y="-66" width="188" height="114" rx="14" fill="#DDE5EC"/>${path('M-80 -66H-20L-70 48H-94V-52Q-94 -66 -80 -66Z', C.white, 'opacity=".45"')}<g transform="translate(0 -8) scale(.82)">${banana}</g>${path('M-112 52H112L104 66Q102 70 96 70H-96Q-102 70 -104 66Z', '#8F9DAB')}`,
  guitar: `<g><rect x="-196" y="-11" width="180" height="22" rx="6" fill="#8A5A34"/>${[0, 1, 2, 3, 4].map((i) => line(`M${-170 + i * 28} -10V10`, '#F3DDBB', 3)).join('')}<rect x="-236" y="-17" width="48" height="34" rx="10" fill="#6B4226"/>${[-226, -206].map((x) => el(x, -21, 5, 5, C.gold) + el(x, 21, 5, 5, C.gold)).join('')}
    ${path('M-24 0C-24 -40 4 -50 24 -44C44 -38 48 -58 78 -58C112 -58 128 -30 128 0C128 30 112 58 78 58C48 58 44 38 24 44C4 50 -24 40 -24 0Z', '#C9702B')}${path('M-14 0C-14 -32 8 -40 26 -34C46 -28 52 -48 78 -48C106 -48 118 -26 118 0C118 26 106 48 78 48C52 48 46 28 26 34C8 40 -14 32 -14 0Z', '#F2A24B')}
    ${el(36, 0, 20, 20, '#8A4A1C')}${el(36, 0, 14, 14, '#4A2A14')}<rect x="84" y="-20" width="12" height="40" rx="5" fill="#6B4226"/>${[-6, -2, 2, 6].map((y) => line(`M-200 ${y}H90`, '#FFF6E5', 1.8)).join('')}</g>`,
  dumbbell: `<rect x="-40" y="-7" width="80" height="14" rx="7" fill="#8F9DAB"/>${[-1, 1].map((d) => `<rect x="${d * 40 - 10}" y="-30" width="20" height="60" rx="8" fill="${C.ink}"/><rect x="${d * 58 - 7}" y="-20" width="14" height="40" rx="6" fill="#5B463B"/>${line(`M${d * 40 - 4} -20V0`, C.white, 4, 'opacity=".35"')}`).join('')}`,
  mug: `<g transform="translate(-40 -10)">${line('M28 -8C50 -10 50 24 28 20', C.blueDark, 10)}${path('M-32 -26H30V16Q30 36 10 36H-12Q-32 36 -32 16Z', C.blue)}${el(-1, -26, 31, 8, C.blueDark)}${el(-1, -25, 26, 5.5, '#7A4A2A')}${path('M0 18L-12 6A7 7 0 0 1 0 -2A7 7 0 0 1 12 6Z', C.white, 'opacity=".9"')}</g>`,
  can: `<g transform="translate(-14 2)">${line('M-16 6L-44 -16', C.blueDark, 9)}${path('M-52 -26L-34 -22L-48 -6Z', C.blue)}${path('M-20 -16H18V16Q18 24 10 24H-12Q-20 24 -20 16Z', C.blue)}${line('M-14 -16C-12 -36 18 -34 22 -6', C.blueDark, 6)}${line('M-11 -6V12', C.white, 5, 'opacity=".5"')}</g>`,
  lens: `${line('M0 8V-34', '#8A5A34', 17)}${line('M-3 2V-30', '#B98252', 4)}`,
  balloon: `${path('M0 -70C36 -70 48 -40 44 -14C40 14 16 34 0 42C-16 34 -40 14 -44 -14C-48 -40 -36 -70 0 -70Z', C.red)}${path('M0 40L-8 54H8Z', C.redDark)}${path('M-28 -26C-28 -44 -18 -54 -8 -56', 'none', `stroke="${C.white}" stroke-width="7" stroke-linecap="round" opacity=".65"`)}`,
  wheel: `${el(0, 0, 9, 9, C.ink)}${el(0, 0, 4, 4, C.gold)}${line('M0 -7V7', '#6B5A50', 2)}`,
  deck: `${path('M-62 -10C-54 -2 -48 0 -40 0H40C48 0 54 -2 62 -10L66 -5C58 6 50 8 42 8H-42C-50 8 -58 6 -66 -5Z', C.green)}${line('M-40 1H40', C.greenDark, 3)}`,
  pot: `${path('M-24 -26H24L18 0H-18Z', '#E5794A')}<rect x="-28" y="-32" width="56" height="11" rx="4" fill="#C9602F"/>`,
  toyBook: `${path('M0 20C-14 10 -32 10 -46 15V-20C-32 -25 -14 -25 0 -15C14 -25 32 -25 46 -20V15C32 10 14 10 0 20Z', C.blueDark)}${path('M0 14C-12 5 -30 5 -42 10V-25C-30 -30 -12 -30 0 -21C12 -30 30 -30 42 -25V10C30 5 12 5 0 14Z', C.white)}${path('M0 20C-14 10 -32 10 -46 15V-17C-32 -22 -14 -21 0 -11C14 -21 32 -22 46 -17V15C32 10 14 10 0 20Z', C.blue)}${line('M0 -11V20', C.blueDark, 3)}${star(23, 0, 8, C.white)}`,
  banana
};
