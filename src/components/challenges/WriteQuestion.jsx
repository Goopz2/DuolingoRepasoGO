import { useEffect, useRef } from 'react';
import Icon from '../Icon';
import Figure from './Figure';
import Speech from '../Speech';
import Rich, { Code } from '../Rich';
import { canSpeak, speak } from '../../lib/speech';

export function Listen({ text }) {
  useEffect(() => { const t = setTimeout(() => speak(text), 350); return () => clearTimeout(t); }, [text]);
  if (!canSpeak()) return <p className="alert info">Este navegador no puede leer en voz alta. La frase es: {text}</p>;
  return <div className="listen">
    <button type="button" className="btn btn-secondary" onClick={() => speak(text)} aria-label="Escuchar"><Icon name="volume" size={38} /></button>
    <button type="button" className="btn btn-outline btn-sm" onClick={() => speak(text, 'en-US', 0.55)}>Más lento</button>
  </div>;
}

export default function WriteQuestion({ item, value, onChange, onEnter, locked, ok, links }) {
  const box = useRef(null);
  useEffect(() => { if (window.matchMedia('(min-width: 768px)').matches) box.current?.focus(); }, []);
  return <>
    <h1 className="challenge-title">{item.listen ? 'Escribe lo que oyes' : item.numeric ? 'Resuelve' : 'Escribe la respuesta'}</h1>
    {item.listen ? <Listen text={item.listen} /> : <Speech ok={ok} text={item.q}><Rich links={links}>{item.q}</Rich></Speech>}
    {item.fig && <Figure fig={item.fig} />}
    {item.code && <Code lang={item.lang}>{item.code}</Code>}
    <input
      ref={box} className={`input write-box ${ok == null ? '' : ok ? 'is-correct' : 'is-wrong'}`} value={value || ''} disabled={locked}
      onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter(); } }}
      placeholder={item.hint || (item.listen ? 'Escribe en inglés' : 'Escribe aquí')} aria-label="Tu respuesta"
      autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck="false" maxLength={160}
    />
    {item.numeric && !locked && <div className="key-row">{['−', '/', ',', '⌫'].map((k) => <button type="button" key={k} className="tile" onClick={() => { onChange(k === '⌫' ? (value || '').slice(0, -1) : (value || '') + (k === ',' ? '.' : k)); box.current?.focus(); }} aria-label={k === '⌫' ? 'Borrar' : k}>{k}</button>)}</div>}
  </>;
}
