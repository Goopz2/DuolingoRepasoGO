import { useEffect, useState } from 'react';
import Icon from '../../components/Icon';
import { classError } from '../../lib/classes';
import { answerText, questionText } from '../../lib/classReport';
import { isInteractive } from '../../lib/answers';
import { questionId } from '../../utils/questions';
import { checkItem } from './checkItem';

const LISTS = ['questions', 'cases', 'selects', 'orders'];
const KIND = { questions: 'Una respuesta', cases: 'Caso', selects: 'Varias respuestas', orders: 'Ordenar' };

// Revisión de las preguntas de un salón: corregir, borrar y agregar.
// Cada pregunta editada conserva su identificador, así no se pierden las estadísticas.
export default function CourseEditor({ data, draft, onSave, onDirty }) {
  const [work, setWork] = useState(data);
  const [moduleId, setModuleId] = useState(data.modules[0].id);
  const [open, setOpen] = useState(null); // { list, index, item, isNew }
  const [state, setState] = useState(null);
  const dirty = work !== data;
  useEffect(() => { onDirty(dirty || Boolean(open)); }, [dirty, open]);
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const rows = LISTS.flatMap((list) => work[list].map((item, index) => ({ list, index, item }))).filter((r) => r.item.m === moduleId);
  function setList(list, fn) {
    setState(null);
    setWork((w) => ({ ...w, [list]: fn(w[list]) }));
  }

  function apply(item) {
    const { list, index, isNew } = open;
    setList(list, (l) => (isNew ? [...l, item] : l.map((x, i) => (i === index ? item : x))));
    setOpen(null);
  }
  function remove({ list, index }) {
    if (rows.length <= 3) {
      setState({ type: 'error', text: 'Cada tema necesita al menos 3 preguntas. Agrega otra antes de borrar esta.' });
      return;
    }
    if (window.confirm('¿Borrar esta pregunta del salón?')) setList(list, (l) => l.filter((_, i) => i !== index));
  }
  async function save() {
    setState({ type: 'info', text: 'Guardando…' });
    try {
      await onSave(work);
      setState({ type: 'success', text: 'Cambios guardados.' });
    } catch (e) {
      setState({ type: 'error', text: classError(e) });
    }
  }
  const blank = () => ({ id: `t_${Date.now().toString(36)}`, m: moduleId, q: '', o: ['', '', '', ''], a: 0, e: '' });

  return <section className="editor-page">
    {draft && <p className="alert info">Revisa las preguntas antes de abrir el salón. Si las escribió la IA a partir de tus PDF, puede haber errores.</p>}
    <div className="editor-bar">
      <label className="field"><span>Tema</span>
        <select className="input" value={moduleId} disabled={Boolean(open)} onChange={(e) => setModuleId(e.target.value)}>
          {work.modules.map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}
        </select></label>
      <button className="btn btn-outline" disabled={Boolean(open)} onClick={() => setOpen({ list: 'questions', isNew: true, item: blank() })}><Icon name="plus" size={20} /> Agregar pregunta</button>
    </div>

    {open?.isNew && <ItemForm list={open.list} item={open.item} onApply={apply} onCancel={() => setOpen(null)} />}
    <ul className="items">
      {rows.map((r) => <li key={`${r.list}-${r.index}`}>
        {open && !open.isNew && open.list === r.list && open.index === r.index
          ? <ItemForm list={r.item.type === 'multi' ? 'selects' : r.item.type === 'order' ? 'orders' : r.list} item={open.item} onApply={apply} onCancel={() => setOpen(null)} />
          : <div className="item">
            <div>
              <small>{isInteractive(r.item) ? 'Interactiva' : KIND[r.item.type === 'multi' ? 'selects' : r.item.type === 'order' ? 'orders' : r.list]}</small>
              <p>{questionText(r.item)}</p>
              <p className="item-answer"><Icon name="check" size={16} /> {answerText(r.item)}</p>
            </div>
            <div className="item-actions">
              {!isInteractive(r.item) && <button className="btn btn-outline btn-sm" disabled={Boolean(open)} onClick={() => setOpen({ ...r, item: { ...r.item, id: questionId(work, r.item) } })}>Editar</button>}
              <button className="icon-btn" disabled={Boolean(open)} aria-label="Borrar pregunta" onClick={() => remove(r)}><Icon name="trash" size={20} /></button>
            </div>
          </div>}
      </li>)}
    </ul>

    {(dirty || state) && <div className="save-bar" role="status">
      <span className={state?.type === 'error' ? 'bad' : ''}>{state?.text || 'Tienes cambios sin guardar.'}</span>
      {dirty && <button className="btn" disabled={Boolean(open) || state?.type === 'info'} onClick={save}>Guardar cambios</button>}
    </div>}
  </section>;
}

