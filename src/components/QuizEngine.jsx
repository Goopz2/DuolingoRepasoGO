import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon';
import ChoiceQuestion from './ChoiceQuestion';
import MultiQuestion from './MultiQuestion';
import OrderQuestion from './OrderQuestion';
import ComboPop, { comboMoment } from './ComboPop';
import Rich from './Rich';
import { Quiet } from '../mascot/cast';
import TeachCard from './challenges/TeachCard';
import WriteQuestion from './challenges/WriteQuestion';
import TilesQuestion from './challenges/TilesQuestion';
import MatchQuestion from './challenges/MatchQuestion';
import ChessQuestion from './challenges/ChessQuestion';
import CodeQuestion from './challenges/CodeQuestion';
import Plot from './challenges/Plot';
import Speech from './Speech';
import { playSound } from '../utils/audio';
import { SELF_GRADED, answerText, grade, isReady } from '../lib/answers';
import { asksMeaning } from '../lib/rich';
import { realize } from '../content/generators';
import { isTrueFalse, questionId, shuffle, withShuffledOptions } from '../utils/questions';

const PRAISE = ['¡Excelente!', '¡Muy bien!', '¡Correcto!', '¡Genial!', '¡Bien hecho!'];
const HINTS = { order: 'Toca las fichas en el orden correcto', multi: 'Puede haber varias respuestas', write: 'Escribe y presiona Enter', gap: 'Toca las fichas para llenar los espacios', build: 'Toca las palabras en orden', match: 'Toca una ficha de cada lado', chess: 'Toca la pieza y luego su destino', code: 'Ejecuta las veces que quieras: no pierdes vidas', plot: 'Mueve la bolita', teach: '' };
const toggle = (list, i) => (list.includes(i) ? list.filter((x) => x !== i) : [...list, i]);

