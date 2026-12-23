import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Brand from '../../components/Brand';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import { examError, examLink, examsApi as sharedApi, fmtScore, gradeOf, gradesCsv, isAuto, isTyped, itemsOf, markOf, templateOf } from '../../lib/exams';
import ExamPic, { ExamScene } from './ExamPic';
import MathArt from './ExamMath';
import '../../styles/exams.css';

// Panel del aporte para el profesor, pensado para quien no usa mucho la computadora:
// 1) el enlace para los alumnos, 2) la lista con la nota de cada uno, 3) calificar tocando «Bien» o «Mal».
// `api`, `tools` y `exitLabel` los usa el creador de aportes (features/aportes), que comparte esta pantalla.
export default function ExamPanel({ examId, onExit, api: examsApi = sharedApi, tools, exitLabel = 'Volver al inicio' }) {
  const [exam, setExam] = useState(null);
  const [subs, setSubs] = useState(null);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(null); // alumno que se está calificando

  const load = useCallback(async () => {
    try {
      const [e, s] = await Promise.all([examsApi.get(examId), examsApi.submissions(examId)]);
      setExam(e);
      setSubs(s);
      setError('');
    } catch (e) {
      setError(examError(e));
    }
  }, [examId, examsApi]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { document.title = 'Calificar aporte · Repaso GO'; }, []);
  // Mientras la lista está abierta, se actualiza sola para ver a los que van enviando.
  useEffect(() => {
    if (open) return undefined;
    const id = setInterval(load, 30_000);
    window.addEventListener('focus', load);
    return () => { clearInterval(id); window.removeEventListener('focus', load); };
  }, [open, load]);

  const template = templateOf(exam);
  const sorted = useMemo(() => [...(subs || [])].sort((a, b) => a.student_name.localeCompare(b.student_name, 'es')), [subs]);
  const current = sorted.find((s) => s.id === open);
  const replace = (sub) => setSubs((list) => list.map((s) => (s.id === sub.id ? sub : s)));

  let body;
  if (error && !exam) body = <div className="alert error">{error} <button className="inline-link" onClick={load}>Reintentar</button></div>;
  else if (!exam || !subs) body = <p className="teacher-wait" role="status">Abriendo el aporte…</p>;
  else if (!template) body = <div className="alert error">Este aporte no se puede abrir en esta versión. Actualiza la página.</div>;
  else if (current) {
    const i = sorted.indexOf(current);
    body = <Grade key={current.id} examsApi={examsApi} template={template} sub={current} onSaved={replace} onBack={() => setOpen(null)}
      prev={sorted[i - 1]} next={sorted[i + 1]} onOpen={(s) => { setOpen(s.id); window.scrollTo({ top: 0 }); }}
      onReset={async () => { await examsApi.removeSubmission(current.id); setSubs((l) => l.filter((s) => s.id !== current.id)); setOpen(null); }} />;
  } else body = <List exam={exam} template={template} subs={sorted} error={error} onRefresh={load} onOpen={(s) => { setOpen(s.id); window.scrollTo({ top: 0 }); }}
    onToggle={async () => { await examsApi.setOpen(exam.id, !exam.open); setExam({ ...exam, open: !exam.open }); }} tools={tools?.(exam, sorted)} />;

  return <div className="app teacher">
    <header className="site-head">
      <div className="site-head-inner">
        <Brand />
        <button className="btn btn-outline btn-sm" onClick={onExit}>{exitLabel}</button>
      </div>
    </header>
    <main className="teacher-main exam-panel">{body}</main>
  </div>;
}

