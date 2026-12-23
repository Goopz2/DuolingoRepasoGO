// Hoja de contacto de una animación, para revisarla cuadro por cuadro.
// Uso: node scripts/mascot-sheet.mjs <animación> [desde] [hasta] [cuadros] [salida.html]
// Con OUTFIT=scholar (o cualquier conjunto de wear.js) sale vestido.
import { writeFileSync } from 'node:fs';
import { Player } from '../src/mascot/engine.js';
import { paint, markup } from '../src/mascot/draw.js';
import { CLIPS } from '../src/mascot/clips.js';
import { dress } from '../src/mascot/wear.js';

const [name, from = '0', to, count = '16', file = 'sheet.html'] = process.argv.slice(2);
const clip = CLIPS[name];
const end = to ? Number(to) : clip.dur;
const n = Number(count);
const wear = dress(process.env.OUTFIT, clip.wear);
const player = new Player(name);
let cells = '';
for (let i = 0; i < n; i += 1) {
  const t = Number(from) + ((end - Number(from)) * i) / n;
  const svg = markup(paint(player.seek(t), clip.cast || 'both', wear, clip.extra), `f${i}`, clip.extra, wear);
  cells += `<figure><svg viewBox="${clip.box.join(' ')}">${svg}</svg><figcaption>${t.toFixed(2)}</figcaption></figure>`;
}
const cols = Math.ceil(n / 2);
writeFileSync(file, `<!doctype html><style>body{margin:0;background:#eaf6ff;display:grid;grid-template-columns:repeat(${cols},1fr);font:700 13px sans-serif}figure{margin:0;border:1px solid #cde;position:relative}svg{display:block;width:100%;overflow:visible}figcaption{position:absolute;left:4px;top:2px;color:#579}</style>${cells}`);
