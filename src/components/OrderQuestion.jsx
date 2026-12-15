import Icon from './Icon';
import Speech from './Speech';

export default function OrderQuestion({ item, bank, chosen, onPick, onRemove, onUndo, onReset, locked, showResult, ok }) {
  return <>
    <h1 className="challenge-title">Ordena los pasos</h1>
    <Speech ok={showResult ? ok : undefined}>{item.q}</Speech>
    <ol className="order-slots">
      {item.items.map((_, i) => (
        <li key={i} className="order-slot">
          <span className="num">{i + 1}</span>
          {chosen[i] != null
            ? <button className="tile" disabled={locked} onClick={() => onRemove(i)}>{item.items[chosen[i]]}</button>
            : <span className="placeholder">Paso {i + 1}</span>}
          {showResult && chosen[i] != null && <span className={`result ${chosen[i] === i ? 'ok' : 'bad'}`}>{chosen[i] === i ? 'Bien' : 'Revisa'}</span>}
        </li>
      ))}
    </ol>
    <div className="tile-bank">
      {bank.map((idx) => {
        const used = chosen.includes(idx);
        return <button key={idx} className={`tile ${used ? 'is-used' : ''}`} disabled={locked || used} onClick={() => onPick(idx)}>{item.items[idx]}</button>;
      })}
    </div>
    {!locked && chosen.length > 0 && <div className="order-tools">
      <button className="btn btn-outline is-muted btn-sm" onClick={onUndo}><Icon name="undo" size={16} /> Deshacer</button>
      <button className="btn btn-outline is-muted btn-sm" onClick={onReset}><Icon name="reset" size={16} /> Reiniciar</button>
    </div>}
  </>;
}
