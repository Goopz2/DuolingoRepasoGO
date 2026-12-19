import { useEffect, useRef } from 'react';
import Mascot from './Mascot';

// Pregunta antes de borrar una materia propia. Usa el mismo aspecto que QuitDialog.
export default function RemoveCourseDialog({ course, onKeep, onRemove }) {
  const keep = useRef(null);
  useEffect(() => {
    keep.current?.focus({ preventScroll: true });
    const onKey = (e) => { if (e.key === 'Escape') onKeep(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onKeep]);
  return <div className="quit" role="alertdialog" aria-modal="true" aria-labelledby="remove-title" onClick={onKeep}>
    <div className="quit-card" onClick={(e) => e.stopPropagation()}>
      <Mascot clip="sad" />
      <h2 id="remove-title">¿Eliminar «{course.name}»?</h2>
      <p>Se borran sus lecciones y tarjetas en todos tus dispositivos. La XP que ganaste se queda. No se puede deshacer.</p>
      <button ref={keep} type="button" className="btn btn-wide" onClick={onKeep}>Mantenerla</button>
      <button type="button" className="btn btn-ghost quit-leave" onClick={onRemove}>Eliminar materia</button>
    </div>
  </div>;
}
