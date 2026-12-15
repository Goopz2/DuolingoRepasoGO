import { useState } from 'react';
import Icon from './Icon';
import { shuffle } from '../utils/questions';
import { playSound } from '../utils/audio';

export default function Flashcards({ cards, sound, onXp, onClose }) {
  const [deck, setDeck] = useState(() => shuffle(cards || []));
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const c = deck[i];

  function next(know) {
    if (!c) { onClose(); return; }
    playSound(know ? 'correct' : 'tap', sound);
    const nextLength = know ? deck.length : deck.length + 1;
    if (know) onXp(1);
    else setDeck((d) => [...d, c]);
    setFlip(false);
    if (i + 1 >= nextLength) { onClose(); return; }
    setI((x) => x + 1);
  }

  return <div className="lesson">
    <header className="lesson-head">
      <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={26} /></button>
      <div className="progress"><i style={{ width: `${c ? ((i + 1) / deck.length) * 100 : 0}%` }} /></div>
      <span className="lesson-stat count">{c ? `${i + 1}/${deck.length}` : '0/0'}</span>
    </header>
    <main className="lesson-main">
      <div className="lesson-stage flash-stage">
        {!c && <div className="empty-state"><h2>Sin tarjetas</h2><p>Todavía no hay tarjetas para esta materia.</p></div>}
        {c && <>
          <h1 className="challenge-title" style={{ justifySelf: 'start' }}>¿Recuerdas qué significa?</h1>
          <button className={`flash-card ${flip ? 'is-flipped' : ''}`} onClick={() => setFlip((v) => !v)} aria-label="Voltear tarjeta">
            <span className="flash-inner">
              <span className="flash-face"><small>Concepto</small><h2>{c[0]}</h2><small>Toca para voltear</small></span>
              <span className="flash-face flash-back"><small>Respuesta</small><p>{c[1]}</p></span>
            </span>
          </button>
        </>}
      </div>
    </main>
    <footer className="lesson-foot">
      <div className="lesson-foot-inner">
        {c
          ? <div className="flash-actions" style={{ gridColumn: '1 / -1' }}>
            <button className="btn btn-outline is-muted" onClick={() => next(false)}>Repetir</button>
            <button className="btn" onClick={() => next(true)}>Lo sé</button>
          </div>
          : <button className="btn" onClick={onClose}>Volver</button>}
      </div>
    </footer>
  </div>;
}
