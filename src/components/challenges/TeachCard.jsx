import { useState } from 'react';
import { Chess } from 'chess.js';
import Icon from '../Icon';
import Mascot from '../Mascot';
import Rich, { Code } from '../Rich';
import Board from './Board';
import { Output, Preview } from './CodeQuestion';
import Plot from './Plot';
import { deal } from '../../mascot/cast';
import { canSpeak, speak } from '../../lib/speech';

// Tarjeta de teoría corta. Con `steps` el ejemplo se resuelve paso a paso.
export default function TeachCard({ item, shown }) {
  const [clip] = useState(() => deal('learn'));
  const [value, setValue] = useState(null);
  // Cada palabra se enlaza una sola vez por tarjeta; `cache` evita contarla dos veces al volver a dibujar.
  const [used] = useState(() => ({ done: new Set(), cache: new Map() }));
  const visual = item.fen || item.plot || item.code;
  return <div className={`teach ${visual ? 'has-visual' : ''}`}>
    <div className="teach-copy">
      <span className="study-tag">Aprende</span>
      <h1 className="challenge-title">{item.t}</h1>
      {[item.b].flat().map((p, i) => <p key={i}><Rich used={used}>{p}</Rich></p>)}
      {item.say && canSpeak() && <div className="say-list">{item.say.map(([en, es]) => <button type="button" key={en} onClick={() => speak(en)}><Icon name="volume" size={22} /><b>{en}</b><span>{es}</span></button>)}</div>}
      {item.steps && <ol className="worked">{item.steps.slice(0, shown).map((s, i) => <li key={i}><Rich used={used}>{s}</Rich></li>)}</ol>}
    </div>
    {item.fen && <ExploreBoard item={item} />}
    {item.plot && <div><Plot plot={item.plot} value={value} onChange={setValue} /><p className="teach-tip">Mueve la bolita y mira qué cambia.</p></div>}
    {item.code && <RunnableExample item={item} />}
    {!visual && <Mascot className="teach-mascot" clip={clip} />}
  </div>;
}

// Tablero de exploración: deja mover la pieza explicada tantas veces como quiera.
function ExploreBoard({ item }) {
  const [fen, setFen] = useState(item.fen);
  if (item.still) return <Board fen={item.fen} marks={item.marks} />;
  const side = item.fen.split(' ')[1];
  const game = () => { const p = fen.split(' '); p[1] = side; p[3] = '-'; return new Chess(p.join(' '), { skipValidation: true }); };
  return <div>
    <Board fen={fen} marks={fen === item.fen ? item.marks : {}} legal={(sq) => game().moves({ square: sq, verbose: true }).map((m) => m.to)} onMove={(from, to) => { const g = game(); g.move({ from, to, promotion: 'q' }); setFen(g.fen()); }} />
    <p className="teach-tip">Prueba: mueve la pieza. {fen !== item.fen && <button type="button" className="inline-link" onClick={() => setFen(item.fen)}>Volver al inicio</button>}</p>
  </div>;
}

// El ejemplo de la explicación se puede ejecutar para ver qué hace, antes de escribir nada.
function RunnableExample({ item }) {
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const lang = item.lang;
  // El código que toca la página (document) no se puede ejecutar fuera de una página: solo se muestra.
  if (!['python', 'js', 'sql', 'html'].includes(lang) || /document\./.test(item.code)) return <Code lang={lang}>{item.code}</Code>;
  if (lang === 'html') return <div className="teach-run"><Code lang={lang}>{item.code}</Code><p className="lab-out-label">Así se ve</p><Preview html={item.code} /></div>;
  async function go() {
    setBusy(true);
    const { run } = await import('../../lib/runner');
    setResult(await run(lang, item.code, item.db || 'tienda'));
    setBusy(false);
  }
  return <div className="teach-run">
    <Code lang={lang}>{item.code}</Code>
    <button type="button" className="btn btn-secondary btn-sm" onClick={go} disabled={busy}><Icon name="play" size={18} /> {result ? 'Ejecutar otra vez' : 'Ejecutar el ejemplo'}</button>
    {(result || busy) && <Output result={result} busy={busy} />}
  </div>;
}
