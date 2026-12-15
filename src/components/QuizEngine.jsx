import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon';
import ChoiceQuestion from './ChoiceQuestion';
import MultiQuestion from './MultiQuestion';
import OrderQuestion from './OrderQuestion';
import ComboPop, { comboMoment } from './ComboPop';
import { playSound } from '../utils/audio';
import { isTrueFalse, questionId, shuffle, withShuffledOptions } from '../utils/questions';

const PRAISE = ['¡Excelente!', '¡Muy bien!', '¡Correcto!', '¡Genial!', '¡Bien hecho!'];

function correctAnswerText(item) {
  if (item.type === 'order') return item.items.join(' → ');
  if (item.type === 'multi') return item.a.map((i) => item.o[i]).join(' · ');
  return item.o?.[item.a];
}

export default function QuizEngine({ data, initialItems, meta, state, onProgress, onFinish, onClose }) {
  const [items, setItems] = useState(() => initialItems || []);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [multi, setMulti] = useState([]);
  const [chosen, setChosen] = useState([]);
  const [bank, setBank] = useState([]);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [repeated, setRepeated] = useState(new Set());
  const source = items[index];
  // Las opciones se mezclan cada vez que aparece la pregunta (también al repetir un fallo).
  const item = useMemo(() => withShuffledOptions(source), [source, index]);
  const exam = meta.mode === 'exam';

  useEffect(() => {
    setSelected(null);
    setMulti([]);
    setChosen([]);
    setChecked(false);
    setBank(item?.type === 'order' ? shuffle(item.items.map((_, i) => i)) : []);
  }, [index, item]);

  const answerReady = item?.type === 'order' ? chosen.length === item.items.length : item?.type === 'multi' ? multi.length > 0 : selected !== null;
  const ok = useMemo(() => {
    if (!item) return false;
    if (item.type === 'order') return item.items.every((_, i) => chosen[i] === i);
    if (item.type === 'multi') return [...multi].sort((a, b) => a - b).join(',') === [...item.a].sort((a, b) => a - b).join(',');
    return selected === item.a;
  }, [item, selected, multi, chosen]);

  function check() {
    if (!item || !answerReady || checked) return;
    setChecked(true);
    const id = questionId(data, source);
    const nextAnswers = [...answers, { m: item.m, ok, id }];
    const nextCorrect = correct + (ok ? 1 : 0);
    const nextHearts = ok ? hearts : Math.max(0, hearts - 1);
    const nextCombo = ok ? combo + 1 : 0;
    const nextBestCombo = Math.max(bestCombo, nextCombo);

    setAnswers(nextAnswers);
    setCorrect(nextCorrect);
    setHearts(nextHearts);
    setCombo(nextCombo);
    setBestCombo(nextBestCombo);
    onProgress(source, id, ok);

    if (ok) {
      playSound('correct', state.sound);
    } else {
      playSound('wrong', state.sound);
      // En lecciones, el reto fallado vuelve una vez al final (como en Duolingo).
      if (meta.mode === 'lesson' && id && !repeated.has(id)) {
        setRepeated((r) => new Set([...r, id]));
        setItems((arr) => [...arr, source]);
      }
    }

    if (exam) {
      if (index >= items.length - 1) {
        setTimeout(() => onFinish({ correct: nextCorrect, total: items.length, answers: nextAnswers, hearts: nextHearts, combo: nextBestCombo }), 80);
      } else {
        setTimeout(() => { setIndex((i) => i + 1); playSound('tap', state.sound); }, 80);
      }
    }
  }

  function next() {
    if (index >= items.length - 1) {
      onFinish({ correct, total: items.length, answers, hearts, combo: bestCombo });
      return;
    }
    setIndex((i) => i + 1);
    playSound('tap', state.sound);
  }

  const primary = checked && !exam ? next : check;

  // Atajos de teclado: 1–9 eligen opción, Enter comprueba / continúa.
  const keyRef = useRef();
  keyRef.current = (e) => {
    if (e.target.closest?.('textarea, input, select')) return;
    if (e.key === 'Enter') {
      if (checked || answerReady) { e.preventDefault(); primary(); }
      return;
    }
    if (checked || !item || item.type === 'order') return;
    const n = Number(e.key) - 1;
    if (!Number.isInteger(n) || n < 0 || n >= (item.o?.length || 0)) return;
    if (item.type === 'multi') setMulti((a) => (a.includes(n) ? a.filter((x) => x !== n) : [...a, n]));
    else setSelected(n);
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
  const footClass = showResult ? (ok ? 'is-correct' : 'is-wrong') : '';
  const hint = item.type === 'order' ? 'Toca las fichas en el orden correcto' : item.type === 'multi' ? 'Puede haber varias respuestas' : isTrueFalse(item) ? 'Usa las teclas 1 y 2 para responder' : 'Usa las teclas 1–4 para responder';

  return <div className="lesson">
    <header className="lesson-head">
      <button className="icon-btn" onClick={onClose} aria-label="Salir de la lección"><Icon name="close" size={26} /></button>
      <div className={`progress ${pct ? '' : 'is-empty'}`}><i style={{ width: `${pct}%` }} /></div>
      {exam
        ? <span className="lesson-stat count">{index + 1}/{items.length}</span>
        : <span className="lesson-stat hearts"><Icon name="heart" size={26} />{hearts}</span>}
    </header>

    <main className="lesson-main">
      <div className="lesson-stage" key={index}>
        {!exam && combo >= 2 && !checked && <span className="combo-tag"><Icon name="flame" size={18} /> {combo} seguidas</span>}
        {exam && index === 0 && <div className="exam-note"><Icon name="info" size={20} /> Modo simulacro: verás tus aciertos al terminar.</div>}
        {item.type === 'order'
          ? <OrderQuestion item={item} bank={bank} chosen={chosen} onPick={(idx) => setChosen((c) => [...c, idx])} onRemove={(pos) => setChosen((c) => c.filter((_, i) => i !== pos))} onUndo={() => setChosen((c) => c.slice(0, -1))} onReset={() => setChosen([])} locked={checked} showResult={showResult} ok={ok} />
          : item.type === 'multi'
            ? <MultiQuestion item={item} selected={multi} onToggle={(i) => setMulti((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]))} locked={checked} showResult={showResult} ok={ok} />
            : <ChoiceQuestion item={item} selected={selected} onSelect={setSelected} locked={checked} showResult={showResult} ok={ok} />}
      </div>
    </main>

    <footer className={`lesson-foot ${footClass}`}>
      {showResult && ok && comboMoment(combo) && <ComboPop key={`${index}-${combo}`} combo={combo} />}
      <div className="lesson-foot-inner">
        {showResult
          ? <div className="feedback" role="status">
            <span className="feedback-icon"><Icon name={ok ? 'check' : 'close'} size={44} /></span>
            <div>
              <h3>{ok ? PRAISE[index % PRAISE.length] : 'Solución correcta:'}</h3>
              {!ok && <p><b>{correctAnswerText(item)}</b></p>}
              {item.e && <p>{item.e}</p>}
            </div>
          </div>
          : <span className="foot-hint">{exam ? `${meta.title} · reto ${index + 1}` : hint}</span>}
        <button className="btn" disabled={!answerReady && !checked} onClick={primary}>
          {showResult ? (index === items.length - 1 ? 'Ver resultado' : 'Continuar') : exam ? 'Siguiente' : 'Comprobar'}
        </button>
      </div>
    </footer>
  </div>;
}
