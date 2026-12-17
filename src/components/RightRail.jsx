import Icon from './Icon';
import { StatChips } from './TopBar';
import Quests from '../features/shop/Quests';
import Mascot from './Mascot';
import { levelInfo } from '../lib/level';
import { useWallet } from '../contexts/WalletContext';

export default function RightRail({ state, course, weak, moduleTitle, onCourseChange, onAdaptive, onCases, onFlash, onSound, onImport, onShop }) {
  const wallet = useWallet();
  const level = levelInfo(wallet.totalXp);
  return (
    <aside className="app-rail">
      <div className="rail-stats">
        <StatChips state={state} course={course} onCourseChange={onCourseChange} onShop={onShop} />
      </div>

      <Quests sound={state.sound} />

      <section className="card rail-card">
        <div className="level-row">
          <Mascot clip="toyClap" />
          <div>
            <b>Nivel {level.level}</b>
            <div className={`progress ${level.pct ? '' : 'is-empty'}`}><i style={{ width: `${level.pct}%` }} /></div>
            <small>Faltan {level.missing} XP para el nivel {level.level + 1}</small>
            <button className="rail-link" onClick={onShop}>{wallet.levelsReady ? `Reclamar ${wallet.levelsReady} ${wallet.levelsReady === 1 ? 'premio' : 'premios'}` : 'Ver recompensas'}</button>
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

      <section className="card rail-card">
        <div className="rail-promo">
          <div>
            <h3>Repasa tus propias diapositivas</h3>
            <p>Sube el PDF de tu clase y Repaso GO arma las lecciones por ti.</p>
          </div>
          <Mascot clip="laptop" />
        </div>
        <button className="btn btn-secondary btn-wide" onClick={onImport}><Icon name="upload" size={18} /> Subir PDF</button>
      </section>

      <nav className="rail-footer">
        {onCases && <button onClick={onCases}>Casos</button>}
        <button onClick={onFlash}>Tarjetas</button>
        <button onClick={onSound}>{state.sound ? 'Silenciar sonido' : 'Activar sonido'}</button>
      </nav>
    </aside>
  );
}
