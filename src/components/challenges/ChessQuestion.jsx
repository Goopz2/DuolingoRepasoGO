import { useEffect, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import Speech from '../Speech';
import Rich from '../Rich';
import Board from './Board';
import { playSound } from '../../utils/audio';

// Se juega sobre el tablero: el rival responde solo. Al segundo fallo se muestra la solución.
export default function ChessQuestion({ item, onDone, reveal, sound, ok, links }) {
  const [game] = useState(() => new Chess(item.fen, { skipValidation: true }));
  const [fen, setFen] = useState(item.fen);
  const [step, setStep] = useState(0);
  const [last, setLast] = useState([]);
  const [bad, setBad] = useState(false);
  const [note, setNote] = useState('');
  const tries = useRef(0);
  const timer = useRef(0);
  const me = item.fen.split(' ')[1];
  const ended = ok != null;
  useEffect(() => () => clearTimeout(timer.current), []);

  const apply = (uci) => { game.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' }); setFen(game.fen()); setLast([uci.slice(0, 2), uci.slice(2, 4)]); };

  function move(from, to) {
    const want = item.moves[step];
    const probe = new Chess(game.fen(), { skipValidation: true });
    probe.move({ from, to, promotion: 'q' });
    // En un mate vale cualquier jugada que dé mate, no solo la prevista.
    const good = want.slice(0, 4) === from + to || (item.any || []).includes(from + to) || (step === item.moves.length - 1 && probe.isCheckmate());
    if (!good) {
      tries.current += 1;
      setBad(true);
      setNote(tries.current > 1 ? '' : 'Esa no es. Mira otra vez: te queda un intento.');
      playSound('wrong', sound);
      timer.current = setTimeout(() => setBad(false), 400);
      if (tries.current > 1) onDone(false);
      return;
    }
    apply(from + to);
    setNote('');
    if (step >= item.moves.length - 1) { onDone(true); return; }
    playSound('tap', sound);
    setStep(step + 1);
    timer.current = setTimeout(() => { apply(item.moves[step + 1]); setStep(step + 2); setNote('Bien. El rival respondió, sigue tú.'); }, 600);
  }

  // Al rendirse o fallar, la solución se juega sola.
  useEffect(() => {
    if (!reveal) return undefined;
    let i = step;
    const tick = () => { if (i >= item.moves.length) return; apply(item.moves[i]); i += 1; timer.current = setTimeout(tick, 900); };
    timer.current = setTimeout(tick, 600);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reveal]);

  const mine = !ended && step % 2 === 0;
  return <div className="with-board">
    <div>
      <h1 className="challenge-title">{item.title || `Juegan las ${me === 'w' ? 'blancas' : 'negras'}`}</h1>
      <Speech ok={ok} text={item.q}><Rich links={links}>{item.q}</Rich></Speech>
      <p className="board-note" role="status">{note}</p>
    </div>
    <Board fen={fen} flip={me === 'b'} last={last} bad={bad} legal={mine ? (sq) => game.moves({ square: sq, verbose: true }).map((m) => m.to) : undefined} onMove={move} />
  </div>;
}
