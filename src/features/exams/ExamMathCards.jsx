// Tarjetas del aporte de Matemática: dinero, número ordinal, unir con líneas, ordenar los días y completar.
import { useRef, useState } from 'react';
import MathArt from './ExamMath';

/** Tipos de pregunta que muestran todas sus partes en una sola pantalla. */
export const WHOLE = ['ordinal', 'match', 'order'];
const LIMIT = 40;

function MoneyCard({ card, answers, onAnswer }) {
  const item = card.items[0];
  return <label className="exam-card exam-solo exam-open">
    <MathArt art={item.art} size={520} label={item.label} />
    <span className="exam-ask">¿Cuánto dinero hay en total?</span>
    <span className="exam-write"><span className="is-sign">$</span>
      <input className="input" value={answers[item.id] || ''} onChange={(e) => onAnswer(item.id, e.target.value.slice(0, LIMIT))} placeholder="0,00" inputMode="decimal" autoComplete="off" aria-label="Total de dinero" /></span>
  </label>;
}

function OrdinalCard({ card, answers, onAnswer }) {
  return <>
    <p className="exam-ask">¿Qué hizo primero, qué hizo segundo y qué hizo tercero? Escribe 1.º, 2.º o 3.º</p>
    <div className="exam-ordinals">
      {card.items.map((item) => <label key={item.id}>
        <MathArt art={item.art} size={340} label={item.label} />
        <b>{item.label}</b>
        <input className="input" value={answers[item.id] || ''} onChange={(e) => onAnswer(item.id, e.target.value.slice(0, LIMIT))} placeholder="____" autoComplete="off" aria-label={`Número ordinal: ${item.label}`} />
      </label>)}
    </div>
  </>;
}

// Se une arrastrando de un dibujo a otro, o tocando primero uno y después el otro.
const TIES = ['#FF9600', '#1CB0F6', '#A568CC'];
function MatchCard({ card, answers, onAnswer }) {
  const { items, section: { right } } = card;
  const [picked, setPicked] = useState(null); // { side, i }
  const [drag, setDrag] = useState(null); // punta de la línea que se está arrastrando
  const from = useRef(null);
  const lines = useRef(null);
  const y = (i) => 50 + i * 100;
  const tieOf = (side, i) => (side === 'l' ? right.findIndex((o) => o.value === answers[items[i].id]) : items.findIndex((it) => answers[it.id] === right[i].value));

  function join(a, b) {
    const [l, r] = a.side === 'l' ? [a.i, b.i] : [b.i, a.i];
    items.forEach((it, i) => { if (i !== l && answers[it.id] === right[r].value) onAnswer(it.id, ''); });
    onAnswer(items[l].id, right[r].value);
    setPicked(null);
  }
  function tap(spot) {
    if (picked && picked.side !== spot.side) join(picked, spot);
    else setPicked(picked?.i === spot.i && picked.side === spot.side ? null : spot);
  }
  function move(e) {
    if (!from.current) return;
    if (Math.hypot(e.clientX - from.current.x, e.clientY - from.current.y) < 8 && !drag) return;
    const box = lines.current.getBoundingClientRect();
    setDrag([((e.clientX - box.left) / box.width) * 100, ((e.clientY - box.top) / box.height) * 300]);
  }
  function drop(e) {
    const start = from.current;
    from.current = null;
    if (!start || !drag) return;
    setDrag(null);
    const target = document.elementFromPoint(e.clientX, e.clientY)?.closest('.exam-match [data-side]');
    if (target && target.dataset.side !== start.side) join(start, { side: target.dataset.side, i: Number(target.dataset.i) });
  }
  const cancel = () => { from.current = null; setDrag(null); };

  const tile = (side, i, art, text) => {
    const tie = tieOf(side, i);
    const color = tie < 0 ? undefined : TIES[side === 'l' ? i : tie];
    const on = picked?.side === side && picked.i === i;
    return <button key={side + i} type="button" data-side={side} data-i={i} style={{ gridRow: i + 1, '--tie': color }} className={on ? 'is-picked' : color ? 'is-tied' : ''} aria-pressed={on}
      aria-label={`${side === 'l' ? items[i].label : text}${tie < 0 ? '' : `, unido con ${side === 'l' ? right[tie].value : items[tie].label}`}`}
      onPointerDown={(e) => { if (e.button === 0) from.current = { side, i, x: e.clientX, y: e.clientY }; }} onClick={() => tap({ side, i })} onDragStart={(e) => e.preventDefault()}>
      <MathArt art={art} size={260} label="" />{side === 'r' && <span>{text}</span>}<i />
    </button>;
  };

  return <>
    <p className="exam-ask">Toca un dibujo de la izquierda y después su pareja de la derecha. También puedes arrastrar la línea.</p>
    <div className="exam-match" onPointerMove={move} onPointerUp={drop} onPointerCancel={cancel} onPointerLeave={cancel}>
      {items.map((it, i) => tile('l', i, it.art))}
      <svg ref={lines} viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
        {items.map((it, i) => { const r = tieOf('l', i); return r < 0 ? null : <path key={it.id} d={`M0 ${y(i)}L100 ${y(r)}`} stroke={TIES[i]} />; })}
        {drag && from.current && <path className="is-drag" d={`M${from.current.side === 'l' ? 0 : 100} ${y(from.current.i)}L${drag.join(' ')}`} />}
      </svg>
      {right.map((o, i) => tile('r', i, o.art, o.value))}
    </div>
  </>;
}

