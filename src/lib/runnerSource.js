// Código que vive dentro del worker. Va como texto para poder usar importScripts con los lenguajes.
export const workerSource = `
let ready = null;
const LIMIT = 8000;
const show = (v) => typeof v === 'string' ? v : v === undefined ? 'undefined' : typeof v === 'function' ? '[función]' : typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v);
const setup = {
  js: () => {},
  python: (u) => importScripts(u.skulpt, u.lib),
  sql: async (u) => { importScripts(u.sql); self.SQL = await initSqlJs({ locateFile: () => u.wasm }); }
};
const PY = [[/NameError: name '(.+?)' is not defined/, (m) => 'No existe nada llamado «' + m[1] + '». ¿Está bien escrito?'], [/IndentationError|unindent/, () => 'Revisa los espacios al inicio de las líneas.'], [/ZeroDivisionError/, () => 'No se puede dividir para cero.'], [/IndexError/, () => 'Pediste una posición que la lista no tiene.'], [/KeyError/, () => 'Esa clave no está en el diccionario.'], [/SyntaxError|ParseError|bad input/, () => 'Hay algo mal escrito: revisa paréntesis, comillas y los dos puntos.'], [/TypeError/, () => 'Estás mezclando tipos que no van juntos, por ejemplo un texto y un número.']];
async function python(code, calls) {
  let out = '';
  const results = [];
  const conf = (write) => Sk.configure({ output: write, __future__: Sk.python3, execLimit: 4500, read: (f) => { if (Sk.builtinFiles === undefined || Sk.builtinFiles.files[f] === undefined) throw "No se encontró '" + f + "'"; return Sk.builtinFiles.files[f]; } });
  conf((t) => { if (out.length < LIMIT) out += t; });
  try {
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true));
    for (const call of calls) {
      let one = '';
      conf((t) => { one += t; });
      const mark = '@@R@@';
      await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code + '\\nprint("' + mark + '")\\nprint(' + call + ')', true));
      results.push(one.slice(one.lastIndexOf(mark) + mark.length).trim());
    }
    return { out, results };
  } catch (e) {
    const raw = e.toString();
    const nice = PY.find(([re]) => re.test(raw));
    const line = e.traceback && e.traceback[0] ? ' (línea ' + e.traceback[0].lineno + ')' : '';
    return { out, error: (nice ? nice[1](raw.match(nice[0])) + line + '\\n' : '') + raw.replace(/ on line \\d+$/, '') };
  }
}
async function js(code, calls) {
  let out = '';
  const log = (...a) => { if (out.length < LIMIT) out += a.map(show).join(' ') + '\\n'; };
  const console = { log, info: log, warn: log, error: log };
  try {
    const body = code + '\\n;return [' + calls.map((c) => '() => (' + c + ')').join(',') + '];';
    const AsyncFunction = (async () => {}).constructor;
    const fns = await new AsyncFunction('console', 'fetch', 'importScripts', 'postMessage', 'indexedDB', 'caches', 'XMLHttpRequest', 'WebSocket', body)(console);
    const results = [];
    for (const f of fns) results.push(show(await f()));
    return { out, results };
  } catch (e) { return { out, error: (e instanceof ReferenceError ? 'Usaste un nombre que no existe. ' : e instanceof SyntaxError ? 'Hay algo mal escrito. ' : '') + e.name + ': ' + e.message }; }
}
function sql(code, db) {
  const d = new SQL.Database();
  try {
    d.run(db);
    const tables = d.exec(code);
    return { out: '', tables: tables.map((t) => ({ columns: t.columns, values: t.values.slice(0, 50) })) };
  } catch (e) { return { out: '', error: 'SQL: ' + e.message }; } finally { d.close(); }
}
self.onmessage = async ({ data }) => {
  if (data.setup) { ready = Promise.resolve().then(() => setup[data.setup](data.urls)); ready.catch(() => {}); return; }
  try { await ready; } catch (e) { ready = null; self.postMessage({ out: '', error: 'No se pudo cargar el lenguaje. Revisa tu conexión.' }); return; }
  self.postMessage({ ready: true });
  self.postMessage(data.lang === 'python' ? await python(data.code, data.calls) : data.lang === 'sql' ? sql(data.code, data.db) : await js(data.code, data.calls));
};
`;
