import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import Gem from '../../components/Gem';
import Rich, { Code, Words } from '../../components/Rich';
import Board from '../../components/challenges/Board';
import MatchQuestion from '../../components/challenges/MatchQuestion';
import ChessGame from './ChessGame';
import Lab from './Lab';
import { GAMES, quickItems, wordPairs } from './list';
import { mental, realize } from '../../content/generators';
import { english } from '../../content/english';
import { sameAnswer } from '../../lib/answers';
import { speak } from '../../lib/speech';
import { shuffle, withShuffledOptions } from '../../utils/questions';
import { playSound } from '../../utils/audio';

// Cuenta regresiva. penalty(s) quita segundos; al llegar a cero llama a onEnd una sola vez.
function useCountdown(seconds, onEnd) {
  const [left, setLeft] = useState(seconds);
  const end = useRef(0);
  const over = useRef(false);
  const done = useRef(onEnd);
  done.current = onEnd;
  useEffect(() => {
    end.current = Date.now() + seconds * 1000;
    over.current = false;
    const t = setInterval(() => {
      const s = Math.max(0, (end.current - Date.now()) / 1000);
      setLeft(s);
      if (!s && !over.current) { over.current = true; clearInterval(t); done.current(); }
    }, 100);
    return () => clearInterval(t);
  }, [seconds]);
  return [left, (s) => { end.current -= s * 1000; }];
}
const TimeBar = ({ left, total, score }) => <div className={`time-bar ${left < 10 ? 'is-low' : ''}`}>
  <Icon name="clock" size={24} /><div className="progress"><i style={{ width: `${(left / total) * 100}%` }} /></div><b>{Math.ceil(left)}</b><span className="game-score"><Icon name="check" size={20} />{score}</span>
</div>;

