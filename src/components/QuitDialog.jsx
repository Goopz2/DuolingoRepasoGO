import { useEffect, useRef } from 'react';
import Mascot from './Mascot';

// Pregunta antes de abandonar una lección a medias.
export default function QuitDialog({ onStay, onQuit }) {
  const stay = useRef(null);
  useEffect(() => {
    stay.current?.focus({ preventScroll: true });
    // Mientras está abierto, el teclado no llega a la lección de atrás.
    const onKey = (e) => {
      if (e.key === 'Escape') onStay();
      e.stopPropagation();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onStay]);
  return <div className="quit" role="alertdialog" aria-modal="true" aria-label="¿Salir de la lección?" onClick={onStay}>
    <div className="quit-card" onClick={(e) => e.stopPropagation()}>
      <Mascot clip="sad" />
      <h2>¿Ya te vas?</h2>
      <p>Si sales ahora, esta lección no contará como completada.</p>
      <button ref={stay} type="button" className="btn btn-wide" onClick={onStay}>Seguir aprendiendo</button>
      <button type="button" className="btn btn-ghost quit-leave" onClick={onQuit}>Salir</button>
    </div>
  </div>;
}
