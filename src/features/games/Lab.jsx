import { useState } from 'react';
import Editor from '../../components/challenges/Editor';
import { Output, Preview } from '../../components/challenges/CodeQuestion';

const LANGS = {
  python: ['Python', 'nombre = "Punch"\nfor i in range(3):\n    print(f"Hola {nombre}, vuelta {i + 1}")\n'],
  js: ['JavaScript', 'const frutas = ["mango", "pera", "uva"];\nfrutas.forEach((f, i) => {\n  console.log(`${i + 1}. ${f}`);\n});\n'],
  html: ['HTML y CSS', '<style>\n  h1 { color: #1cb0f6; font-family: sans-serif; }\n</style>\n<h1>Mi página</h1>\n<p>Cambia lo que quieras.</p>\n'],
  sql: ['SQL', 'SELECT nombre, precio\nFROM productos\nORDER BY precio DESC;\n']
};
const START = { javascript: 'js', web: 'html', sql: 'sql' };
const key = (lang) => `repaso-go-taller-${lang}`;
const saved = (lang) => { try { return localStorage.getItem(key(lang)) ?? LANGS[lang][1]; } catch { return LANGS[lang][1]; } };

// Espacio libre para probar ideas. Lo escrito se guarda en este dispositivo.
export default function Lab({ course }) {
  const [lang, setLang] = useState(START[course.id] || 'python');
  const [code, setCode] = useState(() => saved(lang));
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const open = (l) => { setLang(l); setCode(saved(l)); setResult(null); };
  const write = (text) => { setCode(text); try { localStorage.setItem(key(lang), text); } catch { /* sin almacenamiento */ } };
  async function start() {
    if (busy || lang === 'html') return;
    setBusy(true);
    const r = await (await import('../../lib/runner')).run(lang, code);
    setBusy(false);
    setResult(r);
  }
  return <div className="lab">
    <div className="lang-tabs" role="group" aria-label="Lenguaje">{Object.entries(LANGS).map(([id, [name]]) => <button type="button" key={id} aria-pressed={lang === id} disabled={busy} className={lang === id ? 'is-active' : ''} onClick={() => open(id)}>{name}</button>)}</div>
    {lang === 'sql' && <p className="teach-tip">Tablas: productos (id, nombre, categoria, precio, stock), clientes (id, nombre, ciudad), ventas (id, cliente_id, producto_id, cantidad).</p>}
    <div className="code-cols">
      <div>
        <Editor key={lang} lang={lang} value={code} onChange={write} onRun={start} rows={12} />
        <div className="lab-tools">
          {lang !== 'html' && <button type="button" className="btn" onClick={start} disabled={busy || !code.trim()}>{busy ? 'Ejecutando…' : 'Ejecutar'}</button>}
          <button type="button" className="btn btn-outline is-muted" onClick={() => { write(LANGS[lang][1]); setResult(null); }}>Volver al ejemplo</button>
        </div>
      </div>
      <div className="code-side">{lang === 'html' ? <Preview html={code} /> : <Output result={result} busy={busy} />}</div>
    </div>
  </div>;
}
