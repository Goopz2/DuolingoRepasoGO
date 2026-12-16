import { useCallback, useEffect, useMemo, useState } from 'react';
import Icon from '../../components/Icon';
import { countLessons, normalizeCourseData } from '../../lib/courseSchema';
import { classError, classesApi, joinLink } from '../../lib/classes';
import { STATUS, answerText, studentsCsv, summarize } from '../../lib/classReport';
import CourseEditor from './CourseEditor';

const TABS = [['summary', 'Resumen'], ['students', 'Alumnos'], ['content', 'Preguntas'], ['settings', 'Ajustes']];
const ago = new Intl.RelativeTimeFormat('es', { numeric: 'auto' });
function when(iso) {
  if (!iso) return 'Sin actividad';
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  return days < 1 ? 'Hoy' : ago.format(-days, 'day').replace(/^./, (c) => c.toUpperCase());
}
const tone = (p) => (p == null ? 'mute' : p < 60 ? 'bad' : p < 75 ? 'warn' : 'good');

export default function ClassDetail({ classId, onBack }) {
  const [info, setInfo] = useState(null);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');
  const [tab, setTab] = useState(null);
  const [dirty, setDirty] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      const [c, r] = await Promise.all([classesApi.get(classId), classesApi.report(classId)]);
      setInfo({ ...c, data: normalizeCourseData(c.data) });
      setReport(r);
      setTab((t) => t || (c.published ? 'summary' : 'content'));
    } catch (e) {
      setError(classError(e));
    }
  }, [classId]);
  useEffect(() => { load(); }, [load]);

  const sum = useMemo(() => (info && report ? summarize(report, info.data) : null), [info, report]);
  const leave = (fn) => {
    if (dirty && !window.confirm('Tienes cambios sin guardar. ¿Salir sin guardarlos?')) return;
    setDirty(false);
    fn();
  };

  async function change(changes) {
    await classesApi.update(classId, changes);
    setInfo((c) => ({ ...c, ...changes }));
  }

  if (!sum) return <main className="teacher-main">
    <button className="back-link" onClick={onBack}><Icon name="chevronLeft" size={20} /> Tus salones</button>
    {error
      ? <div className="alert error">{error} <button className="inline-link" onClick={load}>Reintentar</button></div>
      : <p className="teacher-wait" role="status">Cargando el salón…</p>}
  </main>;

  return <main className="teacher-main">
    <button className="back-link" onClick={() => leave(onBack)}><Icon name="chevronLeft" size={20} /> Tus salones</button>
    <div className="teacher-title">
      <div>
        <h1>{info.name}</h1>
        <p>{info.data.modules.length} temas, {sum.students.length} {sum.students.length === 1 ? 'alumno' : 'alumnos'}</p>
      </div>
      {info.published ? <ShareCode code={info.code} name={info.name} /> : <Publish onPublish={() => change({ published: true })} disabled={dirty} />}
    </div>

    <div className="tabs" role="tablist" aria-label="Secciones del salón">
      {TABS.map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} onClick={() => tab !== id && leave(() => setTab(id))}>{label}</button>)}
    </div>

    {tab === 'summary' && <Summary sum={sum} published={info.published} onRefresh={load} />}
    {tab === 'students' && <Students sum={sum} total={countLessons(info.data)} name={info.name} onRemove={async (s) => { await classesApi.removeMember(classId, s.id); await load(); }} />}
    {tab === 'content' && <CourseEditor data={info.data} draft={!info.published} onDirty={setDirty} onSave={(data) => change({ data })} />}
    {tab === 'settings' && <Settings info={info} onChange={change} onDelete={async () => { await classesApi.remove(classId); onBack(); }} />}
  </main>;
}

