import Icon from './Icon';
import studyImg from '../assets/illustrations/meto-study.svg';
import examImg from '../assets/illustrations/meto-exam.svg';
import waveImg from '../assets/illustrations/meto-wave.svg';

const ART = { learn: studyImg, practice: examImg, case: waveImg };

const KINDS = {
  learn: ['Conceptos', 'Aprende la idea antes de memorizarla', 'Lee estas ideas esenciales. Después tendrás retos cortos con corrección inmediata.'],
  practice: ['Práctica', 'Recuerda, clasifica y ordena', 'Los retos cambian de formato para comprobar que entiendes el concepto, no solo que lo reconoces.'],
  case: ['Casos', 'Decide en situaciones reales', 'Lee cada escenario completo, identifica qué se pregunta y elige la mejor respuesta.']
};

export default function LessonIntro({ module, lesson, onStart, onClose }) {
  const [label, title, copy] = KINDS[lesson.kind] || KINDS.learn;
  return <div className="layer-page">
    <header className="layer-head">
      <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={26} /></button>
    </header>
    <main className="layer-body">
      <section className="unit-hero" style={{ '--unit': module.color }}>
        <small>{label} · {module.title}</small>
        <h1>{title}</h1>
        <p>{copy}</p>
        <img src={ART[lesson.kind] || studyImg} alt="" />
      </section>
      <h2 className="section-label">Ideas clave</h2>
      <div className="concepts">
        {module.notes.slice(0, 6).map(([a, b], i) => (
          <article className="concept" key={a}><h3><span>{String(i + 1).padStart(2, '0')}</span>{a}</h3><p>{b}</p></article>
        ))}
      </div>
      <div className="sticky-cta"><button className="btn btn-wide" onClick={onStart}>Empezar lección</button></div>
    </main>
  </div>;
}
