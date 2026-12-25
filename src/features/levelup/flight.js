// Punch en pleno vuelo, visto en perspectiva (lienzo de 1024 × 1024), con los
// colores y las piezas de Punch. Cada pieza se mueve sola: brazos, copete, orejas, pies, ojos y boca.
const n1 = (v) => Math.round(v * 10) / 10; const mix = (a, b, k) => a + (b - a) * k; const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const C = { piel: '#8A543D', hondo: '#69402E', luz: '#A66B52', cara: '#FFC4AC', parpado: '#EBA48A', hocico: '#FFDFCF', nariz: '#EBA48A', panza: '#FCD9C0', tinta: '#3C3C3C', boca: '#8C2323', lengua: '#FF5A5A' };
const F = {
  huevo: 'M555 211C645 228 715 285 755 365C770 400 778 440 777 480C777 535 764 594 742 645C700 745 620 828 505 868C475 879 450 883 420 883C370 883 328 873 290 850C275 842 262 832 252 822C232 805 217 787 205 764C192 738 187 710 188 685C190 640 236 590 240 500C230 470 228 440 232 418C240 370 262 320 290 290C312 264 338 249 366 240C420 214 490 203 555 211Z',
  brazoR: 'M742 645C850 600 925 520 968 430C990 382 1000 345 998 310C994 262 962 233 923 233C891 233 872 262 873 311C866 301 858 297 850 297C838 297 830 308 830 320C832 338 843 355 852 372C842 394 828 416 810 436C780 470 720 500 690 560C690 600 715 630 742 645Z',
  sombraR: 'M838 440C852 490 828 527 798 546C797 580 790 605 780 627L742 645L690 640L740 470Z',
  orejaR: 'M755 365C803 365 840 402 840 448C840 490 812 524 774 531L700 500L710 400Z', oreR: 'M767 395C795 400 811 422 811 448C811 475 797 492 778 499C780 463 776 430 767 395Z',
  brazoL: 'M177 569C120 585 75 620 42 662C28 680 24 695 26 712C30 740 50 757 72 756C86 755 97 749 105 738C110 748 116 752 124 752C134 751 140 745 140 735C141 728 140 720 140 714C152 700 170 690 188 683C210 675 235 672 263 673C300 670 320 640 300 600C280 570 220 556 177 569Z',
  sombraAxila: 'M188 683C187 700 190 718 198 733C210 705 232 685 263 673C235 672 210 675 188 683Z', sombraOreja: 'M163 574C185 598 215 610 251 608L285 631C277 618 270 605 266 590L210 550L177 566Z',
  oreL: 'M257 453C208 440 184 473 184 506C184 540 210 562 240 562C250 562 257 560 263 557C254 520 253 485 257 453Z',
  copete: 'M412 194C398 182 386 173 379 163C364 142 376 117 403 117C440 118 478 158 496 190C497 176 492 165 492 153C492 138 502 129 516 129C541 129 557 170 555 214C540 250 500 262 460 262C420 262 380 250 366 240C355 238 347 237 342 232C328 219 332 198 348 191C364 184 392 185 412 194Z',
  cara: 'M567 395C548 366 515 352 478 354C390 358 327 420 327 500C327 575 370 628 428 647L560 690L706 606C745 575 763 530 763 480C762 410 718 350 650 350C612 350 582 372 567 395Z',
  hocico: 'M424 668C424 632 440 610 467 594C485 584 500 575 515 562C535 545 560 543 583 543C605 543 622 549 634 562C684 570 715 600 715 641C715 712 640 756 550 756C475 756 424 718 424 668Z'
};
// Ojo con párpado: a = qué tan abierto (1, del todo); por debajo de .1 queda la rayita de ojo cerrado
function ojo(id, [cx, cy, rx, ry, r], [px, py, pw, ph], a, mira, star) {
  if (a < 0.1) return `<path d="M${cx - rx * 0.66} ${cy + 12}Q${cx} ${cy + 74} ${cx + rx * 0.66} ${cy + 6}" fill="none" stroke="${C.tinta}" stroke-width="22" stroke-linecap="round"/>`;
  const y = cy - ry + 2 * ry * (1 - a) - 12; const lid = a < 0.97 ? `<path d="M${cx - rx - 20} ${cy - ry - 30}V${n1(y)}Q${cx} ${n1(y + 34 * (1 - a) + 8)} ${cx + rx + 20} ${n1(y - 4)}V${cy - ry - 30}Z" fill="${C.parpado}" stroke="${C.tinta}" stroke-width="${n1(12 * clamp((1 - a) * 6))}"/>` : '';
  return `<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${cx} ${cy})"/></clipPath><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${cx} ${cy})" fill="#fff"/><g clip-path="url(#${id})"><g transform="translate(${n1(mira[0])} ${n1(mira[1])}) rotate(-3 ${px} ${py})"><rect x="${px - pw / 2}" y="${py - ph / 2}" width="${pw}" height="${ph}" rx="${pw / 2}" fill="${C.tinta}"/><circle cx="${px - pw * 0.27}" cy="${py - ph * 0.27}" r="20.5" fill="#fff"/>${star > 0.02 ? `<path d="M0 -15Q2 -2 15 0Q2 2 0 15Q-2 2 -15 0Q-2 -2 0 -15Z" transform="translate(${px + pw * 0.16} ${py + ph * 0.24}) scale(${n1(star * 10) / 10})" fill="#fff"/>` : ''}</g>${lid}</g>`;
}
const capsula = (x1, y1, x2, y2, r) => { const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2; const c = Math.cos(a) * r, s = Math.sin(a) * r; return `M${n1(x1 + c)} ${n1(y1 + s)}A${r} ${r} 0 0 0 ${n1(x1 - c)} ${n1(y1 - s)}L${n1(x2 - c)} ${n1(y2 - s)}A${r} ${r} 0 0 0 ${n1(x2 + c)} ${n1(y2 + s)}Z`.replace(/A(\S+) (\S+) 0 0 0/g, 'A$1 $2 0 0 1'); };
/* q: ojos, brazoR y brazoL (giro en grados), largoR y largoL (0 recogido, 1 estirado), copete, orejas, pieL y pieR (giro),
   miraX, miraY, boca (1, bien abierta), ceja (sube), brillo (estrellita en los ojos), borde (color del contorno) */