function ShareCode({ code, name }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const text = `Únete a «${name}» en Repaso GO con el código ${code}: ${joinLink(code)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copia la invitación:', text);
    }
  }
  return <div className="share">
    <span>Código para entrar</span>
    <b>{code}</b>
    <button className="btn btn-sm" onClick={share}>{copied ? 'Invitación copiada' : 'Copiar invitación'}</button>
  </div>;
}

function Publish({ onPublish, disabled }) {
  const [state, setState] = useState('');
  function open() {
    setState('busy');
    onPublish().catch((e) => setState(classError(e)));
  }
  return <div className="share is-draft">
    <span>Salón cerrado: tus alumnos no pueden entrar</span>
    <button className="btn" disabled={disabled || state === 'busy'} onClick={open}>Abrir el salón</button>
    {disabled && <small>Guarda tus cambios primero.</small>}
    {state && state !== 'busy' && <small className="bad">{state}</small>}
  </div>;
}

function Summary({ sum, published, onRefresh }) {
  if (!sum.answers) return <section className="panel-empty">
    <h2>Todavía no hay respuestas</h2>
    <p>{published ? 'Comparte el código. Cuando tus alumnos practiquen, aquí verás qué temas les cuestan.' : 'Revisa las preguntas y abre el salón para que tus alumnos puedan entrar.'}</p>
    <button className="btn btn-outline" onClick={onRefresh}>Actualizar</button>
  </section>;
  const support = sum.students.filter((s) => s.status === 'support');
  const focus = sum.weakest[0];
  return <div className="summary">
    {focus && focus.accuracy < 75 && <section className="focus">
      <h2>Refuerza «{focus.title}»</h2>
      <p>Es el tema con menos aciertos del grupo: {focus.accuracy}% en {focus.answers} respuestas.</p>
    </section>}

    <dl className="figures">
      <div><dt>Aciertos del grupo</dt><dd>{sum.accuracy}%</dd></div>
      <div><dt>Practicaron esta semana</dt><dd>{sum.activeWeek} <small>de {sum.students.length}</small></dd></div>
      <div><dt>Respuestas</dt><dd>{sum.answers.toLocaleString('es')}</dd></div>
    </dl>

    <section className="panel">
      <h2>Aciertos por tema</h2>
      <ul className="bars">
        {sum.modules.map((m) => <li key={m.id}>
          <span>{m.title}</span>
          <b>{m.accuracy == null ? 'Sin datos' : `${m.accuracy}%`}</b>
          <div className={`progress sm tone-${tone(m.accuracy)} ${m.accuracy ? '' : 'is-empty'}`}><i style={{ width: `${m.accuracy || 0}%` }} /></div>
        </li>)}
      </ul>
    </section>

    <section className="panel">
      <h2>Preguntas más falladas</h2>
      {sum.questions.length ? <ol className="hard">
        {sum.questions.slice(0, 6).map((q) => <li key={q.id}>
          <b>{q.failed}%</b>
          <div>
            <p>{q.item.scenario ? `${q.item.scenario} ` : ''}{q.item.q}</p>
            <small>Respuesta: {answerText(q.item)}</small>
            <small>Fallada {q.answers - q.correct} de {q.answers} veces</small>
          </div>
        </li>)}
      </ol> : <p className="note">Aparecerán cuando una pregunta tenga al menos 3 respuestas y algún fallo.</p>}
    </section>

    {support.length > 0 && <section className="panel">
      <h2>Alumnos que necesitan apoyo</h2>
      <p className="note">Menos de 60% de aciertos con 10 respuestas o más.</p>
      <ul className="names">{support.map((s) => <li key={s.id}>{s.name} <b>{s.accuracy}%</b></li>)}</ul>
    </section>}
  </div>;
}

function Students({ sum, total, name, onRemove }) {
  const [error, setError] = useState('');
  function download() {
    const url = URL.createObjectURL(new Blob([studentsCsv(sum.students, total)], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `${name.replace(/[\\/:*?"<>|]+/g, ' ').trim()}.csv` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function remove(s) {
    if (!window.confirm(`¿Quitar a ${s.name}? También se borran sus respuestas en este salón.`)) return;
    try { await onRemove(s); } catch (e) { setError(classError(e)); }
  }
  if (!sum.students.length) return <section className="panel-empty">
    <h2>Nadie se ha unido todavía</h2>
    <p>Comparte la invitación para que tus alumnos entren con el código.</p>
  </section>;
  return <section className="panel">
    <div className="panel-head"><h2>Alumnos</h2><button className="btn btn-outline btn-sm" onClick={download}>Descargar lista (CSV)</button></div>
    {error && <p className="alert error">{error}</p>}
    <div className="table-wrap"><table className="students">
      <thead><tr><th>Alumno</th><th>Estado</th><th className="num">Lecciones</th><th className="num">Aciertos</th><th>Última práctica</th><th><span className="sr-only">Acciones</span></th></tr></thead>
      <tbody>{sum.students.map((s) => <tr key={s.id}>
        <th scope="row">{s.name}</th>
        <td className="state"><span className={`chip ${STATUS[s.status].tone}`}>{STATUS[s.status].label}</span></td>
        <td className="num" data-label="Lecciones">{s.lessons} de {total}</td>
        <td className="num" data-label="Aciertos">{s.accuracy == null ? '—' : `${s.accuracy}%`}</td>
        <td data-label="Última práctica">{when(s.lastAt)}</td>
        <td className="act"><button className="icon-btn" aria-label={`Quitar a ${s.name}`} onClick={() => remove(s)}><Icon name="trash" size={18} /></button></td>
      </tr>)}</tbody>
    </table></div>
  </section>;
}

function Settings({ info, onChange, onDelete }) {
  const [name, setName] = useState(info.name);
  const [teacher, setTeacher] = useState(info.teacher_name);
  const [message, setMessage] = useState(null);
  async function run(fn, ok) {
    setMessage(null);
    try {
      await fn();
      if (ok) setMessage({ type: 'success', text: ok });
    } catch (e) {
      setMessage({ type: 'error', text: classError(e) });
    }
  }
  function remove() {
    if (window.confirm(`¿Eliminar «${info.name}» y todas sus respuestas? No se puede deshacer.`)) run(onDelete);
  }
  return <section className="panel settings">
    <form onSubmit={(e) => { e.preventDefault(); run(() => onChange({ name: name.trim(), teacher_name: teacher.trim() }), 'Cambios guardados.'); }}>
      <label className="field"><span>Nombre del salón</span><input value={name} maxLength={60} onChange={(e) => setName(e.target.value)} /></label>
      <label className="field"><span>Tu nombre</span><input value={teacher} maxLength={60} onChange={(e) => setTeacher(e.target.value)} /></label>
      <button className="btn" disabled={name.trim().length < 2 || teacher.trim().length < 2}>Guardar</button>
    </form>
    {message && <p className={`alert ${message.type}`} role="status">{message.text}</p>}
    <div className="settings-row">
      <div><b>{info.published ? 'Salón abierto' : 'Salón cerrado'}</b><p>{info.published ? 'Si lo cierras, tus alumnos dejan de verlo. Sus respuestas se conservan.' : 'Ábrelo para que tus alumnos puedan entrar.'}</p></div>
      <button className="btn btn-outline btn-sm" onClick={() => run(() => onChange({ published: !info.published }))}>{info.published ? 'Cerrar' : 'Abrir'}</button>
    </div>
    <div className="settings-row">
      <div><b>Eliminar salón</b><p>Borra el salón, su lista de alumnos y todas las respuestas. No se puede deshacer.</p></div>
      <button className="btn btn-danger btn-sm" onClick={remove}>Eliminar</button>
    </div>
  </section>;
}
