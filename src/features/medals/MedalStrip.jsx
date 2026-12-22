import { useState } from 'react';
import { useWallet } from '../../contexts/WalletContext';
import { levelInfo } from '../../lib/level';
import { playSound } from '../../utils/audio';
import { BADGES } from '../shop/catalog';
import { Medal } from './Medal';
import MedalRoom from './MedalRoom';
import { medalState } from './state';

// Tira de medallas del perfil. Al tocar una se abre la sala con esa medalla al centro.
export default function MedalStrip({ sound, target, onStudy }) {
  const wallet = useWallet();
  const info = levelInfo(wallet.totalXp);
  const [open, setOpen] = useState(null);
  const states = BADGES.map((b) => medalState(b, wallet, info));
  const ready = states.filter((s) => s.ready).length;
  const see = (i) => { playSound('tap', sound); setOpen(i); };
  return <section className={`card medal-strip ${open !== null ? 'is-behind' : ''}`}>
    <button type="button" className="medal-strip-head" onClick={() => see(Math.max(0, states.findLastIndex((s) => s.won || s.ready)))}>
      <h2>Medallas</h2>{ready > 0 && <em>{ready} por despertar</em>}<span>{states.filter((s) => s.won).length} de {BADGES.length}</span>
    </button>
    <div className="medal-strip-row">
      {BADGES.map((b, i) => <button type="button" key={b.id} className={states[i].ready ? 'is-ready' : ''} onClick={() => see(i)} aria-label={`Ver la medalla ${b.name}`}>
        <Medal id={b.id} size={84} off={!states[i].won} progress={states[i].progress} />
      </button>)}
    </div>
    {open !== null && <MedalRoom start={open} sound={sound} target={target} onStudy={onStudy} onClose={() => setOpen(null)} />}
  </section>;
}