// Opciones rápidas: muestra un instante si estuvo bien y pasa a la siguiente.
function Options({ options, right, onAnswer, sound }) {
  const [pick, setPick] = useState(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const tap = (i) => {
    if (pick !== null) return;
    setPick(i);
    playSound(i === right ? 'correct' : 'wrong', sound);
    timer.current = setTimeout(() => onAnswer(i === right), i === right ? 350 : 1100);
  };
  return <div className={`choices ${options.length === 4 ? 'is-grid' : ''}`}>
    {options.map((o, i) => <button type="button" key={i} className={`choice ${pick === null ? '' : i === right ? 'is-correct' : i === pick ? 'is-wrong' : 'is-dim'}`} disabled={pick !== null} onClick={() => tap(i)}><span><Rich links={false}>{o}</Rich></span></button>)}
  </div>;
}

function Rush({ data, sound, onEnd }) {
  const deck = useMemo(() => shuffle(quickItems(data)), [data]);
  const [n, setN] = useState(0);
  const score = useRef(0);
  const [left, lose] = useCountdown(60, () => onEnd(score.current, Math.min(20, score.current * 2)));
  const [typed, setTyped] = useState('');
  const [wrong, setWrong] = useState(null);
  const item = useMemo(() => withShuffledOptions(realize(deck[n % deck.length])), [deck, n]);
  const answer = (ok) => { if (ok) score.current += 1; else lose(3); setTyped(''); setWrong(null); setN((x) => x + 1); };
  const send = () => {
    if (!typed.trim() || wrong) return;
    const ok = sameAnswer(typed, item.ans);
    playSound(ok ? 'correct' : 'wrong', sound);
    if (ok) answer(true); else { setWrong(item.ans[0]); setTimeout(() => answer(false), 1100); }
  };
  return <>
    <TimeBar left={left} total={60} score={score.current} />
    <div className="game-stage" key={n}>
      <h1 className="challenge-title"><Rich links={false}>{item.q}</Rich></h1>
      {item.code && <Code lang={item.lang}>{item.code}</Code>}
      {item.fen && <div className="board-inline"><Board fen={item.fen} marks={item.marks} /></div>}
      {item.o ? <Options options={item.o} right={item.a} onAnswer={answer} sound={sound} />
        : <form className="quick-write" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <input autoFocus className={`input ${wrong ? 'is-wrong' : ''}`} value={wrong ? `Era ${wrong}` : typed} onChange={(e) => setTyped(e.target.value)} inputMode="text" autoComplete="off" placeholder={item.hint || 'Tu respuesta'} aria-label="Tu respuesta" />
          <button className="btn" disabled={!typed.trim()}>Enviar</button>
        </form>}
    </div>
  </>;
}

function Pairs({ data, sound, onEnd }) {
  const rounds = useMemo(() => { const all = shuffle(wordPairs(data)); return [0, 1, 2].map((i) => all.slice(i * 5, i * 5 + 5)).filter((x) => x.length > 2); }, [data]);
  const [round, setRound] = useState(0);
  const [start] = useState(Date.now);
  const misses = useRef(0);
  const found = rounds.flat().length;
  const done = (m) => {
    misses.current += m;
    if (round < rounds.length - 1) { setRound(round + 1); return; }
    const secs = Math.round((Date.now() - start) / 1000);
    onEnd(Math.max(5, found * 10 + Math.max(0, found * 8 - secs) - misses.current * 5), Math.max(5, 15 - misses.current));
  };
  return <div className="game-stage">
    <h1 className="challenge-title">Une cada palabra con su significado <small className="round">{round + 1} de {rounds.length}</small></h1>
    <MatchQuestion key={round} compact pairs={rounds[round]} sound={sound} onDone={done} />
  </div>;
}

function Mental({ sound, onEnd }) {
  const score = useRef(0);
  const [left, lose] = useCountdown(60, () => onEnd(score.current, Math.min(20, score.current)));
  const [task, setTask] = useState(() => mental(1));
  const [typed, setTyped] = useState('');
  const [flash, setFlash] = useState('');
  const level = 1 + Math.floor(score.current / 4);
  const press = (k) => {
    if (flash) return;
    const next = k === '⌫' ? typed.slice(0, -1) : (typed + k).slice(0, 5);
    setTyped(next);
    const want = String(task.a);
    if (next === want) {
      score.current += 1;
      playSound('correct', sound);
      setFlash('good');
      setTimeout(() => { setFlash(''); setTyped(''); setTask(mental(1 + Math.floor(score.current / 4))); }, 220);
    } else if (next.length >= want.length) {
      playSound('wrong', sound);
      lose(2);
      setFlash('bad');
      setTimeout(() => { setFlash(''); setTyped(''); }, 350);
    }
  };
  const keys = useRef();
  keys.current = (e) => { if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('⌫'); };
  useEffect(() => { const on = (e) => keys.current(e); window.addEventListener('keydown', on); return () => window.removeEventListener('keydown', on); }, []);
  return <>
    <TimeBar left={left} total={60} score={score.current} />
    <div className="game-stage mental">
      <span className="eyebrow">Nivel {level}</span>
      <p className={`mental-task is-${flash}`}>{task.q} = <b>{typed || '?'}</b></p>
      <div className="keypad">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k, i) => (k ? <button type="button" key={k} className="tile" onClick={() => press(k)} aria-label={k === '⌫' ? 'Borrar' : k}>{k}</button> : <span key={i} />))}</div>
    </div>
  </>;
}

const anySquare = (not) => { let s; do s = 'abcdefgh'[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8)); while (s === not); return s; };
function Squares({ sound, onEnd }) {
  const score = useRef(0);
  const [left] = useCountdown(45, () => onEnd(score.current, Math.min(20, score.current)));
  const [goal, setGoal] = useState(() => anySquare());
  const [marks, setMarks] = useState({});
  const [flip, setFlip] = useState(false);
  const tap = (sq) => {
    const ok = sq === goal;
    playSound(ok ? 'correct' : 'wrong', sound);
    if (ok) { score.current += 1; setGoal(anySquare(goal)); }
    setMarks({ [sq]: ok ? 'good' : 'wrong' });
    setTimeout(() => setMarks({}), 300);
  };
  return <>
    <TimeBar left={left} total={45} score={score.current} />
    <div className="game-stage is-board">
      <p className="square-goal" aria-live="polite">Toca <b>{goal}</b></p>
      <Board fen="8/8/8/8/8/8/8/8 w - - 0 1" flip={flip} coords={false} marks={marks} onSquare={tap} />
      <button type="button" className="btn btn-outline btn-sm" onClick={() => setFlip(!flip)}>Ver desde las {flip ? 'blancas' : 'negras'}</button>
    </div>
  </>;
}

