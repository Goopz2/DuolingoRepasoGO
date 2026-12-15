import Icon from './Icon';
import Speech from './Speech';

export default function MultiQuestion({ item, selected, onToggle, locked, showResult, ok }) {
  return <>
    <h1 className="challenge-title">Marca todas las correctas</h1>
    <Speech ok={showResult ? ok : undefined}>{item.q}</Speech>
    <div className="choices">
      {item.o.map((option, i) => {
        const on = selected.includes(i);
        let cls = on ? 'is-selected' : '';
        if (showResult) cls = item.a.includes(i) ? 'is-correct' : on ? 'is-wrong' : 'is-dim';
        return (
          <button key={i} disabled={locked} className={`choice ${cls}`} onClick={() => onToggle(i)} aria-pressed={on}>
            <span className="check-box">{(on || (showResult && item.a.includes(i))) && <Icon name="check" size={18} />}</span>
            <span>{option}</span>
          </button>
        );
      })}
    </div>
  </>;
}
