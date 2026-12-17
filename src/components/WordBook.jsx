import { useState } from 'react';
import Icon from './Icon';
import Rich from './Rich';
import { speak } from '../lib/speech';

const plain = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Todas las palabras azules de la materia, con buscador. Las que ya consultaste salen marcadas.
export default function WordBook({ glossary, seen = [], voice, onClose, onFlash }) {
  const [find, setFind] = useState('');
  const all = Object.entries(glossary).map(([key, g]) => ({ key, word: key.split('|')[0], means: [g].flat()[0], example: [g].flat()[1] }));
  const list = all.filter((x) => plain(`${x.key} ${x.means}`).includes(plain(find.trim()))).sort((a, b) => a.word.localeCompare(b.word, 'es'));
  const known = all.filter((x) => seen.includes(x.key)).length;
  return <div className="layer-page">
    <header className="layer-head">
      <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={26} /></button>
      <div className="titles"><h2>Palabras</h2></div>
      <button className="btn btn-outline btn-sm" onClick={onFlash}>Tarjetas</button>
    </header>
    <main className="layer-body">
      <label className="word-search"><Icon name="search" size={22} /><input type="search" className="input" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Buscar una palabra" aria-label="Buscar una palabra" /></label>
      <p className="teach-tip">Has consultado {known} de {all.length}.</p>
      <ul className="word-list">
        {list.map((x) => <li key={x.key} className={seen.includes(x.key) ? 'is-seen' : ''}>
          {voice && <button type="button" className="icon-btn" onClick={() => speak(x.word, voice)} aria-label={`Escuchar ${x.word}`}><Icon name="volume" size={22} /></button>}
          <div><b>{x.word}</b><p><Rich links={false}>{x.means}</Rich></p>{x.example && <p className="term-example"><Rich links={false}>{x.example}</Rich></p>}</div>
          {seen.includes(x.key) && <Icon name="check" size={20} />}
        </li>)}
      </ul>
      {!list.length && <p className="body-copy">Ninguna palabra coincide con «{find}».</p>}
    </main>
  </div>;
}
