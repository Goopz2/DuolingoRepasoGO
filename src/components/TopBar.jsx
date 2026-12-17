import Icon from './Icon';
import streakIcon from '../assets/stats/streak.svg';
import xpIcon from '../assets/stats/xp.svg';
import lifeIcon from '../assets/stats/life.svg';
import { liveStreak } from '../lib/streak';
import { useWallet } from '../contexts/WalletContext';

export function StatChips({ state, course, onCourseChange, onShop }) {
  const { balance, boosted, freeze } = useWallet();
  const streak = liveStreak(state.streak, state.lastDate, freeze);
  const streakOn = streak > 0;
  return <>
    <button className="stat-chip" onClick={onCourseChange} aria-label={`Cambiar materia. Actual: ${course.shortName}`} title={course.shortName}>
      <span className="course-flag" style={{ '--course': course.color }}><Icon name={course.icon} size={20} /></span>
    </button>
    <span className={`stat-chip ${streakOn ? 'is-streak' : 'is-off'}`} title="Racha de días"><img src={streakIcon} alt="" />{streak}</span>
    <button className={`stat-chip is-xp ${boosted ? 'is-boosted' : ''}`} onClick={onShop} title={boosted ? 'XP doble activa' : 'XP para gastar en la tienda'}><img src={xpIcon} alt="" />{balance.toLocaleString('es')}{boosted && <b>×2</b>}</button>
    <span className="stat-chip is-hearts" title="Vidas por lección"><img src={lifeIcon} alt="" />5</span>
  </>;
}

export default function TopBar({ state, course, onCourseChange, onShop }) {
  return (
    <header className="topbar">
      <StatChips state={state} course={course} onCourseChange={onCourseChange} onShop={onShop} />
    </header>
  );
}
