import { useEffect, useMemo, useRef, useState } from 'react';
import Brand from '../../components/Brand';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import { examError, fmtScore } from '../../lib/exams';
import { KINDS, MAX_PHOTOS, MAX_QUESTIONS, aportesApi, blankForm, blankQuestion, packForm, problemOf, readDraft, sharePoints, shrinkPhoto, totalOf, writeDraft } from '../../lib/aportes';
import { Quiz, cardsOf } from '../exams/ExamTake';
import PdfQuestions from './PdfQuestions';

const TYPES = Object.entries(KINDS);
const answerOf = (q) => (q.type === 'tf' ? ['Verdadero', 'Falso'][q.a] : q.type === 'pick' ? q.o[q.a] : q.type === 'write' ? q.accept.filter(Boolean).join(' o ') : q.pairs.filter(([l]) => l).map((p) => p.join(' → ')).join(' · '));

// Crear o corregir un aporte: datos, preguntas y vista previa. Sin `id` es uno nuevo y se guarda como borrador en el dispositivo.
export default function AporteEditor({ id, initial, teacherName, onExit, onSaved }) {
  const [form, setForm] = useState(() => initial || readDraft() || blankForm(teacherName));
  const [open, setOpen] = useState(null); // id de la pregunta abierta
  const [checked, setChecked] = useState(false); // ya intentó guardar: se marcan los errores
  const [state, setState] = useState(null);
  const [preview, setPreview] = useState(false);
  const [pdf, setPdf] = useState(false);
  const [draftOk, setDraftOk] = useState(true);
  const start = useRef(form); const done = useRef(false); const top = useRef(null);
  const { questions } = form;
  const dirty = form !== start.current;
  const total = totalOf(questions);
  const photos = questions.filter((q) => q.photo).length;

  useEffect(() => { document.title = `${id ? 'Cambiar' : 'Crear'} aporte · Repaso GO`; }, [id]);
  useEffect(() => {
    if (id || !dirty) return undefined;
    const t = setTimeout(() => { if (!done.current) setDraftOk(writeDraft(form)); }, 300);
    return () => clearTimeout(t);
  }, [form, id, dirty]);
  useEffect(() => {
    if (!dirty || (!id && draftOk)) return undefined; // el nuevo ya queda guardado como borrador
    const warn = (e) => { if (!done.current) e.preventDefault(); };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty, id, draftOk]);

  const set = (changes) => { setState(null); setForm((f) => ({ ...f, ...changes })); };
  const setQuestions = (fn) => { setState(null); setForm((f) => ({ ...f, questions: fn(f.questions) })); };
  const change = (qid, changes) => setQuestions((l) => l.map((q) => (q.id === qid ? { ...q, ...changes } : q)));
  function add(type) {
    const q = { ...blankQuestion(type), points: questions.at(-1)?.points || 1 };
    setQuestions((l) => [...l, q]); setOpen(q.id);
  }
  const move = (i, to) => setQuestions((l) => { const n = [...l]; const [q] = n.splice(i, 1); n.splice(to, 0, q); return n; });
  function drop(q) {
    if ((q.q.trim() || q.photo) && !window.confirm('¿Borrar esta pregunta?')) return;
    setQuestions((l) => l.filter((x) => x.id !== q.id));
  }

  const missing = form.title.trim().length < 2 ? 'Ponle un título al aporte.' : !questions.length ? 'Agrega al menos una pregunta.' : questions.some(problemOf) ? 'Hay preguntas por completar: están marcadas en rojo.' : '';
  function valid() {
    setChecked(true);
    if (!missing) return true;
    setState({ bad: true, text: missing });
    const first = questions.find(problemOf);
    if (form.title.trim().length < 2) top.current?.focus();
    else if (first) { setOpen(first.id); requestAnimationFrame(() => document.getElementById(`q-${first.id}`)?.scrollIntoView({ block: 'center' })); }
    return false;
  }
  async function save() {
    if (!valid()) return;
    const pack = packForm(form);
    if (JSON.stringify(pack.content).length > 2_800_000) { setState({ bad: true, text: 'Las fotos pesan demasiado. Quita alguna.' }); return; }
    setState({ busy: true, text: 'Guardando…' });
    try {
      const saved = await aportesApi.save(id || null, pack);
      done.current = true;
      if (!id) writeDraft(null);
      onSaved(id || saved);
    } catch (e) { setState({ bad: true, text: examError(e) }); }
  }
  function leave() {
    if (dirty && (id || !draftOk) && !window.confirm('¿Salir sin guardar los cambios?')) return;
    if (!id && dirty && draftOk) writeDraft(form);
    onExit();
  }
  function discard() {
    if (!window.confirm('¿Borrar todo lo que llevas y empezar de cero?')) return;
    writeDraft(null); start.current = blankForm(teacherName); setForm(start.current); setOpen(null); setChecked(false); setState(null);
  }

  return <div className="app teacher">
    <header className="site-head"><div className="site-head-inner"><Brand /><button className="btn btn-outline btn-sm" onClick={leave}>{id ? 'Volver al aporte' : 'Volver a mi panel'}</button></div></header>
    <main className="teacher-main exam-panel aporte-editor">
      <div className="teacher-title"><div><h1>{id ? 'Cambiar el aporte' : 'Crear un aporte'}</h1><p>{id ? 'El enlace seguirá siendo el mismo.' : draftOk ? 'Se guarda como borrador en este dispositivo mientras lo escribes.' : 'No hay espacio para guardar el borrador: no cierres esta página hasta terminar.'}</p></div>
        {!id && dirty && <button className="inline-link" onClick={discard}>Empezar de cero</button>}</div>

      <section className="exam-step">
        <h2><span>1</span> ¿De qué es?</h2>
        <label className="field"><span>Título</span><input ref={top} value={form.title} maxLength={100} onChange={(e) => set({ title: e.target.value })} placeholder="Ej.: Aporte de Ciencias · Las plantas" aria-invalid={checked && form.title.trim().length < 2} /></label>
        <div className="aporte-two">
          <label className="field"><span>Grado o curso</span><input value={form.grade} maxLength={40} onChange={(e) => set({ grade: e.target.value })} placeholder="Ej.: 4to grado B" /></label>
          <label className="field"><span>Tu nombre, como lo verán</span><input value={form.teacher} maxLength={60} onChange={(e) => set({ teacher: e.target.value })} placeholder="Ej.: Miss Andrea" /></label>
        </div>
      </section>

      <section className="exam-step">
        <h2><span>2</span> Las preguntas</h2>
        {!questions.length && <div className="exam-empty"><Mascot clip="study" outfit="scholar" /><p>Elige qué tipo de pregunta quieres agregar.</p></div>}
        <ol className="aporte-list">
          {questions.map((q, i) => {
            const problem = problemOf(q); const isOpen = open === q.id;
            return <li key={q.id} id={`q-${q.id}`} className={`${isOpen ? 'is-open' : ''}${checked && problem ? ' is-wrong' : ''}`}>
              <div className="aporte-row">
                <button className="aporte-head" onClick={() => setOpen(isOpen ? null : q.id)} aria-expanded={isOpen}>
                  <b>{i + 1}</b>
                  <span><small>{KINDS[q.type].name} · {fmtScore(q.points || 0)} {Number(q.points) === 1 ? 'punto' : 'puntos'}</small>
                    <strong>{q.q.trim() || 'Pregunta sin escribir'}</strong>
                    {!isOpen && (problem ? <em className={checked ? 'bad' : ''}>{problem}</em> : <em className="good"><Icon name="check" size={16} /><span>{answerOf(q)}</span></em>)}
                    {q.ai && <em className="ai">La escribió la IA: revísala</em>}</span>
                  <u>{isOpen ? 'Cerrar' : 'Editar'}</u>
                </button>
                <span className="aporte-moves">
                  <button className="icon-btn is-up" disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`Subir la pregunta ${i + 1}`}><Icon name="chevronDown" size={20} /></button>
                  <button className="icon-btn" disabled={i === questions.length - 1} onClick={() => move(i, i + 1)} aria-label={`Bajar la pregunta ${i + 1}`}><Icon name="chevronDown" size={20} /></button>
                  <button className="icon-btn" onClick={() => drop(q)} aria-label={`Borrar la pregunta ${i + 1}`}><Icon name="trash" size={20} /></button>
                </span>
              </div>
              {isOpen && <QuestionForm q={q} set={(c) => change(q.id, { ...c, ai: false })} canPhoto={photos < MAX_PHOTOS} problem={checked ? problem : ''} onDone={() => setOpen(null)} />}
            </li>;
          })}
        </ol>
        {questions.length < MAX_QUESTIONS ? <div className="aporte-add">
          <p>Agregar pregunta</p>
          <div>{TYPES.map(([type, k]) => <button key={type} onClick={() => add(type)}><KindIcon type={type} /><span>{k.name}</span></button>)}</div>
          <button className="btn btn-outline" onClick={() => setPdf(true)}><Icon name="upload" size={20} /> Sacar preguntas de un PDF</button>
        </div> : <p className="exam-small">Llegaste al máximo de {MAX_QUESTIONS} preguntas.</p>}
      </section>

      {questions.length > 0 && <section className="exam-step">
        <h2><span>3</span> La nota</h2>
        <div className="aporte-total"><span>El aporte vale <b>{fmtScore(total)}</b> {total === 1 ? 'punto' : 'puntos'}</span>
          <span>{[10, 20].map((n) => <button key={n} className="btn btn-outline btn-sm" disabled={total === n && new Set(questions.map((q) => Math.round(q.points * 10))).size === 1} onClick={() => setQuestions((l) => sharePoints(l, n))}>Repartir {n} puntos</button>)}</span></div>
        <p className="exam-small">Repartir pone a todas las preguntas el mismo valor. También puedes cambiar el de cada una.</p>
      </section>}
    </main>

    <div className="save-bar aporte-save"><div><span className={state?.bad ? 'bad' : ''} role="status">{state?.text || (questions.length ? `${questions.length} ${questions.length === 1 ? 'pregunta' : 'preguntas'} · ${fmtScore(total)} ${total === 1 ? 'punto' : 'puntos'}` : 'Todavía no hay preguntas')}</span>
      <button className="btn is-ghost" disabled={!questions.length || state?.busy} onClick={() => valid() && setPreview(true)}>Ver como alumno</button>
      <button className="btn" disabled={state?.busy} onClick={save}>{id ? 'Guardar cambios' : 'Crear aporte'}</button></div></div>

    {preview && <Preview form={form} onClose={() => setPreview(false)} />}
    {pdf && <PdfQuestions title={form.title} grade={form.grade} room={MAX_QUESTIONS - questions.length} onClose={() => setPdf(false)}
      onAdd={(list) => { setQuestions((l) => [...l, ...list.map((x) => ({ ...blankQuestion('pick'), ...x, points: l.at(-1)?.points || 1, ai: true }))]); setPdf(false); }} />}
  </div>;
}

