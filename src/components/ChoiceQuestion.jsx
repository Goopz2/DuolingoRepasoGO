import Icon from './Icon';
import Figure from './challenges/Figure';
import Speech from './Speech';
import Board from './challenges/Board';
import Rich, { Code } from './Rich';
import { isTrueFalse } from '../utils/questions';

export default function ChoiceQuestion({ item, selected, onSelect, locked, showResult, ok, links }) {
  const isCase = item.type === 'case';
  // Opciones cortas: en cuadrícula, para llenar el ancho y que todo quepa sin desplazarse.
  const layout = isTrueFalse(item) ? 'is-two' : item.o.length === 4 && item.o.every((x) => x.length <= 90) ? 'is-grid' : '';
  return <>
    <h1 className="challenge-title">{isCase ? 'Lee el caso y responde' : isTrueFalse(item) ? '¿Verdadero o falso?' : 'Elige la respuesta correcta'}</h1>
    {isCase && <div className="scenario">
      <div className="scenario-label"><Icon name="case" size={18} /> Caso</div>
      <Rich links={links}>{item.scenario}</Rich>
    </div>}
    <Speech ok={showResult ? ok : undefined} text={item.q}><Rich links={links}>{item.q}</Rich></Speech>
    {item.fig && <Figure fig={item.fig} />}
    {item.code && <Code lang={item.lang}>{item.code}</Code>}
    {item.fen && <div className="board-inline"><Board fen={item.fen} marks={item.marks} /></div>}
    <div className={`choices ${layout}`}>
      {item.o.map((option, i) => {
        let cls = selected === i ? 'is-selected' : '';
        if (showResult) cls = i === item.a ? 'is-correct' : selected === i ? 'is-wrong' : 'is-dim';
        return (
          <button key={i} disabled={locked} className={`choice ${cls}`} onClick={() => onSelect(i)}>
            <span className="choice-key">{i + 1}</span>
            <span className={item.run ? 'mono' : undefined}><Rich links={false}>{option}</Rich></span>
          </button>
        );
      })}
    </div>
  </>;
}
