// Revisa TODAS las materias: estructura, jugadas de ajedrez, código que de verdad corre y palabras del glosario.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { Chess } from 'chess.js';
import initSqlJs from 'sql.js';
import { courses } from '../src/data/courses.js';
import { databases } from '../src/content/databases.js';
import { generators } from '../src/content/generators.js';
import { FUNCTIONS, areaUnder, slopeAt } from '../src/lib/functions.js';
import { judge } from '../src/lib/judge.js';
import { workerSource } from '../src/lib/runnerSource.js';
import { sameAnswer } from '../src/lib/answers.js';
import { linkTerms, parseMath, parseRich } from '../src/lib/rich.js';
import { countLessons, validateCourseData } from '../src/lib/courseSchema.js';

const require = createRequire(import.meta.url);
const SQL = await initSqlJs();
// El mismo código del worker de la app, dentro de Node.
function makeWorker(lang) {
  let reply;
  const box = { console, Promise, setTimeout, clearTimeout, TextEncoder, TextDecoder, SQL, postMessage: (m) => { if (!m.ready) reply(m); } };
  box.self = box; box.window = box; box.globalThis = box;
  box.importScripts = (...files) => files.forEach((f) => vm.runInContext(readFileSync(require.resolve(f), 'utf8'), box));
  vm.createContext(box);
  vm.runInContext(workerSource, box);
  if (lang === 'python') box.onmessage({ data: { setup: 'python', urls: { skulpt: 'skulpt/dist/skulpt.min.js', lib: 'skulpt/dist/skulpt-stdlib.js' } } });
  return (code, calls = []) => new Promise((resolve) => { reply = resolve; box.onmessage({ data: { lang, code, calls, db: databases.tienda } }); });
}
const engines = { python: makeWorker('python'), js: makeWorker('js'), sql: makeWorker('sql') };
const flat = (s) => String(s).trim().split('\n').map((x) => x.trim()).join(' ');

const FIGS = ['ten', 'dots', 'groups', 'line', 'bars', 'pie', 'geo', 'box', 'chart', 'plane', 'table', 'turn'];
async function check(item) {
  const bad = [];
  if (['multi', undefined].includes(item.type) && new Set(item.o).size !== item.o.length) bad.push('opciones repetidas');
  if (item.run) {
    const r = await engines[item.lang](item.code);
    const out = r.error ? 'Error' : flat(r.out);
    if (out !== item.o[0]) bad.push(`dice «${item.o[0]}» y en realidad da «${out}» ${r.error || ''}`);
  }
  if (item.type === 'code' && item.lang !== 'html') {
    const exec = engines[item.lang];
    const good = await judge(item, item.sol, exec);
    if (!good.ok) bad.push(`la solución no pasa: ${good.error || good.hint || JSON.stringify(good.checks.filter((c) => !c.ok))}`);
    // `free`: el primer reto, en el que solo hay que tocar «Ejecutar», empieza resuelto a propósito.
    if (!item.free && (await judge(item, item.start, exec)).ok) bad.push('el código inicial ya está resuelto');
  }
  if (item.type === 'chess') {
    const g = new Chess(item.fen, { skipValidation: true });
    const san = [];
    try {
      for (const a of item.any || []) new Chess(item.fen, { skipValidation: true }).move({ from: a.slice(0, 2), to: a.slice(2, 4), promotion: 'q' });
      for (const m of item.moves) san.push(g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: 'q' }).san);
    } catch (e) { bad.push(e.message); }
    if (item.moves.length % 2 === 0) bad.push('termina con una jugada del rival');
    if (item.mate && !g.isCheckmate()) bad.push(`no es mate (${san})`);
    if (/ahogado/.test(item.e) && !item.mate && g.isStalemate()) bad.push('ahoga');
  }
  if (item.type === 'plot') {
    const f = FUNCTIONS[item.plot.fn];
    if (!f) bad.push('función desconocida');
    if (item.plot.goal < item.plot.min || item.plot.goal > item.plot.max) bad.push('objetivo fuera de rango');
    if (Math.abs((item.plot.start ?? item.plot.min) - item.plot.goal) <= (item.plot.tol ?? 0.11)) bad.push('empieza resuelto');
    if (item.plot.mode === 'area' && Math.abs(areaUnder(f, item.plot.from, item.plot.goal) - 2) > 0.01) bad.push('área');
    if (item.plot.mode === 'tangent' && /cero|cima/.test(item.q) && Math.abs(slopeAt(f, item.plot.goal)) > 0.01) bad.push('pendiente');
  }
  if (item.type === 'gen' && !generators[item.gen]) bad.push(`no existe el generador ${item.gen}`);
  if (item.fig && (!FIGS.includes(item.fig.k) || ![undefined, 'write'].includes(item.type))) bad.push('dibujo desconocido o en un reto que no lo muestra');
  if (item.type === 'write' && item.numeric && !/^−?-?[\d./]+$/.test(item.ans[0])) bad.push(`respuesta numérica rara: ${item.ans[0]}`);
  if (item.type === 'match' && new Set(item.pairs.map((p) => p[1])).size !== item.pairs.length) bad.push('parejas con la misma respuesta');
  if (item.type === 'match' && new Set(item.pairs.map((p) => p[0])).size !== item.pairs.length) bad.push('parejas repetidas');
  if (item.type === 'gap' && item.text.split('___').length - 1 !== item.ans.length) bad.push('huecos y respuestas no coinciden');
  for (const x of [item.q, item.e, ...(item.o || []), ...(item.items || [])]) if (x) parseRich(x).filter((p) => p.k === 'math').forEach((p) => parseMath(p.v));
  return bad;
}

