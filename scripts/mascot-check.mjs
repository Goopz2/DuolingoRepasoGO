// Inspecciona todas las actuaciones cuadro por cuadro y miles de cambios de una a otra.
// Uso: node scripts/mascot-check.mjs [cuántas cadenas de cambios]
import { Player } from '../src/mascot/engine.js';
import { paint } from '../src/mascot/draw.js';
import { CLIPS } from '../src/mascot/clips.js';

const chains = Number(process.argv[2] || 60);
const bad = {};
const note = (kind, name, detail) => { (bad[kind] ||= []).push(`${name} ${detail}`); };

function inspect(name, strict) {
  const clip = CLIPS[name];
  const player = new Player(name);
  const [bx, by, bw, bh] = clip.box;
  const M = strict ? 44 : 90;
  let last = null;
  let hidden = 0;
  const first = { ...player.pose };
  for (let i = 0; i < Math.ceil(clip.dur * 60); i += 1) {
    const s = player.tick(1 / 60);
    if (Object.values(player.pose).some((v) => !Number.isFinite(v))) { note('número roto', name, `t=${player.t.toFixed(2)}`); return; }
    if (i % 6 === 0 && /NaN|undefined|Infinity/.test(JSON.stringify(paint(s, clip.cast || 'both', {}, clip.extra)))) { note('dibujo roto', name, `t=${player.t.toFixed(2)}`); return; }
    const now = {};
    for (const who of clip.cast === 'toy' ? ['toy'] : ['punch', 'toy']) {
      const k = who === 'toy' ? 0.5 : 1;
      const b = s[who];
      const a = (b.root.a * Math.PI) / 180;
      const world = ([x, y]) => [b.root.x + x * Math.cos(a) - y * Math.sin(a), b.root.y + x * Math.sin(a) + y * Math.cos(a)];
      const points = { cabeza: b.headW, manoL: world(b.armL.end), manoR: world(b.armR.end), pieL: world(b.legL.end), pieR: world(b.legR.end) };
      for (const [part, [x, y]] of Object.entries(points)) {
        const r = part === 'cabeza' ? 120 * k : 20 * k;
        const top = part === 'cabeza' ? 160 * k : r;
        if (strict && (x - r < bx - M || x + r > bx + bw + M || y - top < by - M)) note('fuera del cuadro', name, `${who}.${part} t=${player.t.toFixed(2)} (${x.toFixed()},${y.toFixed()})`);
        if (strict && part.startsWith('pie') && y > 6) note('pie bajo el piso', name, `${who} t=${player.t.toFixed(2)} y=${y.toFixed()}`);
        const old = last?.[who + part];
        const d = old ? Math.hypot(x - old[0], y - old[1]) : 0;
        if (d > (who === 'toy' ? 30 : 42)) note('salto brusco', name, `${who}.${part} t=${player.t.toFixed(2)} ${d.toFixed()}px`);
        now[who + part] = [x, y];
      }
    }
    if (clip.cast !== 'toy' && !player.pose['t.c'] && s.punch.q.zr === 2) {
      const [hx, hy] = now.punchmanoR; const [tx, ty] = s.toy.headW;
      if (Math.hypot(hx - tx, hy - (ty - 36)) < 44) hidden += 1;
    }
    last = now;
  }
  if (strict && hidden > 24) note('mano sobre la cara del peluche', name, `${hidden} cuadros`);
  if (clip.loop !== false) for (const [k, v] of Object.entries(new Player(name).pose)) if (Math.abs(v - first[k]) > 1e-6) note('no cierra el ciclo', name, k);
}

const made = Object.keys(CLIPS);
made.forEach((n) => inspect(n, /^(yawn|stretch|sneeze|dizzy|love|kiss|highfive|salute|shy|surprise|idea|bow|robot|disco|chicken|peekaboo|silly|muscles|glide|cradle|beg|again|laugh|boop|patted|listen|footsie|bighug)$/.test(n)));
// Cadenas al azar con vida propia: al pasar de una actuación a otra (también a la mitad) no puede haber tirones
const pool = { toy: made.filter((n) => CLIPS[n].cast === 'toy'), both: made.filter((n) => CLIPS[n].cast !== 'toy') };
const any = (l) => l[Math.floor(Math.random() * l.length)];
let changes = 0;
for (let c = 0; c < chains; c += 1) {
  const who = c % 3 ? 'both' : 'toy';
  const next = () => { changes += 1; return any(pool[who]); };
  const player = new Player(next(), { live: true });
  player.onEnd = next;
  let last = null; let from = ''; let name = player.name;
  for (let i = 0; i < 40 * 60; i += 1) {
    if (Math.random() < 0.004) player.set(next(), 0.16);
    if (i % 90 === 0) player.look = Math.random() < 0.4 ? null : [(Math.random() - 0.5) * 900, -Math.random() * 700];
    const s = player.tick(1 / 60);
    if (player.name !== name) { from = name; name = player.name; }
    if (Object.values(player.pose).some((v) => !Number.isFinite(v))) { note('número roto en cadena', name, from); break; }
    const now = who === 'toy' ? [s.toy.headW] : [s.punch.headW, s.toy.headW];
    if (last) now.forEach(([x, y], k) => { const d = Math.hypot(x - last[k][0], y - last[k][1]); if (d > 48) note('tirón al cambiar', name, `desde ${from} ${k || who === 'toy' ? 'peluche' : 'punch'} ${d.toFixed()}px t=${player.t.toFixed(2)}`); });
    last = now;
  }
}
console.log(`${changes} cambios de una actuación a otra`);
console.log(`${made.length} actuaciones`);
for (const [k, list] of Object.entries(bad)) { const names = [...new Set(list.map((l) => l.split(' ')[0]))]; console.log(`\n${k}: ${names.length} actuaciones`); list.filter((l, i) => list.findIndex((x) => x.split(' ')[0] === l.split(' ')[0]) === i).slice(0, 14).forEach((l) => console.log('  ', l)); }
if (!Object.keys(bad).length) console.log('TODO BIEN');