// ---------- 1 y 2: enlace y lista de alumnos ----------
function List({ exam, template, subs, error, onRefresh, onOpen, onToggle, tools }) {
  const grades = subs.map((s) => ({ s, g: gradeOf(template, s) }));
  const pending = subs.filter((s) => !s.reviewed).length;
  const avg = grades.length ? grades.reduce((a, x) => a + x.g.score, 0) / grades.length : null;

  function download() {
    const blob = new Blob([gradesCsv(template, exam, subs)], { type: 'text/csv;charset=utf-8' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `Notas - ${exam.title}.csv` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  return <>
    <div className="teacher-title">
      <div>
        <h1>{exam.title}</h1>
        <p>{template.grade}{exam.teacher_label ? ` · ${exam.teacher_label}` : ''}</p>
      </div>
    </div>

    <section className="exam-step">
      <h2><span>1</span> Envía este enlace a tus alumnos</h2>
      <Share exam={exam} />
      <div className={`exam-state ${exam.open ? 'is-open' : 'is-closed'}`}>
        <span><b>{exam.open ? 'Abierto:' : 'Cerrado:'}</b> {exam.open ? 'los alumnos pueden responder.' : 'ya no se reciben respuestas.'}</span>
        <button className="btn btn-outline btn-sm" onClick={() => {
          if (!exam.open || window.confirm('¿Cerrar el aporte? Los alumnos que no lo enviaron ya no podrán responder.')) onToggle();
        }}>{exam.open ? 'Cerrar el aporte' : 'Volver a abrir'}</button>
      </div>
    </section>

    <section className="exam-step">
      <h2><span>2</span> Mira las notas</h2>
      <p className="exam-small">La app califica sola cada aporte apenas llega. Si quieres, entra a revisarlo y cambia lo que no te parezca.</p>
      {error && <div className="alert error">{error}</div>}
      <div className="exam-stats">
        <div><b>{subs.length}</b><span>{subs.length === 1 ? 'alumno envió' : 'alumnos enviaron'}</span></div>
        <div className={pending ? 'is-warn' : ''}><b>{pending}</b><span>sin revisar</span></div>
        <div><b>{avg == null ? '—' : fmtScore(Math.round(avg * 10) / 10)}</b><span>promedio de notas</span></div>
      </div>

      {subs.length === 0
        ? <div className="exam-empty"><Mascot clip="study" /><p>Todavía nadie ha enviado el aporte. Cuando tus alumnos lo envíen, aparecerán aquí solos.</p></div>
        : <ol className="exam-list">
          {grades.map(({ s, g }, n) => <li key={s.id}>
            <button onClick={() => onOpen(s)}>
              <span className="exam-num">{n + 1}</span>
              <span className="exam-list-name"><b>{s.student_name}</b><small>Envió {when(s.created_at)}</small></span>
              <span className="exam-list-grade">
                <span className="exam-chip is-done">Nota {fmtScore(g.score)} / {g.total}</span>
                <small className={s.reviewed ? 'is-ok' : ''}>{s.reviewed ? '✓ Revisado' : 'Calificado por la app'}</small>
              </span>
              <span className="exam-go">Revisar <Icon name="chevronRight" size={18} /></span>
            </button>
          </li>)}
        </ol>}

      <div className="exam-tools">
        <button className="btn btn-outline" onClick={onRefresh}>Actualizar la lista</button>
        {subs.length > 0 && <button className="btn btn-secondary" onClick={download}>Descargar notas (Excel)</button>}
      </div>
    </section>
    {tools}
  </>;
}

function Share({ exam }) {
  const link = examLink(exam.code);
  const [copied, setCopied] = useState(false);
  const text = `Hola, este es el aporte de ${exam.title}. Entra aquí, escribe tu nombre completo y respóndelo (solo tienes un intento): ${link}`;
  async function copy() {
    try { await navigator.clipboard.writeText(link); } catch { window.prompt('Copia este enlace:', link); }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }
  return <div className="exam-share">
    <div className="exam-link" aria-label="Enlace del aporte">{link}</div>
    <div className="exam-share-actions">
      <button className="btn" onClick={copy}>{copied ? '¡Enlace copiado!' : 'Copiar enlace'}</button>
      <a className="btn btn-secondary" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Enviar por WhatsApp</a>
    </div>
    <p className="exam-small">Cada alumno escribe su nombre completo y responde <b>una sola vez</b>.</p>
  </div>;
}

const timeFmt = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' });
function when(iso) {
  const d = new Date(iso);
  const today = new Date().toDateString() === d.toDateString();
  return today ? `hoy a las ${d.toLocaleTimeString('es', { hour: 'numeric', minute: '2-digit' })}` : `el ${timeFmt.format(d)}`;
}

// ---------- 3: calificar a un alumno ----------
function Grade({ examsApi, template, sub, onSaved, onBack, prev, next, onOpen, onReset }) {
  const [marks, setMarks] = useState(sub.marks || {});
  const [saving, setSaving] = useState('');
  const view = { ...sub, marks };
  const g = gradeOf(template, view);
  const timer = useRef(null);
  const latest = useRef(marks); // toques seguidos antes de que React vuelva a dibujar

  const [reviewed, setReviewed] = useState(Boolean(sub.reviewed));

  // Cualquier cambio de la profe cuenta como revisado. `changes` vacío = «Ya lo revisé».
  function setMark(changes) {
    const nextMarks = { ...latest.current, ...changes };
    latest.current = nextMarks;
    setMarks(nextMarks);
    setReviewed(true);
    const grade = gradeOf(template, { ...sub, marks: nextMarks });
    const row = { ...sub, marks: nextMarks, score: grade.score, reviewed: true };
    onSaved(row);
    setSaving('Guardando…');
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      try {
        await examsApi.grade(sub.id, { marks: nextMarks, score: grade.score, reviewed: true });
        setSaving('Guardado');
      } catch (e) {
        setSaving(`No se guardó: ${examError(e)}`);
      }
    }, 500);
  }
  useEffect(() => () => clearTimeout(timer.current), []);

  return <>
    <button className="back-link" onClick={onBack}><Icon name="chevronLeft" size={20} /> Volver a la lista</button>
    <div className="exam-grade-head">
      <div>
        <h1>{sub.student_name}</h1>
        <p>Envió el aporte {when(sub.created_at)}</p>
      </div>
    </div>

    <div className="exam-score is-done" role="status">
      <span className="exam-score-num">Nota: <b>{fmtScore(g.score)}</b> / {g.total}</span>
      <span>{reviewed ? '✓ Ya revisaste este aporte.' : 'La app ya lo calificó sola. Revísalo si quieres.'}</span>
      {saving && <small>{saving}</small>}
      {!reviewed && <button className="btn btn-sm exam-reviewed" onClick={() => setMark({})}>✓ Ya lo revisé, está bien</button>}
    </div>
    <p className="exam-small">Si quieres cambiar algo, toca <b>Bien</b> o <b>Mal</b> y la nota cambia sola. {template.note}</p>

    {template.sections.map((section, n) => {
      const items = itemsOf(template).filter((i) => i.section.id === section.id);
      const sec = g.bySection[section.id];
      return <section key={section.id} className="exam-gsec">
        <header>
          <h2>Pregunta {n + 1}: {section.title}</h2>
          <span className="exam-chip">{fmtScore(sec.score)} / {fmtScore(section.points)}</span>
        </header>
        {section.kind === 'story' && <blockquote className="exam-story is-small">{section.text}</blockquote>}
        {section.photo && <img className="exam-photo is-small" src={section.photo} alt="Imagen de la pregunta" />}
        {section.kind === 'open' && <button className="btn btn-outline btn-sm exam-all" onClick={() => setMark(Object.fromEntries(items.map((i) => [i.id, Boolean(String(sub.answers?.[i.id] ?? '').trim())])))}>Marcar todas las respondidas como «Bien»</button>}
        <ul className="exam-gitems">
          {items.map((item) => {
            const value = String(sub.answers?.[item.id] ?? '').trim();
            const m = markOf(item, view);
            const auto = isTyped(section) && value && isAuto(item, view);
            return <li key={item.id} className={`${m ? 'is-good' : 'is-bad'}${auto && !m ? ' is-pending' : ''}`}>
              <span className="exam-gq">
                {item.pic && <ExamPic pic={item.pic} size={34} label={item.label} />}
                {item.scene && <ExamScene scene={item.scene} size={120} label={item.label} />}
                {item.art && <MathArt art={item.art} size={section.kind === 'match' ? 84 : 132} label={item.label} still />}
                <span>{questionLabel(item)}</span>
              </span>
              <span className="exam-ga">
                <small>Respondió</small>
                <b>{value ? `${section.kind === 'money' && !value.includes('$') ? '$ ' : ''}${value}` : 'No respondió'}</b>
                {!isTyped(section) && m === false && <small className="exam-right">Correcta: {item.answer}</small>}
                {isTyped(section) && <small className="exam-right">Respuesta: {item.ideas}</small>}
                {auto && <small className="exam-auto">{m ? 'La app la puso bien' : 'La app la puso mal: revísala'}</small>}
              </span>
              <span className="exam-judge" role="group" aria-label="Calificar">
                <button className={m === true ? 'is-on good' : 'good'} onClick={() => setMark({ [item.id]: true })} aria-pressed={m === true}>✓ Bien</button>
                <button className={m === false ? 'is-on bad' : 'bad'} onClick={() => setMark({ [item.id]: false })} aria-pressed={m === false}>✗ Mal</button>
              </span>
            </li>;
          })}
        </ul>
      </section>;
    })}

    <div className="exam-nav">
      {prev ? <button className="btn btn-outline" onClick={() => onOpen(prev)}><Icon name="chevronLeft" size={18} /> {prev.student_name.split(' ')[0]}</button> : <span />}
      {next ? <button className="btn" onClick={() => onOpen(next)}>Siguiente: {next.student_name.split(' ')[0]} <Icon name="chevronRight" size={18} /></button> : <button className="btn" onClick={onBack}>Volver a la lista</button>}
    </div>
    <button className="inline-link exam-reset" onClick={() => {
      if (window.confirm(`¿Dar otro intento a ${sub.student_name}? Se borran sus respuestas y su nota, y podrá responder el aporte otra vez.`)) onReset();
    }}>Dar otro intento a este alumno</button>
  </>;
}

function questionLabel(item) {
  const s = item.section;
  if (s.kind === 'choice') return `${item.label}: ${item.ask.toLowerCase()}`;
  if (s.kind === 'color') return `Palabra bien escrita (${item.label})`;
  if (s.kind === 'blank') return `${item.before} ___ ${item.after}`;
  if (s.kind === 'story') return 'Cuento al que pertenece';
  if (s.kind === 'pick' || s.kind === 'write') return s.kind === 'pick' ? 'Opción elegida' : 'Respuesta escrita';
  if (s.kind === 'fill') return `${item.before} ___ ${item.after}`.trim();
  return item.label;
}
