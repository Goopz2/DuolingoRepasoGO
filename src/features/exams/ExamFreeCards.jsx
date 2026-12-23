// Tarjetas de los aportes que arma cada profesor: elegir una opción, unir parejas y respuesta corta.
import { useState } from 'react';

const Photo = ({ section }) => section.photo ? <img className="exam-photo" src={section.photo} alt="Imagen de la pregunta" /> : null;

function PickCard({ card, answers, onAnswer }) {
  const item = card.items[0];
  return <div className="exam-card exam-solo">
    <Photo section={card.section} />
    <div className={`exam-options is-stack${item.options.length === 2 ? ' is-two' : ''}`} role="radiogroup" aria-label={card.section.title}>
      {item.options.map((o) => <button key={o} type="button" role="radio" aria-checked={answers[item.id] === o} className={answers[item.id] === o ? 'is-on' : ''} onClick={() => onAnswer(item.id, o)}>{o}</button>)}
    </div>
  </div>;
}

function WriteCard({ card, answers, onAnswer }) {
  const item = card.items[0];
  return <label className="exam-card exam-solo exam-open">
    <Photo section={card.section} />
    <span className="exam-ask">Tu respuesta:</span>
    <input className="input" value={answers[item.id] || ''} onChange={(e) => onAnswer(item.id, e.target.value.slice(0, 80))} placeholder="Escribe aquí" maxLength={80} autoComplete="off" />
  </label>;
}

const TIES = ['#FF9600', '#1CB0F6', '#A568CC', '#58A700', '#EA2B2B', '#C28A00'];
function PairsCard({ card, answers, onAnswer }) {
  const { items, section } = card;
  const [picked, setPicked] = useState(null); // { side, i }
  const n = items.length;
  const tieOf = (side, i) => (side === 'l' ? section.right.indexOf(answers[items[i].id]) : items.findIndex((it) => answers[it.id] === section.right[i]));

  function tap(side, i) {
    if (!picked || picked.side === side) { setPicked(picked?.i === i && picked.side === side ? null : { side, i }); return; }
    const [l, r] = side === 'l' ? [i, picked.i] : [picked.i, i];
    items.forEach((it, x) => { if (x !== l && answers[it.id] === section.right[r]) onAnswer(it.id, ''); });
    onAnswer(items[l].id, section.right[r]);
    setPicked(null);
  }
  const tile = (side, i, text) => {
    const tie = tieOf(side, i); const on = picked?.side === side && picked.i === i;
    return <button key={side + i} type="button" style={{ gridRow: i + 1, '--tie': tie < 0 ? undefined : TIES[side === 'l' ? i : tie] }} className={`is-${side}${on ? ' is-picked' : tie < 0 ? '' : ' is-tied'}`} aria-pressed={on} onClick={() => tap(side, i)}
      aria-label={`${text}${tie < 0 ? '' : `, unido con ${side === 'l' ? section.right[tie] : items[tie].label}`}`}><span>{text}</span></button>;
  };
  return <>
    {section.photo && <div className="exam-card exam-solo"><Photo section={section} /></div>}
    <div className="exam-pairs">
      {items.map((it, i) => tile('l', i, it.label))}
      <svg viewBox={`0 0 100 ${n * 100}`} preserveAspectRatio="none" aria-hidden="true" style={{ gridRow: `1 / span ${n}` }}>
        {items.map((it, i) => { const r = tieOf('l', i); return r < 0 ? null : <path key={it.id} d={`M0 ${50 + i * 100}L100 ${50 + r * 100}`} stroke={TIES[i]} />; })}
      </svg>
      {section.right.map((t, i) => tile('r', i, t))}
    </div>
  </>;
}

export const FREE_CARDS = { pick: PickCard, pairs: PairsCard, write: WriteCard };

/** Lo que lee en voz alta el botón Escuchar. */
export function saysFree({ section, items }) {
  if (section.kind === 'pick') return `${section.title} ... ${items[0].options.join(', o ')}.`;
  if (section.kind === 'pairs') return `${section.title}. De un lado: ${items.map((i) => i.label).join(', ')}. Del otro lado: ${section.right.join(', ')}.`;
  return `${section.title} ... Escribe tu respuesta.`;
}