function ItemForm({ list, item, onApply, onCancel }) {
  const [f, setF] = useState(item);
  const [error, setError] = useState('');
  const set = (changes) => setF((x) => ({ ...x, ...changes }));
  const order = list === 'orders';
  const multi = list === 'selects';
  const key = order ? 'items' : 'o';
  const options = f[key];
  const isRight = (i) => (multi ? f.a.includes(i) : f.a === i);

  function mark(i) {
    if (!multi) set({ a: i });
    else set({ a: isRight(i) ? f.a.filter((x) => x !== i) : [...f.a, i] });
  }
  function drop(i) {
    const next = { [key]: options.filter((_, n) => n !== i) };
    if (multi) next.a = f.a.filter((x) => x !== i).map((x) => (x > i ? x - 1 : x));
    else if (!order) next.a = f.a === i ? 0 : f.a > i ? f.a - 1 : f.a;
    set(next);
  }
  function submit(e) {
    e.preventDefault();
    const { item: clean, error: problem } = checkItem(list, f);
    if (problem) setError(problem);
    else onApply(clean);
  }

  return <form className="item-form" onSubmit={submit}>
    {list === 'cases' && <label className="field"><span>Situación</span><textarea rows={3} value={f.scenario} onChange={(e) => set({ scenario: e.target.value })} /></label>}
    <label className="field"><span>Pregunta</span><textarea autoFocus rows={2} value={f.q} onChange={(e) => set({ q: e.target.value })} /></label>
    <fieldset>
      <legend>{order ? 'Pasos, en el orden correcto' : multi ? 'Opciones. Marca todas las correctas' : 'Opciones. Marca la correcta'}</legend>
      {options.map((text, i) => <div className="option-row" key={i}>
        {order ? <b>{i + 1}</b> : <input type={multi ? 'checkbox' : 'radio'} name="right" checked={isRight(i)} aria-label={`La opción ${i + 1} es correcta`} onChange={() => mark(i)} />}
        <textarea className="input" rows={1} value={text} aria-label={order ? `Paso ${i + 1}` : `Opción ${i + 1}`} onChange={(e) => set({ [key]: options.map((x, n) => (n === i ? e.target.value : x)) })} />
        <button type="button" className="icon-btn" disabled={options.length <= 2} aria-label={`Quitar ${order ? 'paso' : 'opción'} ${i + 1}`} onClick={() => drop(i)}><Icon name="close" size={18} /></button>
      </div>)}
      {options.length < 6 && <button type="button" className="inline-link" onClick={() => set({ [key]: [...options, ''] })}>{order ? 'Agregar paso' : 'Agregar opción'}</button>}
    </fieldset>
    <label className="field"><span>Explicación que verá el alumno</span><textarea rows={2} value={f.e || ''} onChange={(e) => set({ e: e.target.value })} /></label>
    {error && <p className="alert error" role="alert">{error}</p>}
    <div className="form-actions">
      <button type="button" className="btn btn-outline" onClick={onCancel}>Cancelar</button>
      <button className="btn">Listo</button>
    </div>
  </form>;
}
