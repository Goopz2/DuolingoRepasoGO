// Trofeo de Repaso GO: Punch de oro, con capa, abrazando a su peluche. Es el mismo para todos los cursos;
// solo cambia el nombre de la placa. Trazos hechos por piezas para poder animarlas (certificate.css).
// Todo es texto SVG para que se vea igual en la pantalla y en la imagen del certificado.
export const BOX = [230, 150, 1540, 1750]; // encuadre del dibujo
const FONT = 'font-family="Nunito, ui-rounded, system-ui, sans-serif" font-weight="900" text-anchor="middle"';

const O = (cx, cy, rx, ry, fill, more = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
const LINE = (c, w) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const MOLD = (inner) => `<g transform="translate(996 1587) scale(3.2)">${inner}</g>`;

const ART = {
  pedestal: `<path d="M682.8 1582.3H1320.2C1329.3 1582.3 1336.4 1586.3 1341.5 1593.4L1501.6 1820.4C1511.7 1836.6 1502.6 1857.9 1486.4 1857.9H517.7C501.4 1857.9 493.3 1836.6 502.5 1820.4L661.5 1593.4C666.6 1586.3 673.7 1582.3 682.8 1582.3Z" fill="#993302"/>
    <g clip-path="url(#UIDped)"><path d="M675.7 1565.1H752.7C698 1666.4 655.5 1767.7 634.2 1857.9H571.4C589.6 1757.6 625.1 1656.3 675.7 1565.1ZM1030.4 1565.1H1116.5L837.9 1857.9H752.7ZM1186.5 1565.1H1254.3L1114.5 1857.9H1047.6ZM1441.8 1735.3L1474.2 1785L1364.8 1857.9H1261.4Z" fill="#8A2900"/></g>
    <path d="M774 1638H1226C1226 1656.3 1241.2 1669.4 1259.4 1669.4V1762.7C1241.2 1762.7 1226 1775.8 1226 1793.1H774C774 1775.8 758.8 1762.7 740.6 1762.7V1669.4C758.8 1669.4 774 1656.3 774 1638Z" fill="#FFB200"/>
    <g clip-path="url(#UIDpla)"><path d="M934.1 1638H1079L925 1793.1H780.1ZM1131.7 1638H1219.9L1070.9 1793.1H981.8Z" fill="#FDC300"/></g>`,
  cape: `<g transform="translate(996 0) scale(1.13 1.02) translate(-996 -10)"><path d="M731.2 946.4L637.1 1347.7C633.9 1359.2 628.8 1365.6 628.8 1379.7C630.1 1410.4 667.2 1435.4 715.2 1433.4H788.8V1036Z" fill="#EC0010"/>
    <path d="M1265.6 946.4L1361 1347.7C1363.5 1359.2 1369.3 1365.6 1369.3 1379.7C1368 1410.4 1327.7 1435.4 1280.3 1433.4H1211.2V1036Z" fill="#EC0010"/>
    <path d="M715.2 928.5L557.8 1308.6C555.8 1316.3 561 1322.1 568.6 1320.2C580.8 1317 590.4 1315.7 600.6 1316.3C623.7 1317.6 637.8 1331.7 637.1 1348.3L700.5 1171.7L737.6 972Z" fill="#CB0716"/>
    <path d="M1288 930.4L1441 1308.6C1442.9 1316.3 1437.8 1322.1 1430.1 1320.2C1418.6 1317 1409.6 1315.7 1399.4 1316.3C1375 1317.6 1359.7 1331.7 1361 1348.3L1304 1180L1262.4 972Z" fill="#CB0716"/></g>`,
  laurelL: `<g transform="translate(40 70)"><path d="M489 324C460.5 353.9 477.9 422.3 519 442C545.7 405.1 528.3 336.6 489 324Z" fill="#FF7602" stroke="#FF7602" stroke-width="11" stroke-linejoin="round"/>
    <path d="M408 382C408.3 403.1 442 429.2 466 427C462.2 403.2 428.6 377.1 408 382Z" fill="#FF7602" stroke="#FF7602" stroke-width="11" stroke-linejoin="round"/>
    <path d="M445 470C450.8 500.4 505.3 528.2 539 518C527.5 484.7 473 456.9 445 470Z" fill="#FF7602" stroke="#FF7602" stroke-width="11" stroke-linejoin="round"/>
    <path d="M564 410C542.3 431.7 550.4 490.8 578 512C598.8 484.2 590.7 425 564 410Z" fill="#FF7602" stroke="#FF7602" stroke-width="11" stroke-linejoin="round"/></g>`,
  laurelR: `<g transform="translate(-40 70)"><path d="M1512 326C1475 342.3 1462.9 413 1491 448C1529.2 424.4 1541.4 353.7 1512 326Z" fill="#FF7602" stroke="#FF7602" stroke-width="11" stroke-linejoin="round"/>
    <path d="M1597 383C1576.4 378.5 1544 405.2 1541 429C1564.9 430.7 1597.4 404 1597 383Z" fill="#FF7602" stroke="#FF7602" stroke-width="11" stroke-linejoin="round"/>
    <path d="M1564 470C1535 457.1 1483.4 487.3 1475 522C1509.3 531.7 1561 501.6 1564 470Z" fill="#FF7602" stroke="#FF7602" stroke-width="11" stroke-linejoin="round"/>
    <path d="M1443 417C1416.9 432.2 1411.1 489 1433 515C1459.7 494 1465.5 437.1 1443 417Z" fill="#FF7602" stroke="#FF7602" stroke-width="11" stroke-linejoin="round"/></g>`,
  // La estatua usa las mismas formas que la mascota (mascot/draw.js), en sus medidas: el piso en y = 0, y crece al ubicarla
  body: MOLD(`${[-1, 1].map((d) => O(d * 95, -291, 30, 30, 'url(#UIDhead)') + O(d * 95, -291, 18, 19, '#FEDB58')).join('')}
    <path d="M0 -378C52 -378 93 -338 93 -289C94 -240 96 -205 98 -180L105 -92C108 -50 84 -33 45 -33H-45C-84 -33 -108 -50 -105 -92L-98 -180C-96 -205 -94 -240 -93 -289C-93 -338 -52 -378 0 -378Z" fill="#F28A00"/>
    <path d="M0 -378C52 -378 93 -338 93 -289C94 -240 96 -205 98 -180L105 -104C108 -66 84 -50 45 -50H-45C-84 -50 -108 -66 -105 -104L-98 -180C-96 -205 -94 -240 -93 -289C-93 -338 -52 -378 0 -378Z" fill="url(#UIDhead)"/>
    ${O(0, -118, 53, 57, '#FEDB58')}${[-1, 1].map((d) => `<rect x="${d * 48 - 29}" y="-23" width="58" height="23" rx="11.5" fill="#FDB400"/>`).join('')}`),
  scarf: MOLD(`<path d="M-86 -211Q0 -172 86 -211" fill="none" stroke="#EC0010" stroke-width="34" stroke-linecap="round"/><path d="M-86 -201Q0 -161 86 -201" fill="none" stroke="#CB0716" stroke-width="6" stroke-linecap="round"/>`),
  head: MOLD(`<g transform="translate(0 -210) scale(.86) translate(-200 -240)">
    <path d="M176 66C170 44 162 28 160 18A13 13 0 0 1 185 10C190 22 194 30 197 36C202 18 214 2 228 -8A14 14 0 0 1 246 13C238 20 232 27 229 33C238 28 248 27 256 29A12 12 0 0 1 254 53C242 53 234 58 230 68Z" fill="#FDBF01"/>
    ${O(200, 215, 63, 42, '#F28A00')}
    <path d="M163 82C181 82 194 91 200 101C206 91 219 82 237 82C267 82 290 107 290 139C290 173 266 197 238 197H162C134 197 110 173 110 139C110 107 133 82 163 82Z" fill="#FED943"/>
    ${O(134, 178, 17, 11, '#FD9900', 'opacity=".75"')}${O(266, 178, 17, 11, '#FD9900', 'opacity=".75"')}
    <path d="M142 145Q166 104 190 145M210 145Q234 104 258 145" ${LINE('#DE6A00', 12)}/><path d="M145 85Q163 73 180 81M255 85Q237 73 220 81" ${LINE('#F28A00', 14)}/>
    ${O(200, 205, 60, 40, '#FEE68A')}${O(200, 176, 25, 17, '#FEE68A')}<ellipse cx="191" cy="176" rx="5" ry="6.5" fill="#EE8A00" transform="rotate(-18 191 176)"/><ellipse cx="209" cy="176" rx="5" ry="6.5" fill="#EE8A00" transform="rotate(18 209 176)"/>
    <path d="M174 194Q200 206 226 194C231 192 235 194 234 199C230 224 217 235 200 235S170 224 166 199C165 194 169 192 174 194Z" fill="#DE6A00"/><path d="M178 226C182 217 191 214 200 214S218 217 222 226C216 232 208 235 200 235S184 232 178 226Z" fill="#FD9900"/></g>`),
  babyBody: MOLD(`<g transform="translate(0 -16)"><path d="M26 -34C50 -26 60 -52 68 -66S84 -84 95 -70" ${LINE('#FF9A0A', 12)}/>
    <path d="M-34 -118H34C41 -92 44 -68 45 -50C46 -28 34 -20 17 -20H-17C-34 -20 -46 -28 -45 -50C-44 -68 -41 -92 -34 -118Z" fill="#E87900"/><path d="M-34 -118H34C41 -92 44 -68 45 -56C46 -36 34 -28 17 -28H-17C-34 -28 -46 -36 -45 -56C-44 -68 -41 -92 -34 -118Z" fill="#FF9A0A"/>${O(0, -67, 23, 27, '#FFDF7A')}
    ${[-1, 1].map((d) => `<rect x="${d * 21 - 15.5}" y="-15" width="31" height="13" rx="6.5" fill="#FF9A0A"/>`).join('')}</g>`),
  babyHead: MOLD(`<g transform="translate(0 -162)">${[-1, 1].map((d) => O(d * 52, 0, 17, 17, '#FF9A0A') + O(d * 52, 0, 10, 10.5, '#FFDF7A')).join('')}
    <path d="M-20 -38C-26 -56 -10 -71 7 -72A4 4 0 0 1 10 -65C9 -60 12 -59 16 -57C23 -53 26 -46 24 -38Z" fill="#FF9A0A"/>${O(0, 5, 47, 45, '#E87900')}${O(0, 0, 53, 47, '#FF9A0A')}
    <path d="M-19 -33C-10 -33 -3 -28 0 -22C3 -28 10 -33 19 -33C34 -33 44 -21 44 -6C44 10 34 21 20 21H-20C-34 21 -44 10 -44 -6C-44 -21 -34 -33 -19 -33Z" fill="#FFDF7A"/>
    ${O(-33, 12, 8, 5.5, '#FF8A00', 'opacity=".75"')}${O(33, 12, 8, 5.5, '#FF8A00', 'opacity=".75"')}<path d="M-28 -3Q-17 -22 -6 -3M6 -3Q17 -22 28 -3" ${LINE('#DE6A00', 5.6)}/>
    ${O(0, 21, 29, 19, '#FFEDB0')}${O(0, 8, 12, 8, '#FFEDB0')}${O(-4, 8.5, 2.3, 3, '#EE8A00')}${O(4, 8.5, 2.3, 3, '#EE8A00')}
    <path d="M-12 16Q0 21 12 16C14 15 16 16 15.5 18.5C14 29 8 34 0 34S-14 29 -15.5 18.5C-16 16 -14 15 -12 16Z" fill="#DE6A00"/><path d="M-10 29.5C-8 25.5 -4 24 0 24S8 25.5 10 29.5C7 32.5 4 34 0 34S-7 32.5 -10 29.5Z" fill="#FD9900"/></g>`),
  arms: MOLD([-1, 1].map((d) => `<path d="M${d * 78} -166C${d * 114} -142 ${d * 116} -92 ${d * 86} -76S${d * 42} -66 ${d * 24} -64" ${LINE('#E87900', 41)} transform="translate(${-d * 2} 7)"/><path d="M${d * 78} -166C${d * 114} -142 ${d * 116} -92 ${d * 86} -76S${d * 42} -66 ${d * 24} -64" ${LINE('#FDB400', 41)}/>`).join(''))
};
const PEDESTAL = 'M682.8 1582.3H1320.2C1329.3 1582.3 1336.4 1586.3 1341.5 1593.4L1501.6 1820.4C1511.7 1836.6 1502.6 1857.9 1486.4 1857.9H517.7C501.4 1857.9 493.3 1836.6 502.5 1820.4L661.5 1593.4C666.6 1586.3 673.7 1582.3 682.8 1582.3Z';
const PLATE = 'M774 1638H1226C1226 1656.3 1241.2 1669.4 1259.4 1669.4V1762.7C1241.2 1762.7 1226 1775.8 1226 1793.1H774C774 1775.8 758.8 1762.7 740.6 1762.7V1669.4C758.8 1669.4 774 1656.3 774 1638Z';

// Estrella de cuatro puntas redondeadas, centrada en (x, y)
export const twinkle = (x, y, r = 40, c = '#fff', cls = '') => `<g transform="translate(${x} ${y}) scale(${r / 40})"><path ${cls ? `class="${cls}"` : ''} d="M0 -38C5 -25 9 -17 15 -13C22 -8 31 -5 38 0C31 5 22 8 15 13C9 17 5 25 0 38C-5 25 -9 17 -15 13C-22 8 -31 5 -38 0C-31 -5 -22 -8 -15 -13C-9 -17 -5 -25 0 -38Z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/></g>`;

const fit = (t, size, width) => Math.min(size, Math.floor(width / (Math.max(1, t.length) * 0.7)));
const grad = (id, y1, y2, stops) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const LAYERS = ['cape', 'laurelL', 'laurelR', 'body', 'scarf', 'head', 'babyBody', 'babyHead', 'arms'];

// sky: estrellas alrededor. Varios trofeos comparten página: cada dibujo lleva sus propios nombres internos.
let serial = 0;
export function trophy(label = '', { glint = true, shadow = true, stars = true, sky = false } = {}) {
  serial += 1;
  const uid = `tr${serial}`;
  const plate = String(label).toUpperCase(); const size = fit(plate, 92, 470);
  const own = (s) => s.replaceAll('UID', uid);
  return `<defs>
      ${grad(`${uid}head`, -378, -33, [[0, '#FDC60A'], [0.6, '#FEB400'], [1, '#FFA204']])}
      <clipPath id="${uid}ped"><path d="${PEDESTAL}"/></clipPath><clipPath id="${uid}pla"><path d="${PLATE}"/></clipPath>
      ${glint ? `<mask id="${uid}mask" maskUnits="userSpaceOnUse" x="380" y="150" width="1240" height="1450" style="mask-type:alpha"><use href="#${uid}gold"/></mask>` : ''}
    </defs>
    ${shadow ? '<ellipse class="tr-shadow" cx="996" cy="1850" rx="738" ry="32" fill="#000" opacity=".16"/>' : ''}
    <g class="tr-statue"><g id="${uid}gold">${LAYERS.map((k) => `<g class="tr-${k}">${own(ART[k])}</g>`).join('')}</g>
      ${glint ? `<g mask="url(#${uid}mask)"><path class="tr-glint" d="M-60 150H150L-330 1600H-540ZM210 150H260L-220 1600H-270Z" fill="#fff" opacity=".4"/></g>` : ''}
      ${stars ? `${twinkle(790, 328, 40, '#FFF1B8', 'tr-star')}${twinkle(1284, 1175, 40, '#fff', 'tr-star is-late')}` : ''}</g>
    <g class="tr-base">${own(ART.pedestal)}${plate ? `<text x="999.5" y="${1716 + size * 0.36}" font-size="${size}" fill="#7A2600" ${FONT}>${plate}</text>` : ''}</g>
    ${sky ? `<g class="tr-sky">${[[330, 760, 46, ''], [1640, 700, 58, 'is-late'], [1590, 1290, 38, 'is-mid'], [420, 1330, 52, 'is-mid'], [1330, 210, 34, ''], [600, 240, 30, 'is-late']].map(([x, y, r, c]) => twinkle(x, y, r, '#fff', `tr-star ${c}`)).join('')}</g>` : ''}`;
}
