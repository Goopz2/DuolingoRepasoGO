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
  if (!result) return <div className="console is-empty">Toca «Ejecutar» y aquí verás lo que hace tu código.</div>;
  return <div className={`console ${result.error ? 'is-error' : ''}`} role="status">
    {result.out && <pre>{result.out}</pre>}
    {result.tables?.map((t, i) => <Table key={i} {...t} />)}
    {result.error && <pre>{result.error}</pre>}
    {!result.out && !result.error && !result.tables?.length && <p>El código corrió, pero no mostró nada.</p>}
  </div>;
}

const FILES = { python: 'main.py', js: 'script.js', html: 'index.html', sql: 'consulta.sql' };
const TOUR_KEY = 'repaso-go-lab-tour';
const TOUR = ['Lee aquí la lección corta y lo que te pide el reto.', 'Escribe tu código aquí. Puedes cambiarlo todas las veces que quieras.', 'Toca «Ejecutar». Si todos los casos de prueba salen en verde, ¡lo lograste!'];

// Pistas que se destapan de a una: primero cómo empieza la línea que falta, luego la línea entera.
function hintsFor(item) {
  const own = [item.hint].flat().filter(Boolean);
  const start = new Set(String(item.start || '').split('\n').map((l) => l.trim()).filter(Boolean));
  const missing = String(item.sol).split('\n').map((l) => l.trim()).find((l) => l && !start.has(l));
  if (!missing) return own;
  const first = missing.match(/^[^\s(]+/)?.[0] || missing;
  // Si ya hay una línea que empieza igual, no falta nada: hay que cambiar esa.
  const edit = first !== missing && [...start].some((l) => l.startsWith(first));
  const nudge = edit ? `No necesitas una línea nueva: cambia la que empieza con \`${first}\`.` : first !== missing ? `Una línea que te falta empieza con \`${first}\`.` : null;
  return [...own, nudge, `${edit ? 'Debe quedar así' : 'Escribe esta línea'}: \`${missing}\``].filter(Boolean);
}

// Lo que se espera, visible desde el principio (como los casos de prueba de Coddy).
function goals(item, result) {
  const got = (i) => result?.checks?.[i];
  const list = (item.must || []).map(([, hint]) => ({ kind: 'must', text: hint, state: result ? (result.hint === hint ? 'bad' : 'good') : 'wait' }));
  if (result?.hint && !list.some((g) => g.state === 'bad')) list.push({ kind: 'must', text: result.hint, state: 'bad' });
  if (item.dom) item.dom.forEach((c, i) => list.push({ kind: 'dom', text: c.label, state: got(i) ? (got(i).ok ? 'good' : 'bad') : 'wait' }));
  (item.tests || []).forEach(([call, want], i) => list.push({ kind: 'test', call, want: String(want), got: got(i)?.got, state: got(i) ? (got(i).ok ? 'good' : 'bad') : 'wait' }));
  if (item.out != null) { const c = got((item.tests || []).length); list.push({ kind: 'out', want: item.out, got: c?.got, state: c ? (c.ok ? 'good' : 'bad') : 'wait' }); }
  return list;
}

function Goal({ g, n }) {
  const mark = <span className={`goal-mark is-${g.state}`}>{g.state === 'wait' ? n : <Icon name={g.state === 'good' ? 'check' : 'close'} size={16} />}</span>;
  if (g.kind === 'test') {
    return <li className={`goal is-${g.state}`}>{mark}<div>
      <span className="goal-row"><span className="goal-label">Entrada</span><code>{g.call}</code></span>
      <span className="goal-row"><span className="goal-label">Debe dar</span><code>{g.want}</code></span>
      {g.state === 'bad' && <span className="goal-row is-got"><span className="goal-label">Dio</span><code>{g.got || 'nada'}</code></span>}
    </div></li>;
  }
  if (g.kind === 'out') {
    return <li className={`goal is-${g.state}`}>{mark}<div>
      <span className="goal-label">La consola debe mostrar</span>
      <pre className="goal-pre">{g.want}</pre>
      {g.state === 'bad' && <><span className="goal-label">Mostró</span><pre className="goal-pre is-got">{g.got || '(nada)'}</pre></>}
    </div></li>;
  }
  return <li className={`goal is-${g.state}`}>{mark}<span><Rich links={false}>{g.text}</Rich></span></li>;
}

// Lección guiada al estilo Coddy: la explicación a un lado, el editor al otro y los casos de prueba a la vista.
export default function CodeQuestion({ item, onDone, ok, links }) {
  const [code, setCode] = useState(item.start);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [runs, setRuns] = useState(0);
  const [hintsShown, setHintsShown] = useState(0);
  const [expected, setExpected] = useState(null);
  const [tour, setTour] = useState(() => { try { return localStorage.getItem(TOUR_KEY) ? -1 : 0; } catch { return -1; } });
  const frame = useRef(null);
  const alive = useRef(true);
  const html = item.lang === 'html';
  const ended = ok != null;
  const lesson = item.lesson;
  const hints = hintsFor(item);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);

  // En SQL se muestra desde el principio la tabla que debe devolver la consulta.
  useEffect(() => {
    if (item.lang !== 'sql') return;
    import('../../lib/runner').then(({ run }) => run('sql', item.sol, item.db || 'tienda')).then((r) => { if (alive.current && r.tables?.length) setExpected(r.tables); });
  }, [item]);

  function nextTour() {
    setTour((t) => {
      if (t >= TOUR.length - 1) { try { localStorage.setItem(TOUR_KEY, '1'); } catch { /* sin almacenamiento */ } return -1; }
      return t + 1;
    });
  }
  const tip = (step) => tour === step && <div className="lab-tip" role="dialog" aria-label="Cómo funciona">
    <p>{TOUR[step]}</p>
    <div className="lab-tip-foot">
      <button type="button" className="inline-link" onClick={() => { setTour(TOUR.length - 1); nextTour(); }}>Saltar</button>
      <button type="button" className="btn btn-sm" onClick={nextTour}>{step === TOUR.length - 1 ? 'Entendido' : `Siguiente (${step + 1}/${TOUR.length})`}</button>
    </div>
  </div>;

  async function test() {
    if (busy || ended) return;
    setBusy(true);
    const r = html ? checkDom(item, code, frame.current?.contentDocument) : await (await import('../../lib/runner')).check(item, code);
    if (!alive.current) return;
    setBusy(false);
    setResult(r);
    setRuns((n) => n + 1);
    if (r.ok) onDone(true);
  }

  const list = goals(item, result);
  const passed = list.filter((g) => g.state === 'good').length;
  const stuck = runs >= 2 && !result?.ok;

  return <div className="lab">
    <section className={`lab-lesson ${tour === 0 ? 'is-tour' : ''}`}>
      {tip(0)}
      {lesson ? <>
        <span className="study-tag">Lección</span>
        <h1 className="challenge-title">{lesson.t}</h1>
        {[lesson.b].flat().map((p, i) => <p key={i} className="lab-text"><Rich links={links}>{p}</Rich></p>)}
        {lesson.code && <Code lang={lesson.lang || item.lang}>{lesson.code}</Code>}
        {lesson.steps && <ol className="worked">{lesson.steps.map((s, i) => <li key={i}><Rich links={links}>{s}</Rich></li>)}</ol>}
      </> : <span className="study-tag is-challenge">Reto</span>}

      <div className="lab-task">
        <h2><Icon name="target" size={22} /> Tu reto</h2>
        <p><Rich links={links}>{item.q}</Rich></p>
      </div>

      {item.recall && <details className="lab-recall">
        <summary>Repasa la explicación: {item.recall.t}</summary>
        {[item.recall.b].flat().map((p, i) => <p key={i}><Rich links={false}>{p}</Rich></p>)}
        {item.recall.code && <Code lang={item.recall.lang || item.lang}>{item.recall.code}</Code>}
      </details>}

      {!ended && hints.length > 0 && <div className="lab-hints">
        {hints.slice(0, hintsShown).map((h, i) => <p key={i} className="lab-hint"><Icon name="spark" size={18} /><span><Rich links={false}>{h}</Rich></span></p>)}
        {hintsShown < hints.length && <button type="button" className={`btn btn-outline btn-sm ${stuck ? 'is-nudge' : ''}`} onClick={() => setHintsShown((n) => n + 1)}>
          <Icon name="spark" size={18} /> {hintsShown ? 'Otra pista' : '¿Te trabaste? Pide una pista'}
        </button>}
      </div>}
    </section>

    <section className="lab-code">
      <div className={`lab-editor ${tour === 1 ? 'is-tour' : ''}`}>
        {tip(1)}
        <div className="lab-editor-head">
          <span className="lab-file"><Icon name="file" size={16} /> {FILES[item.lang]}</span>
          {!ended && code !== item.start && <button type="button" className="inline-link" onClick={() => { setCode(item.start); setResult(null); }}><Icon name="reset" size={16} /> Reiniciar</button>}
        </div>
        <Editor lang={item.lang} value={code} onChange={setCode} onRun={test} disabled={ended} />
      </div>

      <div className={`lab-run ${tour === 2 ? 'is-tour' : ''}`}>
        {tip(2)}
        {!ended && <button type="button" className="btn btn-secondary btn-wide" onClick={test} disabled={busy || !code.trim()}>
          <Icon name="play" size={20} /> {busy ? 'Ejecutando…' : html ? 'Revisar mi página' : 'Ejecutar'}
        </button>}
        {html ? <><p className="lab-out-label">Vista previa</p><Preview html={code} frame={frame} /></> : <><p className="lab-out-label">Consola</p><Output result={result} busy={busy} /></>}
      </div>

      <div className="lab-goals">
        {list.length > 0 && <>
          <p className="lab-out-label">Casos de prueba {result && <b>{passed}/{list.length}</b>}</p>
          <ol className="goals">{list.map((g, i) => <Goal key={i} g={g} n={i + 1} />)}</ol>
        </>}
        {expected && <><p className="lab-out-label">Tu consulta debe devolver</p>{expected.map((t, i) => <Table key={i} {...t} />)}</>}
      </div>

      {ok === false && <div className="lab-solution"><p className="solution-label">Una solución posible</p><Code lang={item.lang} label={false}>{item.sol}</Code></div>}
    </section>
  </div>;
}