let wrong = 0;
for (const course of Object.values(courses)) {
  const { data } = course;
  const problems = validateCourseData(data);
  for (const item of data.questions) for (const b of await check(item)) problems.push(`${item.id}: ${b}`);
  // Las explicaciones que van en la misma pantalla que un reto de código también se revisan.
  const teach = [...new Set([...Object.values(data.lesson_defs).flat().flatMap((l) => (l.seq || []).filter((x) => typeof x === 'object')), ...data.questions.map((x) => x.lesson).filter(Boolean)])];
  const text = [...teach.flatMap((x) => [x.t, x.b, ...(x.steps || []), ...(x.say || []).flat()]), ...data.questions.flatMap((x) => [x.q, x.e, x.text]), ...data.modules.flatMap((m) => m.notes.flat())].filter(Boolean).join(' \n ');
  const used = new Set(); linkTerms(text, data.glossary, used);
  const lost = Object.keys(data.glossary).filter((k) => !used.has(k));
  for (const x of teach) { if (x.code && x.lang && x.lang !== 'html' && !/document\./.test(x.code)) { const r = await engines[x.lang](x.code); if (r.error) problems.push(`«${x.t}»: ${r.error}`); } if (x.fig && !FIGS.includes(x.fig.k)) problems.push(`«${x.t}»: dibujo desconocido`); if (x.fen) new Chess(x.fen, { skipValidation: true }); }
  if (problems.length) { wrong += problems.length; console.error(`\n${course.name}: ${problems.length} problema(s)\n${problems.map((p) => `- ${p}`).join('\n')}`); }
  console.log(`${course.name}: ${data.modules.length} unidades · ${countLessons(data)} lecciones · ${data.questions.length} retos · ${Object.keys(data.glossary).length} palabras${lost.length ? ` (sin usar: ${lost.join(', ')})` : ''}`);
}
// Generadores: 400 tiradas cada uno
for (const [name, make] of Object.entries(generators)) {
  for (let i = 0; i < 400; i += 1) {
    const g = make();
    const broken = /NaN|undefined|Infinity|null/.test(JSON.stringify(g)) || (g.type === 'write' && g.ans[0].length > 8) || (g.o && (g.o.length !== 4 || new Set(g.o).size !== 4)) || (g.ans && !sameAnswer(g.ans[0], g.ans));
    if (broken) { wrong += 1; console.error(`Generador ${name}:`, JSON.stringify(g)); break; }
  }
}
console.log(wrong ? `\n${wrong} problema(s)` : '\nTodo correcto');
process.exit(wrong ? 1 : 0);