function OrderCard({ card, answers, onAnswer }) {
  const { items, section: { words } } = card;
  const colors = Object.fromEntries(words);
  const next = items.findIndex((it) => !answers[it.id]);
  return <div className="exam-card exam-order">
    <div className="exam-days" aria-label="Días para ordenar">
      {words.map(([day, color]) => <button key={day} type="button" style={{ '--day': color }} disabled={items.some((it) => answers[it.id] === day)} onClick={() => onAnswer(items[next].id, day)}>{day}</button>)}
    </div>
    <ol className="exam-slots" aria-label="Días en orden">
      {items.map((it, i) => <li key={it.id}><span>{i + 1}.</span>
        {answers[it.id]
          ? <span className="exam-days"><button type="button" style={{ '--day': colors[answers[it.id]] }} onClick={() => onAnswer(it.id, '')} aria-label={`Quitar ${answers[it.id]}`}>{answers[it.id]}</button></span>
          : <span className={`is-empty${i === next ? ' is-next' : ''}`} />}
      </li>)}
    </ol>
  </div>;
}

function FillCard({ card, answers, onAnswer }) {
  const item = card.items[0];
  return <label className="exam-card exam-solo exam-open is-write">
    <span className={`exam-write${item.number ? '' : ' is-word'}`}>{item.before}
      <input className="input" value={answers[item.id] || ''} onChange={(e) => onAnswer(item.id, e.target.value.slice(0, LIMIT))} placeholder="Escribe aquí" inputMode={item.number ? 'numeric' : 'text'} autoComplete="off" autoCapitalize="none" aria-label={`${item.before} … ${item.after}`} />
      {item.after}</span>
  </label>;
}

export const MATH_CARDS = { money: MoneyCard, ordinal: OrdinalCard, match: MatchCard, order: OrderCard, fill: FillCard };

/** Lo que lee en voz alta el botón Escuchar (sin decir las respuestas). */
export function saysMath({ section, items }) {
  switch (section.kind) {
    case 'money': return 'Mira el dinero. Suma los billetes y las monedas, y escribe cuánto hay en total.';
    case 'ordinal': return 'Mira lo que hizo Marco al regresar de la escuela: hacer la tarea, jugar baloncesto y comer. ¿Qué hizo primero, qué hizo segundo y qué hizo tercero? Escríbelo debajo de cada dibujo.';
    case 'match': return `Une con líneas. ¿En qué momento del día se hace cada actividad? Las actividades son: ${section.right.map((o) => o.value).join(', ')}.`;
    case 'order': return `Pon en orden los días de la semana. Los días son: ${section.words.map(([d]) => d).join(', ')}.`;
    default: return `Completa la oración. ${items[0].before} ... ${items[0].after}`;
  }
}