function QuestionForm({ q, set, canPhoto, problem, onDone }) {
  const [photoState, setPhotoState] = useState('');
  const file = useRef(null);
  async function pickPhoto(f) {
    if (!f) return;
    setPhotoState('Preparando la foto…');
    try { set({ photo: await shrinkPhoto(f) }); setPhotoState(''); } catch { setPhotoState('No se pudo abrir esa foto. Prueba con otra.'); }
  }
  const text = (list, key, i, value) => set({ [key]: list.map((x, n) => (n === i ? value : x)) });
  return <div className="aporte-form">
    <label className="field"><span>{q.type === 'tf' ? 'Afirmación' : q.type === 'pairs' ? 'Instrucción' : 'Pregunta'}</span>
      <textarea className="input" rows={2} maxLength={300} autoFocus={!q.q} value={q.q} onChange={(e) => set({ q: e.target.value })} placeholder={{ pick: '¿Qué parte de la planta absorbe el agua?', tf: 'Las plantas fabrican su alimento con la luz del sol.', pairs: 'Une cada animal con lo que come', write: '¿Cuál es la capital del Ecuador?' }[q.type]} /></label>

    {q.type === 'pick' && <fieldset><legend>Opciones. Marca la correcta</legend>
      {q.o.map((x, i) => <div className="option-row" key={i}>
        <input type="radio" name={`right-${q.id}`} checked={q.a === i} onChange={() => set({ a: i })} aria-label={`La opción ${i + 1} es la correcta`} />
        <input className="input" value={x} maxLength={120} onChange={(e) => text(q.o, 'o', i, e.target.value)} placeholder={`Opción ${i + 1}`} aria-label={`Opción ${i + 1}`} />
        <button type="button" className="icon-btn" disabled={q.o.length <= 2} onClick={() => set({ o: q.o.filter((_, n) => n !== i), a: q.a === i ? 0 : q.a > i ? q.a - 1 : q.a })} aria-label={`Quitar la opción ${i + 1}`}><Icon name="close" size={18} /></button>
      </div>)}
      {q.o.length < 6 && <button type="button" className="inline-link" onClick={() => set({ o: [...q.o, ''] })}>Agregar opción</button>}
    </fieldset>}

    {q.type === 'tf' && <fieldset><legend>La respuesta correcta es</legend><div className="aporte-tf">{['Verdadero', 'Falso'].map((x, i) => <button type="button" key={x} aria-pressed={q.a === i} onClick={() => set({ a: i })}>{x}</button>)}</div></fieldset>}

    {q.type === 'pairs' && <fieldset><legend>Escribe cada pareja en su fila. Al alumno le salen revueltas</legend>
      {q.pairs.map(([l, r], i) => <div className="pair-row" key={i}>
        <input className="input" value={l} maxLength={60} onChange={(e) => text(q.pairs, 'pairs', i, [e.target.value, r])} placeholder="Vaca" aria-label={`Pareja ${i + 1}, lado izquierdo`} /><span aria-hidden="true">→</span>
        <input className="input" value={r} maxLength={60} onChange={(e) => text(q.pairs, 'pairs', i, [l, e.target.value])} placeholder="Hierba" aria-label={`Pareja ${i + 1}, lado derecho`} />
        <button type="button" className="icon-btn" disabled={q.pairs.length <= 2} onClick={() => set({ pairs: q.pairs.filter((_, n) => n !== i) })} aria-label={`Quitar la pareja ${i + 1}`}><Icon name="close" size={18} /></button>
      </div>)}
      {q.pairs.length < 6 && <button type="button" className="inline-link" onClick={() => set({ pairs: [...q.pairs, ['', '']] })}>Agregar pareja</button>}
    </fieldset>}

    {q.type === 'write' && <fieldset><legend>Respuesta correcta</legend>
      {q.accept.map((x, i) => <div className="option-row is-plain" key={i}>
        <input className="input" value={x} maxLength={80} onChange={(e) => text(q.accept, 'accept', i, e.target.value)} placeholder={i ? 'También vale…' : 'Quito'} aria-label={i ? `También vale, ${i}` : 'Respuesta correcta'} />
        <button type="button" className="icon-btn" disabled={q.accept.length <= 1} onClick={() => set({ accept: q.accept.filter((_, n) => n !== i) })} aria-label="Quitar esta respuesta"><Icon name="close" size={18} /></button>
      </div>)}
      {q.accept.length < 6 && <button type="button" className="inline-link" onClick={() => set({ accept: [...q.accept, ''] })}>Agregar otra respuesta que también vale</button>}
      <p className="exam-small">No importan las tildes, las mayúsculas ni una letra equivocada en palabras largas.</p>
    </fieldset>}

    <div className="aporte-extra">
      <label className="field aporte-points"><span>Vale (puntos)</span><input type="number" inputMode="decimal" min="0.25" max="100" step="0.25" value={q.points} onChange={(e) => set({ points: e.target.value === '' ? '' : Number(e.target.value) })} /></label>
      <div className="aporte-photo">
        {q.photo ? <><img src={q.photo} alt="Foto de la pregunta" /><button type="button" className="inline-link" onClick={() => set({ photo: '' })}>Quitar la foto</button></>
          : <button type="button" className="btn btn-outline btn-sm" disabled={!canPhoto} onClick={() => file.current.click()}><Icon name="plus" size={18} /> {canPhoto ? 'Poner una foto' : `Máximo ${MAX_PHOTOS} fotos`}</button>}
        <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { pickPhoto(e.target.files[0]); e.target.value = ''; }} />
        {photoState && <small role="status">{photoState}</small>}
      </div>
    </div>
    {problem && <p className="alert error" role="alert">{problem}</p>}
    <button type="button" className="btn btn-secondary aporte-ready" onClick={onDone}>Listo</button>
  </div>;
}

