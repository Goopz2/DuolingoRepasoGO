import Icon from '../../components/Icon';
import Gem from '../../components/Gem';
import { QUESTS } from './catalog';
import { useWallet } from '../../contexts/WalletContext';
import { playSound } from '../../utils/audio';

// Misiones del día: se reinician a medianoche.
export default function Quests({ sound }) {
  const wallet = useWallet();
  return <section className="card rail-card">
    <div className="rail-card-head"><h3>Misiones del día</h3></div>
    {QUESTS.map((q) => {
      const n = Math.min(wallet.day[q.key], q.goal);
      const claimed = wallet.day.claimed.includes(q.id);
      return <div className={`quest-row ${claimed ? 'is-claimed' : ''}`} key={q.id}>
        <span className="quest-icon" style={{ '--tone': q.tone }}><Icon name={claimed ? 'check' : q.icon} size={26} /></span>
        <div>
          <b>{q.text}</b>
          {n >= q.goal
            ? <button type="button" className="btn btn-gold btn-sm" disabled={claimed} onClick={() => { playSound('complete', sound); wallet.claim(q); }}>{claimed ? 'Cobrada' : <>Cobrar {q.prize} <Gem size={20} /></>}</button>
            : <div className="quest-meta">
              <div className={`progress ${n ? '' : 'is-empty'}`}><i style={{ width: `${(n / q.goal) * 100}%` }} /></div>
              <span>{n} / {q.goal}</span>
            </div>}
        </div>
      </div>;
    })}
  </section>;
}
