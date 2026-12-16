import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import Mascot from './Mascot';
import { shuffle } from '../utils/questions';
import { playSound } from '../utils/audio';

export default function Flashcards({ cards, sound, onXp, onClose }) {
  const [queue, setQueue] = useState(() => shuffle(cards || []));
  const [known, setKnown] = useState(0);
  const [repeats, setRepeats] = useState(0);
  const [turn, setTurn] = useState(0); // cambia con cada tarjeta, para animar su entrada
  const [flip, setFlip] = useState(false);
  const total = known + queue.length;
  const c = queue[0];
  const done = !c && total > 0;

  function toggle() {
    playSound('tap', sound);
    setFlip((v) => !v);
  }
  // «Lo sé» saca la tarjeta del mazo; «Repetir» la manda al final.
  function answer(know) {
    if (!c) return;
    playSound(know ? (queue.length === 1 ? 'complete' : 'correct') : 'tap', sound);
    if (know) { onXp(1); setKnown((n) => n + 1); setQueue((q) => q.slice(1)); }
    else { setRepeats((n) => n + 1); setQueue((q) => [...q.slice(1), q[0]]); }
    setFlip(false);
    setTurn((n) => n + 1);
  }

  // Teclado: espacio voltea; con la respuesta a la vista, 1 repite y 2 o Enter la da por sabida.
  const keys = useRef();
  keys.current = (e) => {
    if (e.target.closest?.('button') && (e.key === 'Enter' || e.key === ' ')) return;
    if (!c) return;
    if (e.key === ' ') { e.preventDefault(); toggle(); }
    else if (!flip && e.key === 'Enter') toggle();
    else if (flip && e.key === '1') answer(false);
    else if (flip && (e.key === '2' || e.key === 'Enter')) answer(true);
  };
  useEffect(() => {
    const on = (e) => keys.current(e);
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);

  return <div className="lesson">
    <header className="lesson-head">
      <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={26} /></button>
      <div className={`progress ${known ? '' : 'is-empty'}`}><i style={{ width: `${total ? (known / total) * 100 : 0}%` }} /></div>
      <span className="lesson-stat count">{known}/{total}</span>
    </header>
    <main className="lesson-main">
      <div className="lesson-stage flash-stage">
        {!total && <div className="flash-end"><Mascot clip="toyThink" /><h2>Sin tarjetas</h2><p>Todavía no hay tarjetas para esta materia.</p></div>}
        {done && <div className="flash-end" role="status">
          <Mascot clip="toySpin" />
          <h2>¡Mazo completado!</h2>
          <p>Repasaste {total} {total === 1 ? 'tarjeta' : 'tarjetas'}{repeats ? ` y repetiste ${repeats}` : ' sin repetir ninguna'}. Ganaste {total} XP.</p>
        </div>}
        {c && <>
          <h1 className="challenge-title">¿Recuerdas qué significa?</h1>
          <button type="button" key={`${turn}-${flip}`} autoFocus={flip} className={`flash-card ${flip ? 'is-back' : turn ? 'is-next' : ''}`} onClick={toggle} aria-live="polite">
            <small>{flip ? 'Respuesta' : 'Concepto'}</small>
            {flip && <em>{c[0]}</em>}
            <span className={flip ? 'flash-answer' : 'flash-term'}>{c[flip ? 1 : 0]}</span>
            <small>{flip ? 'Toca para volver' : 'Toca para ver la respuesta'}</small>
          </button>
        </>}
      </div>
    </main>
    <footer className="lesson-foot">
      <div className="lesson-foot-inner">
        {c && flip
          ? <div className="flash-actions">
            <button className="btn btn-outline is-muted" onClick={() => answer(false)}>Repetir</button>
            <button className="btn" onClick={() => answer(true)}>Lo sé</button>
          </div>
          : <><span className="foot-hint">{c ? 'Piensa la respuesta antes de voltearla' : ''}</span>
            <button className="btn" onClick={c ? toggle : onClose}>{c ? 'Ver respuesta' : 'Continuar'}</button></>}
      </div>
    </footer>
  </div>;
}