// El alumno, con las mismas tarjetas de verdad. No guarda nada.
function Preview({ form, onClose }) {
  const template = useMemo(() => packForm(form).content, [form]);
  const cards = useMemo(() => cardsOf(template), [template]);
  const [state, setState] = useState({ step: 0, answers: {} });
  useEffect(() => { const esc = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', esc); return () => window.removeEventListener('keydown', esc); }, [onClose]);
  return <div className="layer aporte-preview" role="dialog" aria-modal="true" aria-label="Así lo verá el alumno"><div className="layer-page">
    <header className="layer-head"><button className="icon-btn" onClick={onClose} aria-label="Cerrar" autoFocus><Icon name="close" size={26} /></button><div className="titles"><h2>Así lo verá el alumno</h2></div></header>
    <main className="exam-main"><Quiz template={template} cards={cards} state={state} onStep={(step) => setState((s) => ({ ...s, step }))} onAnswer={(k, v) => setState((s) => ({ ...s, answers: { ...s.answers, [k]: v } }))} onSend={onClose} /></main>
  </div></div>;
}

function KindIcon({ type }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return <svg viewBox="0 0 40 32" width="44" height="35" aria-hidden="true">
    {type === 'pick' && <><circle cx="8" cy="7" r="4" {...p} /><circle cx="8" cy="25" r="5.500" fill="currentColor" /><path d="M19 7H35M19 25H35" {...p} /></>}
    {type === 'tf' && <><path d="M4 16L10 22L18 9" {...p} /><path d="M25 10L36 21M36 10L25 21" {...p} /></>}
    {type === 'pairs' && <><path d="M9 7L31 25M9 25L31 7" {...p} /><g fill="currentColor"><circle cx="7" cy="7" r="4.500" /><circle cx="33" cy="7" r="4.500" /><circle cx="7" cy="25" r="4.500" /><circle cx="33" cy="25" r="4.500" /></g></>}
    {type === 'write' && <><path d="M4 27H36" {...p} /><path d="M12 20L14 13L26 3L31 8L20 18Z" {...p} /></>}
  </svg>;
}
