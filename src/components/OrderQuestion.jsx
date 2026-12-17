import Icon from './Icon';
import Speech from './Speech';
import Rich from './Rich';

export default function OrderQuestion({ item, bank, chosen, onPick, onRemove, onUndo, onReset, locked, showResult, ok, links }) {
  const code = item.lang ? 'is-code' : '';
  const show = (text) => (item.lang ? text : <Rich links={false}>{text}</Rich>);
  const right = (i) => item.items[chosen[i]] === item.items[i];
  return <>
    <h1 className="challenge-title">{item.lang ? 'Ordena el código' : 'Ordena los pasos'}</h1>
    <Speech ok={showResult ? ok : undefined} text={item.q}><Rich links={links}>{item.q}</Rich></Speech>
    <ol className="order-slots">
      {item.items.map((_, i) => (
        <li key={i} className="order-slot">
          <span className="num">{i + 1}</span>
          {chosen[i] != null
            ? <button className={`tile ${code}`} disabled={locked} onClick={() => onRemove(i)}>{show(item.items[chosen[i]])}</button>
            : <span className="placeholder">Paso {i + 1}</span>}
          {showResult && chosen[i] != null && <span className={`result ${right(i) ? 'ok' : 'bad'}`}>{right(i) ? 'Bien' : 'Revisa'}</span>}
        </li>
      ))}
    </ol>
    <div className="tile-bank">
      {bank.map((idx) => {
        const used = chosen.includes(idx);
        return <button key={idx} className={`tile ${code} ${used ? 'is-used' : ''}`} disabled={locked || used} onClick={() => onPick(idx)}>{show(item.items[idx])}</button>;
      })}
    </div>
    {!locked && chosen.length > 0 && <div className="order-tools">
      <button className="btn btn-outline is-muted btn-sm" onClick={onUndo}><Icon name="undo" size={16} /> Deshacer</button>
      <button className="btn btn-outline is-muted btn-sm" onClick={onReset}><Icon name="reset" size={16} /> Reiniciar</button>
    </div>}
  </>;
}
