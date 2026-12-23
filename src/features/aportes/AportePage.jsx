import { useEffect, useState } from 'react';
import { examError } from '../../lib/exams';
import { aportesApi, readDraft, unpackExam, writeDraft } from '../../lib/aportes';
import ExamPanel from '../exams/ExamPanel';
import AporteEditor from './AporteEditor';
import '../../styles/exams.css';
import '../../styles/aportes.css';

// Rutas del panel (?panel=…): aporte-nuevo · aporte-<id> (enlace y notas) · aporte-<id>-editar
export default function AportePage({ route, teacherName, onGo }) {
  const [, id, edit] = route.match(/^aporte-(.+?)(-editar)?$/) || [];
  useEffect(() => { window.scrollTo({ top: 0 }); }, [route]);
  const list = () => onGo('');

  if (!id || id === 'nuevo') return <AporteEditor teacherName={teacherName} onExit={list} onSaved={(x) => onGo(`aporte-${x}`, true)} />;
  if (edit) return <Edit key={id} id={id} teacherName={teacherName} onExit={() => onGo(`aporte-${id}`)} onSaved={() => onGo(`aporte-${id}`, true)} />;

  async function remove(exam, subs) {
    if (!window.confirm(`¿Borrar «${exam.title}»? ${subs.length ? `También se borran las respuestas y notas de ${subs.length} ${subs.length === 1 ? 'alumno' : 'alumnos'}. ` : ''}No se puede deshacer.`)) return;
    try { await aportesApi.remove(exam.id); list(); } catch (e) { window.alert(examError(e)); }
  }
  function copy(exam) {
    if (readDraft() && !window.confirm('Tienes un aporte a medio hacer. ¿Lo cambias por esta copia?')) return;
    const form = unpackExam(exam);
    if (!writeDraft({ ...form, title: `${form.title} (copia)`.slice(0, 120) })) { window.alert('No hay espacio en este dispositivo para hacer la copia.'); return; }
    onGo('aporte-nuevo');
  }
  return <ExamPanel key={id} examId={id} api={aportesApi} onExit={list} exitLabel="Volver a mi panel" tools={(exam, subs) => <section className="exam-step">
    <h2><span>3</span> Cambiarlo o usarlo otra vez</h2>
    <p className="exam-small">{subs.length ? 'Ya hay alumnos que respondieron, así que las preguntas no se pueden cambiar. Si necesitas otra versión, haz una copia.' : 'Todavía nadie respondió: puedes cambiar las preguntas.'}</p>
    <div className="exam-tools">
      {!subs.length && <button className="btn btn-outline" onClick={() => onGo(`aporte-${id}-editar`)}>Cambiar las preguntas</button>}
      <button className="btn btn-outline" onClick={() => copy(exam)}>Hacer una copia</button>
      <button className="btn btn-outline is-danger" onClick={() => remove(exam, subs)}>Borrar este aporte</button>
    </div>
  </section>} />;
}

function Edit({ id, teacherName, onExit, onSaved }) {
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { aportesApi.get(id).then((e) => setForm(unpackExam(e))).catch((e) => setError(examError(e))); }, [id]);
  if (!form) return <p className="teacher-wait" role="status">{error || 'Abriendo el aporte…'}</p>;
  return <AporteEditor id={id} initial={form} teacherName={teacherName} onExit={onExit} onSaved={onSaved} />;
}
