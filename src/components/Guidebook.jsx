import Icon from './Icon';
import Punch from './Punch';
import Rich from './Rich';

export default function Guidebook({ module, film, onClose, onPractice }) {
  return <div className="layer-page">
    <header className="layer-head">
      <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={26} /></button>
      <div className="titles"><span className="eyebrow">Guía de la unidad</span></div>
    </header>
    <main className="layer-body">
      <section className="unit-hero" style={{ '--unit': module.color }}>
        <small>{module.unit || 'Unidad'}</small>
        <h1>{module.title}</h1>
        {module.desc && <p>{module.desc}</p>}
        <Punch clip="toyRead" outfit="scholar" />
      </section>
      {film}
      <h2 className="section-label">Lo que debes dominar</h2>
      <div className="concepts">
        {module.notes.map(([a, b], i) => (
          <article className="concept" key={a}><h3><span>{String(i + 1).padStart(2, '0')}</span>{a}</h3><p><Rich>{b}</Rich></p></article>
        ))}
      </div>
      <div className="sticky-cta"><button className="btn btn-wide" onClick={onPractice}>Practicar esta unidad</button></div>
    </main>
  </div>;
}