export default function QuizEngine({ data, initialItems, meta, state, onProgress, onFinish, onClose }) {
  const [items, setItems] = useState(() => initialItems || []);
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState(null); // respuesta en curso; su forma depende del tipo de reto
  const [verdict, setVerdict] = useState(null); // null mientras responde, después true o false
  const [shown, setShown] = useState(1); // pasos visibles de un ejemplo resuelto
  const [correct, setCorrect] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [repeated, setRepeated] = useState(new Set());
  const source = items[index];
  // Las opciones se mezclan (y los números cambian) cada vez que aparece la pregunta.
  const item = useMemo(() => withShuffledOptions(realize(source)), [source, index]);
  const bank = useMemo(() => (item?.type === 'order' ? shuffle(item.items.map((_, i) => i)) : []), [item]);
  const exam = meta.mode === 'exam';
  const teach = item?.type === 'teach';
  const self = SELF_GRADED.includes(item?.type);
  const checked = verdict !== null;
  const total = useMemo(() => items.filter((x) => x.type !== 'teach').length, [items]);

  const ready = isReady(item, value);
  const moreSteps = teach && item.steps && shown < item.steps.length;

  function advance(summary) {
    if (index >= items.length - 1) { onFinish({ correct, total, answers, hearts, combo: bestCombo, ...summary }); return; }
    // Se limpia junto con el cambio de reto: cada tipo guarda su respuesta con otra forma.
    setIndex((i) => i + 1);
    setValue(null);
    setVerdict(null);
    setShown(1);
    playSound('tap', state.sound);
  }

  // forced: resultado de los retos que se califican solos (código, ajedrez, parejas).
  function check(forced) {
    if (!item || checked || teach) return;
    if (forced === undefined && (self || !ready)) return;
    const ok = forced ?? grade(item, value);
    setVerdict(ok);
    const id = questionId(data, source);
    const nextAnswers = [...answers, { m: item.m, ok, id }];
    const nextCorrect = correct + (ok ? 1 : 0);
    const nextHearts = ok ? hearts : Math.max(0, hearts - 1);
    const nextCombo = ok ? combo + 1 : 0;
    const nextBest = Math.max(bestCombo, nextCombo);
    setAnswers(nextAnswers);
    setCorrect(nextCorrect);
    setHearts(nextHearts);
    setCombo(nextCombo);
    setBestCombo(nextBest);
    onProgress(source, id, ok);
    playSound(exam ? 'tap' : ok ? 'correct' : 'wrong', state.sound);
    // En lecciones, el reto fallado vuelve una vez al final (como en Duolingo).
    if (!ok && meta.mode === 'lesson' && !repeated.has(id)) {
      setRepeated((r) => new Set([...r, id]));
      setItems((arr) => [...arr, source]);
    }
    if (exam) setTimeout(() => advance({ correct: nextCorrect, answers: nextAnswers, hearts: nextHearts, combo: nextBest }), 80);
  }

  function primary() {
    if (moreSteps) { setShown((n) => n + 1); playSound('tap', state.sound); return; }
    if (teach || (checked && !exam)) advance();
    else check();
  }

  // Atajos de teclado: 1–9 eligen opción, Enter comprueba / continúa.
  const keyRef = useRef();
  keyRef.current = (e) => {
    if (e.target.closest?.('textarea, input, select, [role="button"], .board')) return;
    if (e.key === 'Enter') {
      if (e.target.closest?.('.lesson-foot .btn')) return; // el propio botón ya responde a Enter
      if (checked || teach || (ready && !self)) { e.preventDefault(); primary(); }
      return;
    }
    if (checked || !item?.o || ['gap', 'build'].includes(item.type)) return;
    const n = Number(e.key) - 1;
    if (!Number.isInteger(n) || n < 0 || n >= item.o.length) return;
    setValue((v) => (item.type === 'multi' ? toggle(v || [], n) : n));
  };
  useEffect(() => {
    const handler = (e) => keyRef.current(e);
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  if (!item) {
    return <div className="empty-state">
      <h2>No hay retos disponibles</h2>
      <p>Esta sesión no encontró preguntas válidas. Vuelve a la ruta e intenta otra actividad.</p>
      <button className="btn" onClick={onClose}>Volver</button>
    </div>;
  }

  const pct = Math.round(((index + (checked ? 1 : 0)) / Math.max(1, items.length)) * 100);
  const showResult = checked && !exam;
  const ok = verdict === true;
  const mood = showResult ? ok : undefined;
  // En un examen no hay ayudas, y si preguntan el significado tampoco (salvo en idiomas).
  const links = !exam && data.rich && (data.hints === 'always' || !asksMeaning(item.q));
  const common = { item, locked: checked, ok: mood, links };
  const hint = HINTS[item.type] ?? (isTrueFalse(item) ? 'Usa las teclas 1 y 2 para responder' : 'Usa las teclas 1–4 para responder');
  const chosen = value || [];

  const body = teach ? <TeachCard item={item} shown={shown} />
    : item.type === 'order' ? <OrderQuestion {...common} bank={bank} chosen={chosen} onPick={(i) => setValue([...chosen, i])} onRemove={(pos) => setValue(chosen.filter((_, i) => i !== pos))} onUndo={() => setValue(chosen.slice(0, -1))} onReset={() => setValue([])} showResult={showResult} />
    : item.type === 'multi' ? <MultiQuestion {...common} selected={chosen} onToggle={(i) => setValue(toggle(chosen, i))} showResult={showResult} />
    : item.type === 'write' ? <WriteQuestion {...common} value={value} onChange={setValue} onEnter={primary} />
    : item.type === 'gap' || item.type === 'build' ? <TilesQuestion {...common} value={value} onChange={setValue} />
    : item.type === 'match' ? <MatchQuestion pairs={item.pairs} title={item.q} sound={state.sound} english={data.hints === 'always'} onDone={(misses) => check(misses <= 1)} />
    : item.type === 'chess' ? <ChessQuestion {...common} sound={state.sound} reveal={showResult && !ok} onDone={check} />
    : item.type === 'code' ? <CodeQuestion {...common} onDone={check} />
    : item.type === 'plot' ? <div className="with-board"><div><h1 className="challenge-title">Encuentra el punto</h1><Speech ok={mood} text={item.q}><Rich links={links}>{item.q}</Rich></Speech></div><Plot plot={item.plot} value={value} onChange={setValue} locked={checked} /></div>
    : <ChoiceQuestion {...common} selected={value} onSelect={setValue} showResult={showResult} />;

  const label = showResult ? (index === items.length - 1 ? 'Ver resultado' : 'Continuar') : moreSteps ? 'Siguiente paso' : teach ? 'Continuar' : exam ? 'Siguiente' : 'Comprobar';

  return <div className="lesson">
    <header className="lesson-head">
      <button className="icon-btn" onClick={onClose} aria-label="Salir de la lección"><Icon name="close" size={26} /></button>
      <div className={`progress ${pct ? '' : 'is-empty'}`}><i style={{ width: `${pct}%` }} /></div>
      {exam
        ? <span className="lesson-stat count">{index + 1}/{items.length}</span>
        : <span className="lesson-stat hearts"><Icon name="heart" size={26} />{hearts}</span>}
    </header>

    <main className="lesson-main">
      <div className={`lesson-stage is-${item.type || 'choice'}`} key={index}>
        {!exam && combo >= 2 && !checked && !teach && <span className="combo-tag"><Icon name="flame" size={18} /> {combo} seguidas</span>}
        {exam && index === 0 && <div className="exam-note"><Icon name="info" size={20} /> Modo simulacro: verás tus aciertos al terminar.</div>}
        <Quiet.Provider value={showResult && ok && comboMoment(combo)}>{body}</Quiet.Provider>
      </div>
    </main>

    {/* El que pasa volando va fuera de la barra, que se mueve al aparecer; el que se asoma sale de detrás de ella */}
    {showResult && ok && combo === 3 && <ComboPop key={`${index}-${combo}`} combo={combo} />}
    <footer className={`lesson-foot ${showResult ? (ok ? 'is-correct' : 'is-wrong') : ''}`}>
      {showResult && ok && combo !== 3 && comboMoment(combo) && <ComboPop key={`${index}-${combo}`} combo={combo} />}
      <div className="lesson-foot-inner">
        {showResult
          ? <div className="feedback" role="status">
            <span className="feedback-icon"><Icon name={ok ? 'check' : 'close'} size={44} /></span>
            <div>
              <h3>{ok ? PRAISE[index % PRAISE.length] : item.type === 'code' ? 'Compara con la solución' : item.type === 'match' ? 'Ya casi: revisa las que confundiste' : 'Solución correcta:'}</h3>
              {!ok && !['code', 'match'].includes(item.type) && <p><b><Rich links={false}>{answerText(item)}</Rich></b></p>}
              {item.e && <p><Rich>{item.e}</Rich></p>}
            </div>
          </div>
          : <span className="foot-hint">{exam ? `${meta.title} · reto ${index + 1}` : hint}</span>}
        {self && !checked
          ? <button className="btn btn-outline is-muted" onClick={() => check(false)}>{exam ? 'Saltar' : item.type === 'code' ? 'Ver solución' : 'No lo sé'}</button>
          : <button className="btn" disabled={!ready && !checked && !teach} onClick={primary}>{label}</button>}
      </div>
    </footer>
  </div>;
}
