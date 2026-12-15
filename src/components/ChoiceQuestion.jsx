import Icon from './Icon';
import Speech from './Speech';
import { isTrueFalse } from '../utils/questions';

export default function ChoiceQuestion({ item, selected, onSelect, locked, showResult, ok }) {
  const isCase = item.type === 'case';
  // Opciones cortas: en cuadrícula, para llenar el ancho y que todo quepa sin desplazarse.
  const layout = isTrueFalse(item) ? 'is-two' : item.o.length === 4 && item.o.every((x) => x.length <= 90) ? 'is-grid' : '';
  return <>
    <h1 className="challenge-title">{isCase ? 'Lee el caso y responde' : isTrueFalse(item) ? '¿Verdadero o falso?' : 'Elige la respuesta correcta'}</h1>
    {isCase && <div className="scenario">
      <div className="scenario-label"><Icon name="case" size={18} /> Caso</div>
      {item.scenario}
    </div>}
    <Speech ok={showResult ? ok : undefined}>{item.q}</Speech>
    <div className={`choices ${layout}`}>
      {item.o.map((option, i) => {
        let cls = selected === i ? 'is-selected' : '';
        if (showResult) cls = i === item.a ? 'is-correct' : selected === i ? 'is-wrong' : 'is-dim';
        return (
          <button key={i} disabled={locked} className={`choice ${cls}`} onClick={() => onSelect(i)}>
            <span className="choice-key">{i + 1}</span>
            <span>{option}</span>
          </button>
        );
      })}
    </div>
  </>;
}
