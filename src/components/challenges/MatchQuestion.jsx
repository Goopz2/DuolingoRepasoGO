import { useEffect, useMemo, useRef, useState } from 'react';
import Rich from '../Rich';
import { shuffle } from '../../utils/questions';
import { playSound } from '../../utils/audio';
import { speak } from '../../lib/speech';

// Unir parejas. Se aprueba con un tropiezo como máximo.
export default function MatchQuestion({ pairs, title = 'Une cada pareja', sound, english, onDone, onMiss, compact }) {
  const left = useMemo(() => shuffle(pairs.map((_, i) => i)), [pairs]);
  const right = useMemo(() => shuffle(pairs.map((_, i) => i)), [pairs]);
  const [pick, setPick] = useState(null); // [lado, índice]
  const [done, setDone] = useState([]);
  const [wrong, setWrong] = useState(null);
  const misses = useRef(0);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const text = (side, i) => String(pairs[i][side]);
  // Dos fichas con el mismo texto valen igual
  const fits = (a, b) => text(1, a) === text(1, b) || text(0, a) === text(0, b);

  function tap(side, i) {
    if (wrong || done.some(([s, n]) => s === side && n === i)) return;
    if (english && side === 0) speak(text(0, i));
    if (!pick || pick[0] === side) { playSound('tap', sound); setPick([side, i]); return; }
    const other = pick[1];
    if (fits(i, other)) {
      const next = [...done, [side, i], pick];
      playSound('correct', sound);
      setDone(next);
      setPick(null);
      if (next.length === pairs.length * 2) timer.current = setTimeout(() => onDone(misses.current), 350);
    } else {
      misses.current += 1;
      onMiss?.();
      playSound('wrong', sound);
      setWrong([[side, i], pick]);
      timer.current = setTimeout(() => { setWrong(null); setPick(null); }, 550);
    }
  }
  const cls = (side, i) => {
    const is = (list) => list?.some(([s, n]) => s === side && n === i);
    return is(done) ? 'is-done' : is(wrong) ? 'is-wrong' : pick?.[0] === side && pick[1] === i ? 'is-selected' : '';
  };
  return <>
    {!compact && <h1 className="challenge-title">{title}</h1>}
    <div className="match-grid">
      {[left, right].map((list, side) => <div key={side}>
        {list.map((i) => <button type="button" key={i} className={`choice ${cls(side, i)}`} disabled={cls(side, i) === 'is-done'} onClick={() => tap(side, i)}><span><Rich links={false}>{text(side, i)}</Rich></span></button>)}
      </div>)}
    </div>
  </>;
}
