// El certificado es un solo SVG hecho con texto: se ve igual en la pantalla y en la imagen que se descarga.
import { line, path } from '../../mascot/svg';
import { praise } from './praise';
import { trophy, twinkle } from './trophy';

export const W = 1600;
export const H = 1131; // proporción A4 acostada
const CX = 1128; // centro de la columna de texto
const WIDE = 700; // ancho útil del texto
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const longDate = (iso) => { const [y, m, d] = String(iso).split('-').map(Number); return `${d} de ${MONTHS[m - 1]} de ${y}`; };

// Achica la letra para que un texto largo quepa en una línea.
const fit = (text, size, width, ratio = 0.58) => Math.min(size, Math.floor(width / (Math.max(1, String(text).length) * ratio)));
// Una frase larga se parte en dos renglones parejos, sin palabras sueltas.
const halves = (text, max) => {
  if (text.length <= max) return [text];
  const words = text.split(' '); let best = [text]; let gap = Infinity;
  for (let i = 1; i < words.length; i += 1) { const a = words.slice(0, i).join(' '); const b = words.slice(i).join(' '); const d = Math.abs(a.length - b.length) - (/[.,:]$/.test(a) ? 10 : 0); if (d < gap) { gap = d; best = [a, b]; } }
  return best;
};

// Firma de Punch
const signature = (x, y, c) => `<g transform="translate(${x} ${y}) rotate(-4) scale(.84)">${line('M22 92C30 54 40 28 48 4M24 26C44 -10 98 -10 92 22C88 48 58 54 40 48M102 52C98 68 98 84 108 84C122 84 130 66 134 52C130 68 128 84 140 84C150 82 152 64 154 52C154 64 152 76 150 84C156 64 166 50 176 53C185 57 176 78 186 84C196 86 202 78 206 72M232 58C220 47 202 58 203 72C204 90 224 88 234 76C250 56 266 24 257 6C247 0 240 46 238 84C245 64 256 54 264 58C272 64 262 84 276 84C292 84 306 72 326 58', c, 6.5)}${line('M6 116C90 98 206 98 338 108', c, 4.5, 'opacity=".5"')}</g>`;
// Papel con las mismas esquinas recortadas que la placa del trofeo
const notched = (inset, r) => { const a = inset; const b = W - inset; const c = H - inset; return `M${a + r} ${a}H${b - r}A${r} ${r} 0 0 0 ${b} ${a + r}V${c - r}A${r} ${r} 0 0 0 ${b - r} ${c}H${a + r}A${r} ${r} 0 0 0 ${a} ${c - r}V${a + r}A${r} ${r} 0 0 0 ${a + r} ${a}Z`; };
// Cinta roja, como la capa de Punch, con el nombre del curso
const ribbon = (y, w) => { const a = CX - w / 2; const b = CX + w / 2; const tail = (x, d) => path(`M${x} ${y + 18}h${-d * 62}l${d * 26} 50l${-d * 26} 50h${d * 62}Z`, '#CB0716') + path(`M${x} ${y + 100}v18l${-d * -30} -18Z`, '#8F0410'); return tail(a + 30, 1) + tail(b - 30, -1) + `<rect x="${a}" y="${y}" width="${w}" height="100" rx="14" fill="#EC0010"/>`; };
// Ramita con las hojas del trofeo
const sprig = (x, y, d) => `<g transform="translate(${x} ${y}) scale(${d} 1)" fill="#FF9600">${[[0, 0, -34], [-26, -20, -62], [-10, -34, -8], [-42, 6, -88]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="7.5" ry="17" transform="rotate(${r} ${a} ${b})"/>`).join('')}</g>`;

// Un solo diseño para todos los cursos: cambian el nombre, el curso, la frase, la fecha y la placa.
export function diploma({ name, course, date, font = '' }) {
  const say = (y, size, weight, fill, words, more = '', x = CX) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${fill}" ${more}>${words}</text>`;
  const title = course.name.length > 26 ? course.shortName : course.name;
  const size = fit(title, 58, 560); const band = Math.min(WIDE - 70, Math.max(400, title.length * size * 0.58 + 110));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Nunito, ui-rounded, system-ui, sans-serif">
    ${font ? `<style>${font}</style>` : ''}
    <rect width="${W}" height="${H}" fill="#FFC800"/>${path(notched(30, 62), '#fff')}${path(notched(50, 56), 'none', 'stroke="#FFE08A" stroke-width="5"')}
    <circle cx="402" cy="556" r="326" fill="#DDF4FF"/><circle cx="402" cy="556" r="290" fill="#1CB0F6"/>${path('M118 616Q250 560 402 612T686 616A290 290 0 0 1 118 616Z', '#1899D6')}
    <g transform="translate(-50 88) scale(.454)">${trophy(course.shortName, { glint: false, shadow: false })}</g>
    ${[[186, 494, 19, '#fff', ''], [634, 470, 24, '#fff', 'is-late'], [176, 664, 14, '#fff', 'is-mid'], [128, 214, 26, '#FFC800', 'is-mid'], [662, 196, 22, '#FFC800', ''], [112, 846, 20, '#FFC800', 'is-late'], [712, 850, 24, '#FFC800', 'is-mid']].map(([x, y, r, c, k]) => twinkle(x, y, r, c, `tr-star ${k}`)).join('')}
    ${say(164, 36, 900, '#58CC02', 'repaso go')}
    ${sprig(812, 256, 1)}${sprig(1444, 256, -1)}${say(268, 74, 900, '#A34A00', 'CERTIFICADO', 'letter-spacing="3"')}
    ${say(350, 30, 700, '#6F6F6F', 'Punch y su peluche entregan este trofeo a')}
    ${say(458, fit(name, 98, WIDE), 900, '#3C3C3C', esc(name))}${line(`M${CX - 210} 492Q${CX - 105} 478 ${CX} 489T${CX + 210} 486`, '#FFC800', 9)}
    ${say(556, 30, 700, '#6F6F6F', 'por conquistar el curso de')}
    ${ribbon(588, band)}${say(638 + size * 0.35, size, 900, '#fff', esc(title))}
    ${halves(praise(course.id), 44).map((row, i) => say(766 + i * 40, 30, 700, '#4B4B4B', esc(row))).join('')}
    ${signature(806, 852, '#3C3C3C')}${say(982, 22, 800, '#6F6F6F', 'Punch', '', 946)}
    ${say(928, 26, 800, '#3C3C3C', longDate(date), '', 1312)}${line('M1166 948H1458', '#3C3C3C', 4, 'opacity=".3"')}${say(982, 22, 800, '#6F6F6F', 'Fecha', '', 1312)}
    ${say(1042, 20, 700, '#767676', 'Reconocimiento de Repaso GO a tu esfuerzo. No es un título oficial.')}
  </svg>`;
}

// La imagen no puede usar la letra de la página: se mete dentro del dibujo.
async function embedFont() {
  try {
    const css = await (await fetch('https://fonts.googleapis.com/css2?family=Nunito:wght@700..900&display=swap')).text();
    const faces = css.split('@font-face').filter((x) => /U\+0000-00FF|U\+0100-02BA/.test(x));
    return (await Promise.all(faces.map(async (face) => {
      const url = face.match(/url\((.+?)\)/)[1];
      const bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
      let bin = ''; for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
      return `@font-face${face.replace(url, `data:font/woff2;base64,${btoa(bin)}`)}`;
    }))).join('');
  } catch { return ''; } // sin conexión sale con la letra del dispositivo
}

export async function diplomaPng(info) {
  const svg = diploma({ ...info, font: await embedFont() });
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const img = new Image();
    await new Promise((ok, no) => { img.onload = ok; img.onerror = () => no(new Error('No se pudo dibujar el certificado.')); img.src = url; });
    await new Promise((r) => setTimeout(r, 60)); // Safari termina de cargar la letra un instante después
    const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
    canvas.getContext('2d').drawImage(img, 0, 0, W, H);
    return await new Promise((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error('No se pudo crear la imagen.'))), 'image/png'));
  } finally { URL.revokeObjectURL(url); }
}
