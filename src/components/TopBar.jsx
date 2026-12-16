import Icon from './Icon';
import streakIcon from '../assets/stats/streak.svg';
import xpIcon from '../assets/stats/xp.svg';
import lifeIcon from '../assets/stats/life.svg';
import { liveStreak } from '../lib/streak';

export function StatChips({ state, course, onCourseChange }) {
  const streak = liveStreak(state.streak, state.lastDate);
  const streakOn = streak > 0;
  return <>
    <button className="stat-chip" onClick={onCourseChange} aria-label={`Cambiar materia. Actual: ${course.shortName}`} title={course.shortName}>
      <span className="course-flag" style={{ '--course': course.color }}><Icon name={course.icon} size={20} /></span>
    </button>
    <span className={`stat-chip ${streakOn ? 'is-streak' : 'is-off'}`} title="Racha de días"><img src={streakIcon} alt="" />{streak}</span>
    <span className="stat-chip is-xp" title="XP total"><img src={xpIcon} alt="" />{state.xp}</span>
    <span className="stat-chip is-hearts" title="Vidas por lección"><img src={lifeIcon} alt="" />5</span>
  </>;
}

export default function TopBar({ state, course, onCourseChange }) {
  return (
    <header className="topbar">
      <StatChips state={state} course={course} onCourseChange={onCourseChange} />
    </header>
  );
}
