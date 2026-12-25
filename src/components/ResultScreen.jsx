import { useEffect, useState } from 'react';
import Icon from './Icon';
import Punch from './Punch';
import Gem from './Gem';
import { deal } from '../mascot/cast';
import { levelInfo } from '../lib/level';

export default function ResultScreen({ xpTotal = 0, result, data, hasMistakes, onMistakes, onClose }) {
  const pct = Math.round((result.correct / Math.max(1, result.total || 0)) * 100);
  const mode = result.meta?.mode;
  const passed = pct >= 70;
  const level = levelInfo(xpTotal);
  const [levelClip] = useState(() => deal('level'));
  // Orden de lectura: Punch, título, tarjetas y al final el nivel, que es cuando saluda el peluche
  const [turn, setTurn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setTurn(true), 1350); return () => clearTimeout(t); }, []);
  const title = mode === 'exam' ? 'Simulacro terminado' : passed ? '¡Lección completada!' : '¡Buen intento!';
  const tone = mode === 'exam' ? (passed ? 'is-good' : 'is-low') : passed ? '' : 'is-low';
  const hasCombo = result.combo != null;
  const rows = data.modules
    .map((m) => {
      const a = result.answers.filter((x) => x.m === m.id);
      return { id: m.id, title: m.title, p: a.length ? Math.round((a.filter((x) => x.ok).length / a.length) * 100) : null };
    })
    .filter((x) => x.p !== null)
    .sort((a, b) => a.p - b.p);

  return <div className="result">
    <main className="result-main">
      <Punch scene={pct === 100 ? 'perfect' : passed ? 'passed' : 'failed'} pace="once" />
      <h1 className={`result-title ${tone}`}>{title}</h1>
      <p className="result-sub">{passed ? 'Sigue así: cada repaso fortalece tu memoria.' : hasMistakes ? 'Los retos que fallaste quedaron guardados para repasarlos.' : 'Repite la lección: la segunda vez se te quedará mejor.'}</p>
      <div className="stat-boxes">
        <div className="stat-box"><span>XP</span><div><Icon name="bolt" size={22} />{result.xp ?? 0}</div></div>
        {result.gems > 0 && <div className="stat-box gems"><span>Gemas</span><div><Gem size={26} />{result.gems}</div></div>}
        <div className="stat-box green"><span>Precisión</span><div><Icon name="target" size={22} />{pct}%</div></div>
        <div className="stat-box blue">
          <span>{hasCombo ? 'Racha máx.' : 'Correctas'}</span>
          <div><Icon name={hasCombo ? 'flame' : 'check'} size={22} />{hasCombo ? result.combo : `${result.correct}/${result.total}`}</div>
        </div>
      </div>
      <div className="level-row">
        <Punch clip={turn ? levelClip : 'toyRest'} pace="once" />
        <div>
          <b>Nivel {level.level}</b>
          <div className={`progress ${level.pct ? '' : 'is-empty'}`}><i style={{ width: `${level.pct}%` }} /></div>
          <small>Te faltan {level.missing} XP para el nivel {level.level + 1}</small>
        </div>
      </div>
      {mode === 'exam' && rows.length > 0 && <section className="card diagnostic">
        <h3>Diagnóstico por tema</h3>
        {rows.map((r) => (
          <div className="weak-row" key={r.id}>
            <div><span>{r.title}</span><b>{r.p}%</b></div>
            <div className={`progress sm ${r.p ? '' : 'is-empty'}`} style={{ '--bar': r.p >= 70 ? 'var(--color-eager-green)' : 'var(--orange)' }}><i style={{ width: `${r.p}%` }} /></div>
          </div>
        ))}
      </section>}
    </main>
    <footer className="result-foot">
      <div className="result-foot-inner">
        {hasMistakes ? <button className="btn btn-outline" onClick={onMistakes}>Repasar errores</button> : <span />}
        <button className="btn" onClick={onClose}>Continuar</button>
      </div>
    </footer>
  </div>;
}