const VOCAB = Object.entries(english.glossary).map(([k, v]) => [k.split('|')[0], v[0].replace(/\s*\(.*\)/, '').split(';')[0]]);
function Ear({ sound, onEnd }) {
  const rounds = useMemo(() => shuffle(VOCAB).slice(0, 12).map(([word, means]) => { const o = shuffle([means, ...shuffle(VOCAB.filter(([, x]) => x !== means)).slice(0, 3).map((x) => x[1])]); return { word, o, right: o.indexOf(means) }; }), []);
  const [n, setN] = useState(0);
  const score = useRef(0);
  const { word, o, right } = rounds[n];
  useEffect(() => { const t = setTimeout(() => speak(word), 250); return () => clearTimeout(t); }, [word]);
  const answer = (ok) => { if (ok) score.current += 1; if (n === rounds.length - 1) onEnd(score.current, score.current); else setN(n + 1); };
  return <div className="game-stage" key={n}>
    <h1 className="challenge-title">¿Qué oyes? <small className="round">{n + 1} de {rounds.length}</small></h1>
    <div className="listen"><button type="button" className="btn btn-secondary" onClick={() => speak(word)} aria-label="Escuchar otra vez"><Icon name="volume" size={38} /></button></div>
    <Options options={o} right={right} onAnswer={answer} sound={sound} />
  </div>;
}

const VIEWS = { rush: Rush, pairs: Pairs, mental: Mental, squares: Squares, ear: Ear, chess: ChessGame, lab: Lab };

// onFinish(id, puntaje, xp) → { xp, record }
export default function Game({ id, course, sound, onFinish, onClose }) {
  const [turn, setTurn] = useState(0);
  const [end, setEnd] = useState(null);
  const info = GAMES.find((g) => g.id === id);
  const View = VIEWS[id];
  const finish = useCallback((score, xp, extra) => { playSound('complete', sound); setEnd({ score, ...extra, ...onFinish(id, score, xp) }); }, [id, onFinish, sound]);
  return <Words.Provider value={{ rich: course.data.rich }}><div className="layer-page game">
    <header className="layer-head">
      <button className="icon-btn" onClick={onClose} aria-label="Salir del juego"><Icon name="close" size={26} /></button>
      <div className="titles"><h2>{info.name}</h2></div>
    </header>
    {end ? <main className="game-end">
      <Mascot clip={end.sad ? 'hug' : end.record ? 'celebrate' : 'clap'} />
      <h1 className="result-title">{end.title || (end.record ? '¡Nuevo récord!' : '¡Bien jugado!')}</h1>
      <div className="stat-boxes">
        <div className="stat-box"><span>XP</span><div><Icon name="bolt" size={22} />{end.xp}</div></div>
        {end.gems > 0 && <div className="stat-box gems"><span>Gemas</span><div><Gem size={26} />{end.gems}</div></div>}
        <div className="stat-box green"><span>{info.unit}</span><div><Icon name="check" size={22} />{end.score}</div></div>
        <div className="stat-box blue"><span>Récord</span><div><Icon name="trophy" size={22} />{end.best}</div></div>
      </div>
      {!end.xp && <p className="game-cap">Ya ganaste toda la XP de juegos de hoy. Mañana vuelves a sumar.</p>}
      <button type="button" className="btn btn-wide" autoFocus onClick={() => { setEnd(null); setTurn(turn + 1); }}>Jugar otra vez</button>
      <button type="button" className="btn btn-ghost" onClick={onClose}>Salir</button>
    </main> : <main className="layer-body"><View key={turn} data={course.data} course={course} sound={sound} onEnd={finish} /></main>}
  </div></Words.Provider>;
}