export function flyingPunch(id, q = {}) {
  const { ojos = 1, brazoR = 0, brazoL = 0, largoR = 1, largoL = 1, copete = 0, orejas = 0, pieL = 0, pieR = 0, miraX = 0, miraY = 0, boca = 1, ceja = 0, brillo = 0, borde = '' } = q;
  const arm = (d, x, y, giro, l, extra = '') => `<g transform="translate(${x} ${y}) rotate(${n1(giro)}) scale(${n1(l * 100) / 100}) translate(${-x} ${-y})"><path d="${d}" fill="${C.piel}"/>${extra}</g>`;
  const pie = (x, y, x2, y2, r, giro) => `<g transform="rotate(${n1(giro)} ${x} ${y})"><path d="${capsula(x, y, x2, y2, r)}" fill="${C.piel}"/></g>`;
  const m = clamp(boca, 0, 1.4); const mb = (y) => n1(645 + (y - 645) * m);
  const labio = `M495 ${mb(652)}C493 ${mb(638)} 505 ${mb(635)} 516 638C552 655 604 655 632 637C646 ${mb(631)} 656 ${mb(638)} 654 ${mb(650)}C645 ${mb(685)} 612 ${mb(705)} 575 ${mb(705)}C535 ${mb(705)} 505 ${mb(685)} 495 ${mb(652)}Z`;
  // Contorno: las mismas piezas por detrás, con un trazo grueso
  const at = (x, y, giro, inner, l = 1) => `<g transform="translate(${x} ${y}) rotate(${n1(giro)}) scale(${n1(l * 100) / 100}) translate(${-x} ${-y})">${inner}</g>`; const sil = (d, l = 1) => `<path d="${d}" stroke-width="${n1(28 / l)}"/>`;
  const edge = borde ? `<g fill="${borde}" stroke="${borde}" stroke-linejoin="round">${at(740, 580, brazoR, sil(F.brazoR, largoR), largoR)}${at(262, 620, brazoL, sil(F.brazoL, largoL), largoL)}${at(262, 758, pieL, sil(capsula(262, 758, 198, 828, 34)))}${at(385, 822, pieR, sil(capsula(385, 822, 328, 877, 30)))}${at(755, 448, orejas, sil(F.orejaR))}${at(460, 240, copete, sil(F.copete))}${sil(F.huevo)}<circle cx="239" cy="505" r="89.5" stroke-width="28"/></g>` : '';
  return `${edge}<clipPath id="${id}h"><path d="${F.huevo}"/></clipPath><clipPath id="${id}p"><path d="${capsula(262, 758, 198, 828, 34)}"/></clipPath><clipPath id="${id}m"><path d="${labio}"/></clipPath>
${arm(F.brazoR, 740, 580, brazoR, largoR, `<clipPath id="${id}b"><path d="${F.brazoR}"/></clipPath><path d="${F.sombraR}" fill="${C.hondo}" clip-path="url(#${id}b)"/>`)}
<g transform="rotate(${n1(pieL)} 262 758)"><path d="${capsula(262, 758, 198, 828, 34)}" fill="${C.piel}"/><path d="M196 740L208 790L237 838L300 800Z" fill="${C.hondo}" clip-path="url(#${id}p)"/></g>${pie(385, 822, 328, 877, 30, pieR)}
<g transform="rotate(${n1(orejas)} 755 448)"><path d="${F.orejaR}" fill="${C.piel}"/><path d="${F.oreR}" fill="${C.cara}"/></g>
<g transform="rotate(${n1(copete)} 460 240)"><path d="${F.copete}" fill="${C.piel}"/></g><path d="${F.huevo}" fill="${C.piel}"/><path d="M278 379Q314 305 386 266" fill="none" stroke="${C.luz}" stroke-width="23" stroke-linecap="round"/>
<ellipse cx="408" cy="838" rx="120" ry="57" fill="${C.panza}" clip-path="url(#${id}h)"/>
${largoL > 0.9 ? `<g opacity="${n1(clamp((largoL - 0.9) * 10) * 100) / 100}"><path d="${F.sombraAxila}" fill="${C.hondo}"/></g>` : ''}${arm(F.brazoL, 262, 620, brazoL, largoL)}<path d="${F.sombraOreja}" fill="${C.hondo}"/>
<g transform="rotate(${n1(-orejas)} 262 505)"><circle cx="239" cy="505" r="89.5" fill="${C.piel}"/><path d="${F.oreL}" fill="${C.cara}"/></g>
<path d="${F.cara}" fill="${C.cara}"/>${ojo(`${id}l`, [483, 498, 80, 99, -3], [506, 499, 78, 117], ojos, [miraX, miraY], brillo)}${ojo(`${id}r`, [655, 480, 72, 97, -2], [638, 484, 74, 113], ojos, [miraX, miraY], brillo)}
<g fill="none" stroke="${C.tinta}" stroke-width="36" stroke-linecap="round" transform="translate(0 ${n1(-ceja)})"><path d="M416 381C442 354 478 354 507 364"/><path d="M611 354C640 336 674 337 699 355"/></g>
<path d="${F.hocico}" transform="translate(-6 20)" fill="${C.hondo}" clip-path="url(#${id}h)"/><path d="${F.hocico}" fill="${C.hocico}"/><g fill="${C.nariz}"><ellipse cx="567" cy="588" rx="12" ry="15.5" transform="rotate(-22 567 588)"/><ellipse cx="612" cy="583" rx="12" ry="15.5" transform="rotate(14 612 583)"/></g>
<path d="${labio}" fill="${C.boca}" stroke="${C.boca}" stroke-width="5" stroke-linejoin="round"/><g clip-path="url(#${id}m)"><ellipse cx="562" cy="${mb(712)}" rx="62" ry="${n1(43 * m)}" fill="${C.lengua}" transform="rotate(4 562 700)"/></g>`;
}
