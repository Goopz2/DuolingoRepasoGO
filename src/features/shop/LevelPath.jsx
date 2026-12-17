import { useEffect, useRef } from 'react';
import Avatar from '../../components/Avatar';
import Gem from '../../components/Gem';
import Icon from '../../components/Icon';
import { Banner } from './art';
import { BADGES, REWARDS } from './catalog';
import { useAuth } from '../../contexts/AuthContext';
import { useWallet } from '../../contexts/WalletContext';
import { levelInfo } from '../../lib/level';
import { playSound } from '../../utils/audio';

const EMBLEMS = {
  step: <path d="M50 30C41 34 34 44 34 56C34 66 41 72 50 72C59 72 66 66 66 56C66 44 59 34 50 30ZM50 40V64M50 52L42 46M50 58L58 52" />,
  bulb: <><path d="M50 28A17 17 0 0 0 40 59V65H60V59A17 17 0 0 0 50 28Z" /><path d="M43 72H57" /></>,
  flame: <path d="M52 26C54 38 66 42 66 57A16 16 0 0 1 34 57C34 49 39 45 41 39C45 41 46 44 46 47C51 42 53 35 52 26Z" />,
  brain: <path d="M49 32C42 27 34 33 36 40C29 43 30 53 36 55C34 64 43 70 49 65ZM51 32C58 27 66 33 64 40C71 43 70 53 64 55C66 64 57 70 51 65Z" />,
  cap: <path d="M50 32L76 44L50 56L24 44ZM36 52V63C44 70 56 70 64 63V52M74 46V62" />,
  crown: <path d="M30 64L26 38L40 48L50 32L60 48L74 38L70 64Z" />,
  gem: <path d="M38 34H62L72 46L50 72L28 46ZM28 46H72M38 34L44 46L50 72L56 46L62 34" />
};
// Insignia: medalla con el emblema de cada etapa
export function Badge({ id, size = 64, off }) {
  const b = BADGES.find((x) => x.id === id);
  if (!b) return null;
  return <svg className={`badge-art ${off ? 'is-off' : ''}`} style={{ '--tone': b.tone }} width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`Insignia ${b.name}`}>
    <path d="M30 66L20 98L37 90L46 100L54 72ZM70 66L80 98L63 90L54 100L46 72Z" className="b-ribbon" />
    <path d="M50 2L63 10L78 9L84 23L96 32L92 47L96 62L84 71L78 85L63 84L50 92L37 84L22 85L16 71L4 62L8 47L4 32L16 23L22 9L37 10Z" className="b-edge" />
    <circle cx="50" cy="47" r="35" className="b-face" /><path d="M22 36A30 30 0 0 1 60 18" className="b-shine" />
    <g className="b-emblem">{EMBLEMS[b.emblem]}</g>
  </svg>;
}

export function Prize({ reward, size = 64 }) {
  const { profile } = useAuth();
  const { item, gems } = reward;
  if (!item) return <Gem size={size * 0.62} />;
  if (item.kind === 'badge') return <Badge id={item.id} size={size} />;
  if (item.kind === 'frame') return <Avatar avatarKey={profile?.avatar_key} avatarBg={profile?.avatar_bg} frame={item.id} size={size} />;
  return <span className="banner-view is-mini"><Banner id={item.id} /></span>;
}
const KIND = { badge: 'Insignia', frame: 'Marco', banner: 'Banner' };
export const prizeName = ({ item, gems }) => (item ? `${KIND[item.kind]} ${item.name}${gems ? ` y ${gems} gemas` : ''}` : `${gems} gemas`);

// Camino de niveles: se sube con XP y cada nivel trae una recompensa.
export default function LevelPath({ sound }) {
  const wallet = useWallet();
  const info = levelInfo(wallet.totalXp);
  const track = useRef(null);
  const focus = useRef(null);
  const ready = REWARDS.filter((r) => r.level <= info.level && !wallet.levels.includes(r.level));
  useEffect(() => {
    const box = track.current; const card = focus.current;
    if (box && card) box.scrollLeft = card.offsetLeft - box.offsetLeft - 24;
  }, []);
  const first = ready[0]?.level || info.level + 1;
  return <section className="card level-path">
    <div className="level-path-head">
      <span className="level-shield"><b>{info.level}</b></span>
      <div>
        <h3>Nivel {info.level}</h3>
        <div className={`progress ${info.pct ? '' : 'is-empty'}`}><i style={{ width: `${info.pct}%` }} /></div>
        <small>Faltan {info.missing.toLocaleString('es')} XP para el nivel {info.level + 1}</small>
      </div>
      {ready.length > 1 && <button type="button" className="btn btn-gold btn-sm" onClick={() => { playSound('complete', sound); wallet.claimLevels(ready); }}>Reclamar {ready.length}</button>}
    </div>
    <ol className="level-track" ref={track} aria-label="Recompensas por nivel">
      {REWARDS.map((r) => {
        const taken = wallet.levels.includes(r.level);
        const open = r.level <= info.level;
        return <li key={r.level} ref={r.level === first ? focus : undefined} className={`${taken ? 'is-taken' : open ? 'is-open' : 'is-locked'} ${r.item ? 'is-special' : ''}`}>
          <small>Nivel {r.level}</small>
          <span className="prize-art"><Prize reward={r} /></span>
          <b>{r.item ? r.item.name : `${r.gems} gemas`}</b>
          {taken ? <span className="prize-state"><Icon name="check" size={16} /> Tuyo</span>
            : open ? <button type="button" className="btn btn-sm btn-gold" onClick={() => { playSound('complete', sound); wallet.claimLevels([r]); }}>Reclamar</button>
              : <span className="prize-state"><Icon name="lock" size={15} /> {r.item ? KIND[r.item.kind] : 'Gemas'}</span>}
        </li>;
      })}
    </ol>
  </section>;
}
