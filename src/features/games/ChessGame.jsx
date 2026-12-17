import { useEffect, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import Mascot from '../../components/Mascot';
import Board from '../../components/challenges/Board';
import { useWallet } from '../../contexts/WalletContext';
import { playSound } from '../../utils/audio';

const LEVELS = [
  { id: 1, name: 'Fácil', text: 'Punch se distrae y regala piezas.', xp: 15, clip: 'wave' },
  { id: 2, name: 'Medio', text: 'Castiga los descuidos.', xp: 25, clip: 'study' },
  { id: 3, name: 'Difícil', text: 'Piensa varias jugadas adelante.', xp: 40, clip: 'laptop' }
];
const COLOR = { w: 'blancas', b: 'negras' };

export default function ChessGame({ sound, onEnd }) {
  const wallet = useWallet();
  const [level, setLevel] = useState(null);
  const [side, setSide] = useState('w');
  const [game] = useState(() => new Chess());
  const [, draw] = useState(0);
  const [last, setLast] = useState([]);
  const [giving, setGiving] = useState(false);
  const worker = useRef(null);
  const timer = useRef(0);
  const turn = useRef(0); // ignora respuestas que llegan después de deshacer
  const wins = wallet.best.chess || 0;
  const mine = game.turn() === side;
  const over = game.isGameOver();

  useEffect(() => {
    const w = new Worker(new URL('./bot.worker.js', import.meta.url), { type: 'module' });
    worker.current = w;
    return () => { w.terminate(); clearTimeout(timer.current); };
  }, []);

  function played(from, to) {
    setLast([from, to]);
    draw((n) => n + 1);
    playSound('tap', sound);
    if (!game.isGameOver()) return;
    const won = game.isCheckmate() && game.turn() !== side;
    const lost = game.isCheckmate() && !won;
    const why = game.isStalemate() ? 'Empate por ahogado' : 'Empate';
    timer.current = setTimeout(() => onEnd(won ? wins + 1 : wins, won ? LEVELS[level - 1].xp : lost ? 3 : 8, { title: won ? '¡Jaque mate! Ganaste' : lost ? 'Jaque mate de Punch' : why, sad: lost }), 1400);
  }

  // Cuando le toca a Punch, piensa en segundo plano y mueve.
  const fen = game.fen();
  useEffect(() => {
    if (!level || mine || over) return undefined;
    const id = ++turn.current;
    const began = Date.now();
    worker.current.onmessage = ({ data }) => {
      if (data.id !== turn.current || !data.move) return;
      timer.current = setTimeout(() => { if (data.id !== turn.current) return; game.move(data.move); played(data.move.from, data.move.to); }, Math.max(0, 550 - (Date.now() - began)));
    };
    worker.current.postMessage({ id, fen, level });
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, level, side]);

  function undo() {
    turn.current += 1;
    game.undo();
    if (game.turn() !== side) game.undo();
    setLast([]);
    draw((n) => n + 1);
  }

  if (!level) return <div className="chess-setup">
    <h1 className="challenge-title">Elige a tu rival</h1>
    <div className="side-pick" role="group" aria-label="Tu color">{['w', 'b'].map((c) => <button type="button" key={c} className={`choice ${side === c ? 'is-selected' : ''}`} aria-pressed={side === c} onClick={() => setSide(c)}><span>Juego con {COLOR[c]}</span></button>)}</div>
    <div className="game-grid">{LEVELS.map((l) => <button type="button" key={l.id} className="game-card is-rival" onClick={() => setLevel(l.id)}><Mascot clip={l.clip} /><b>{l.name}</b><span className="desc">{l.text}</span><span className="game-best">Ganas {l.xp} XP</span></button>)}</div>
  </div>;

  // Notación en español: Caballo, Alfil, Torre, Dama y Rey
  const moves = game.history().map((m) => m.replace(/[NBRQK]/g, (x) => ({ N: 'C', B: 'A', R: 'T', Q: 'D', K: 'R' })[x]));
  const status = over ? '' : mine ? (game.isCheck() ? '¡Estás en jaque! Salva a tu rey.' : 'Te toca.') : 'Punch está pensando…';
  return <div className="with-board chess-game">
    <div>
      <p className={`chess-status ${mine && game.isCheck() ? 'is-check' : ''}`} role="status">{status}</p>
      <ol className="chess-moves" aria-label="Jugadas">{moves.reduce((rows, m, i) => (i % 2 ? [...rows.slice(0, -1), [...rows.at(-1), m]] : [...rows, [m]]), []).slice(-6).map((r, i, all) => { const n = Math.ceil(moves.length / 2) - all.length + i + 1; return <li key={n}><b>{n}.</b> {r.join('  ')}</li>; })}</ol>
      <div className="chess-tools">
        <button type="button" className="btn btn-outline btn-sm is-muted" disabled={over || moves.length < (side === 'w' ? 1 : 2)} onClick={undo}>Deshacer</button>
        <button type="button" className="btn btn-outline btn-sm is-muted" disabled={over} onClick={() => (giving ? onEnd(wins, moves.length > 12 ? 3 : 0, { title: 'Partida terminada', sad: true }) : setGiving(true))}>{giving ? '¿Seguro?' : 'Rendirme'}</button>
      </div>
    </div>
    <Board fen={fen} flip={side === 'b'} last={last} legal={mine && !over ? (sq) => [...new Set(game.moves({ square: sq, verbose: true }).map((m) => m.to))] : undefined} onMove={(from, to) => { setGiving(false); game.move({ from, to, promotion: 'q' }); played(from, to); }} />
  </div>;
}
