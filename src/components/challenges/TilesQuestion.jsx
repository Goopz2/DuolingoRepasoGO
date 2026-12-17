import { useMemo } from 'react';
import Speech from '../Speech';
import Rich from '../Rich';
import { Listen } from './WriteQuestion';
import { highlight } from '../../lib/rich';
import { shuffle } from '../../utils/questions';
import { speak } from '../../lib/speech';

// Completar huecos (gap) y armar frases (build). `value` guarda la posición de cada ficha elegida.
export default function TilesQuestion({ item, value, onChange, locked, ok, links }) {
  const picked = value || [];
  const bank = useMemo(() => shuffle(item.o.map((_, i) => i)), [item]);
  const gap = item.type === 'gap';
  const full = gap && picked.length >= item.ans.length;
  const english = item.lang === 'en';

  const take = (i) => { if (locked || picked.includes(i) || full) return; if (english) speak(item.o[i]); onChange([...picked, i]); };
  const drop = (pos) => { if (!locked) onChange(picked.filter((_, n) => n !== pos)); };
  const chip = (pos) => <button type="button" className="tile is-placed" disabled={locked} onClick={() => drop(pos)}>{item.o[picked[pos]]}</button>;

  return <>
    <h1 className="challenge-title">{item.listen ? 'Arma lo que oyes' : gap ? 'Completa los espacios' : english ? 'Traduce esta frase' : 'Arma la respuesta'}</h1>
    {item.listen ? <Listen text={item.listen} /> : <Speech ok={ok} text={item.q}><Rich links={links}>{item.q}</Rich></Speech>}
    {gap
      ? <GapText item={item} count={picked.length} chip={chip} />
      : <div className={`build-line ${ok == null ? '' : ok ? 'is-correct' : 'is-wrong'}`}>{picked.map((_, pos) => <span key={`${pos}-${picked[pos]}`}>{chip(pos)}</span>)}</div>}
    <div className="tile-bank">
      {bank.map((i) => { const used = picked.includes(i); return <button type="button" key={i} className={`tile ${used ? 'is-used' : ''} ${gap && item.lang && !english ? 'is-code' : ''}`} disabled={locked || used} onClick={() => take(i)}>{item.o[i]}</button>; })}
    </div>
  </>;
}

function GapText({ item, count, chip }) {
  const parts = item.text.split('___');
  const code = item.lang && item.lang !== 'en';
  const body = parts.map((p, i) => <span key={i}>
    {code ? highlight(p, item.lang).map((x, j) => (x.c ? <span key={j} className={`hl-${x.c}`}>{x.v}</span> : x.v)) : <Rich links={false}>{p}</Rich>}
    {i < parts.length - 1 && (i < count ? chip(i) : <span className={`gap-slot ${i === count ? 'is-next' : ''}`} />)}
  </span>);
  return code ? <figure className="code-block is-gap"><pre><code>{body}</code></pre></figure> : <p className="gap-text">{body}</p>;
}
