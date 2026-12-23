import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import { extractPdfText } from '../pdf-import/extractPdfText';
import { generateQuestions } from '../pdf-import/generateCourse';

// Saca preguntas de opción múltiple de un PDF y deja elegir cuáles se agregan.
export default function PdfQuestions({ title, grade, room, onClose, onAdd }) {
  const [state, setState] = useState({ step: 'pick' }); // pick · busy · choose · error
  const [on, setOn] = useState([]);
  const file = useRef(null); const abort = useRef(null);
  useEffect(() => () => abort.current?.abort(), []);

  async function read(f) {
    if (!f) return;
    const control = new AbortController(); abort.current = control;
    try {
      setState({ step: 'busy', text: 'Leyendo tu PDF…' });
      const { slides } = await extractPdfText(f);
      if (control.signal.aborted) return;
      if (!slides.length) throw new Error('No encontramos texto en ese PDF. ¿Está escaneado?');
      setState({ step: 'busy', text: 'Escribiendo las preguntas… Puede tardar un minuto.' });
      const list = (await generateQuestions({ title: title.trim() || f.name.replace(/\.pdf$/i, ''), grade: grade.trim(), slides, signal: control.signal })).slice(0, room);
      if (control.signal.aborted) return;
      if (!list.length) throw new Error('No salió ninguna pregunta de ese PDF. Prueba con otro.');
      setOn(list.map(() => true)); setState({ step: 'choose', list });
    } catch (e) {
      if (!control.signal.aborted) setState({ step: 'error', text: e?.message || 'No se pudo leer el PDF.' });
    }
  }
  const count = on.filter(Boolean).length;
  return <div className="layer" role="dialog" aria-modal="true" aria-label="Sacar preguntas de un PDF"><div className="layer-page">
    <header className="layer-head"><button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={26} /></button><div className="titles"><h2>Sacar preguntas de un PDF</h2></div></header>
    <main className="layer-body aporte-pdf">
      {(state.step === 'pick' || state.step === 'error') && <>
        {state.step === 'error' && <p className="alert error" role="alert">{state.text}</p>}
        <button className="dropzone" onClick={() => file.current.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); read(e.dataTransfer.files[0]); }}>
          <span className="drop-icon"><Icon name="upload" size={32} /></span><b>Elige el PDF de tu clase</b><span>Puede ser una guía, un resumen o tus diapositivas</span></button>
        <input ref={file} type="file" accept="application/pdf,.pdf" hidden onChange={(e) => { read(e.target.files[0]); e.target.value = ''; }} />
        <p className="alert info">El texto se envía a una IA de Google para escribir las preguntas. No subas documentos con datos de tus alumnos.</p>
      </>}
      {state.step === 'busy' && <div className="exam-empty"><Mascot clip="laptop" outfit="scholar" /><p role="status">{state.text}</p></div>}
      {state.step === 'choose' && <>
        <p className="exam-small">Desmarca las que no quieras. Después puedes corregirlas: la IA se puede equivocar.</p>
        {state.list.map((q, i) => <label key={i} className="material-row"><input type="checkbox" checked={on[i]} onChange={() => setOn((l) => l.map((x, n) => (n === i ? !x : x)))} />
          <span /><span><b>{q.q}</b><small>Respuesta: {q.o[q.a]}</small></span></label>)}
      </>}
    </main>
    {state.step === 'choose' && <footer className="lesson-foot"><div className="lesson-foot-inner"><span className="foot-hint" /><button className="btn" disabled={!count} onClick={() => onAdd(state.list.filter((_, i) => on[i]))}>Agregar {count} {count === 1 ? 'pregunta' : 'preguntas'}</button></div></footer>}
  </div></div>;
}
