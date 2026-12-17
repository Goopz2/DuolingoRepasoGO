import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon';
import Rich, { Code } from '../Rich';
import Editor from './Editor';
import { checkDom } from '../../lib/domCheck';

export function Table({ columns, values }) {
  return <div className="sql-table"><table><thead><tr>{columns.map((c, i) => <th key={i}>{c}</th>)}</tr></thead><tbody>{values.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j}>{v === null ? 'NULL' : String(v)}</td>)}</tr>)}</tbody></table></div>;
}
// Sin allow-scripts: lo que escriba el estudiante se ve, pero no puede ejecutar nada en la app.
export const Preview = ({ html, frame, onLoad }) => <iframe ref={frame} className="preview-frame" title="Vista previa" sandbox="allow-same-origin" srcDoc={html} onLoad={onLoad} />;

export function Output({ result, busy }) {
  if (busy) return <div className="console is-busy" role="status">Ejecutando…</div>;
  if (!result) return <div className="console is-empty">Aquí verás lo que hace tu código.</div>;
  return <div className={`console ${result.error ? 'is-error' : ''}`} role="status">
    {result.out && <pre>{result.out}</pre>}
    {result.tables?.map((t, i) => <Table key={i} {...t} />)}
    {result.error && <pre>{result.error}</pre>}
    {!result.out && !result.error && !result.tables?.length && <p>El código corrió, pero no mostró nada.</p>}
  </div>;
}

// Escribir código de verdad. Se puede probar las veces que haga falta sin perder vidas.
export default function CodeQuestion({ item, onDone, ok, links }) {
  const [code, setCode] = useState(item.start);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const frame = useRef(null);
  const alive = useRef(true);
  const html = item.lang === 'html';
  const ended = ok != null;
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);

  async function test() {
    if (busy || ended) return;
    setBusy(true);
    const r = html ? checkDom(item, code, frame.current?.contentDocument) : await (await import('../../lib/runner')).check(item, code);
    if (!alive.current) return;
    setBusy(false);
    setResult(r);
    if (r.ok) onDone(true);
  }
  const failed = result && !result.ok && !ended;
  return <div className="code-task">
    <div className="code-brief">
      <h1 className="challenge-title">Escribe el código</h1>
      <p><Rich links={links}>{item.q}</Rich></p>
    </div>
    <div className="code-cols">
      <div>
        <Editor lang={item.lang} value={code} onChange={setCode} onRun={test} disabled={ended} />
        {!ended && <button type="button" className="btn btn-secondary btn-wide" onClick={test} disabled={busy || !code.trim()}>{busy ? 'Revisando…' : html ? 'Revisar' : 'Ejecutar y revisar'}</button>}
      </div>
      <div className="code-side">
        {html ? <Preview html={code} frame={frame} /> : <Output result={result} busy={busy} />}
        {failed && <ul className="checks">
          {result.hint && <li className="bad"><Icon name="info" size={20} /><span><Rich links={false}>{result.hint}</Rich></span></li>}
          {result.checks?.map((c, i) => <li key={i} className={c.ok ? 'good' : 'bad'}><Icon name={c.ok ? 'check' : 'close'} size={20} /><span>{c.label ? c.label : <>{c.call ? <code>{c.call}</code> : 'La salida'} {c.ok ? 'está bien' : <>debía dar <code>{c.want}</code> y dio <code>{c.got || 'nada'}</code></>}</>}</span></li>)}
        </ul>}
        {ok === false && <><p className="solution-label">Una solución posible</p><Code lang={item.lang} label={false}>{item.sol}</Code></>}
      </div>
    </div>
  </div>;
}
