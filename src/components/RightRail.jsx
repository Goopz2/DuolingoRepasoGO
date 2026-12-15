import Icon from './Icon';
import { StatChips } from './TopBar';
import xpIcon from '../assets/stats/xp.svg';
import uploadArt from '../assets/illustrations/meto-study.svg';
import toyImg from '../assets/illustrations/peluche-hola.svg';
import { levelInfo } from '../lib/level';

export const DAILY_GOAL = 40;

export default function RightRail({ state, course, weak, moduleTitle, onCourseChange, onAdaptive, onCases, onFlash, onSound, onImport }) {
  const daily = Math.min(100, Math.round((state.todayXp / DAILY_GOAL) * 100));
  const level = levelInfo(state.xp);
  return (
    <aside className="app-rail">
      <div className="rail-stats">
        <StatChips state={state} course={course} onCourseChange={onCourseChange} />
      </div>

      <section className="card rail-card">
        <div className="rail-promo">
          <div>
            <h3>Repasa tus propias diapositivas</h3>
            <p>Sube el PDF de tu clase y Repaso GO arma las lecciones por ti.</p>
          </div>
          <img src={uploadArt} alt="" />
        </div>
        <button className="btn btn-secondary btn-wide" onClick={onImport}><Icon name="upload" size={18} /> Subir PDF</button>
      </section>

      <section className="card rail-card">
        <div className="level-row">
          <img src={toyImg} alt="" />
          <div>
            <b>Nivel {level.level}</b>
            <div className={`progress ${level.pct ? '' : 'is-empty'}`}><i style={{ width: `${level.pct}%` }} /></div>
            <small>Faltan {level.missing} XP para el nivel {level.level + 1}</small>
          </div>
        </div>
      </section>

      <section className="card rail-card">
        <div className="rail-card-head"><h3>Meta diaria</h3></div>
        <div className="quest-row">
          <img src={xpIcon} alt="" />
          <div>
            <b>Gana {DAILY_GOAL} XP</b>
            <div className="quest-meta">
              <div className={`progress ${daily ? '' : 'is-empty'}`}><i style={{ width: `${daily}%` }} /></div>
              <span>{Math.min(state.todayXp, DAILY_GOAL)} / {DAILY_GOAL}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="card rail-card">
        <div className="rail-card-head">
          <h3>Repaso inteligente</h3>
          <button className="rail-link" onClick={onAdaptive}>Entrenar</button>
        </div>
        {weak.map((w) => (
          <div className="weak-row" key={w.id}>
            <div><span>{moduleTitle(w.id)}</span><b>{w.p}%</b></div>
            <div className={`progress sm ${w.p ? '' : 'is-empty'}`}><i style={{ width: `${w.p}%` }} /></div>
          </div>
        ))}
      </section>

      <nav className="rail-footer">
        <button onClick={onCases}>Casos</button>
        <button onClick={onFlash}>Tarjetas</button>
        <button onClick={onSound}>{state.sound ? 'Silenciar sonido' : 'Activar sonido'}</button>
      </nav>
    </aside>
  );
}
