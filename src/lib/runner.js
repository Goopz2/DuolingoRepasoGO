// Ejecuta el código del estudiante en un Web Worker: no toca la página y se puede cortar si se cuelga.
import skulptUrl from 'skulpt/dist/skulpt.min.js?url';
import skulptLibUrl from 'skulpt/dist/skulpt-stdlib.js?url';
import sqlUrl from 'sql.js/dist/sql-wasm.js?url';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import { workerSource } from './runnerSource.js';
import { judge } from './judge.js';
import { databases } from '../content/databases.js';

const abs = (u) => new URL(u, window.location.href).href;
let workerUrl;
const workers = {};

function spawn(lang) {
  workerUrl ||= URL.createObjectURL(new Blob([workerSource], { type: 'text/javascript' }));
  const w = new Worker(workerUrl);
  w.postMessage({ setup: lang, urls: { skulpt: abs(skulptUrl), lib: abs(skulptLibUrl), sql: abs(sqlUrl), wasm: abs(wasmUrl) } });
  return w;
}

// Devuelve { out, error, results, tables }
function execute(lang, code, calls = [], db) {
  return new Promise((resolve) => {
    const w = (workers[lang] ||= spawn(lang));
    const stop = () => { w.terminate(); if (workers[lang] === w) delete workers[lang]; };
    let timer;
    const done = (r) => { clearTimeout(timer); w.onmessage = null; w.onerror = null; resolve(r); };
    // La primera vez hay que descargar el lenguaje; el límite corto empieza cuando ya está listo.
    timer = setTimeout(() => { stop(); done({ out: '', error: 'No se pudo cargar el lenguaje. Revisa tu conexión e inténtalo otra vez.' }); }, 25000);
    w.onmessage = ({ data }) => {
      if (data.ready) {
        clearTimeout(timer);
        timer = setTimeout(() => { stop(); done({ out: '', error: 'Tu código tardó demasiado. ¿Hay un bucle que nunca termina?' }); }, 5000);
      } else done(data);
    };
    w.onerror = () => { stop(); done({ out: '', error: 'No se pudo ejecutar el código. Inténtalo otra vez.' }); };
    w.postMessage({ lang, code, calls, db });
  });
}

// Solo ejecuta (botón «Ejecutar» del taller)
export const run = (lang, code, db = 'tienda') => execute(lang, code, [], databases[db]);
// Ejecuta y compara con lo que pide el reto
export const check = (item, code) => judge(item, code, (c, calls) => execute(item.lang, c, calls, databases[item.db || 'tienda']));
