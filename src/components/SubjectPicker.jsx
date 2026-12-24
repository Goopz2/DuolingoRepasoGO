import { useEffect, useState } from 'react';
import Icon from './Icon';
import CourseFlag, { CourseIcon } from './CourseFlag';
import Brand from './Brand';
import Gem from './Gem';
import { MyAvatar } from './Avatar';
import { playSound } from '../utils/audio';
import { ensureScopedProgress } from '../lib/progressSync';
import { countLessons } from '../lib/courseSchema';
import Punch from './Punch';
import RemoveCourseDialog from './RemoveCourseDialog';
import AccountModal from './AccountModal';
import { deal } from '../mascot/cast';
import { groups } from '../data/courses';
import { Banner } from '../features/shop/art';
import { useWallet } from '../contexts/WalletContext';
import { useBackClose } from '../hooks/useBackClose';

function readProgress(course, userId) {
  const totalLessons = countLessons(course.data);
  try {
    const saved = JSON.parse(localStorage.getItem(ensureScopedProgress(course.progressKey, userId)) || '{}');
    const done = Array.isArray(saved.lessonDone) ? saved.lessonDone.length : 0;
    return { totalLessons, done, last: saved.lastDate || '', pct: totalLessons ? Math.min(100, Math.round((done / totalLessons) * 100)) : 0 };
  } catch {
    return { totalLessons, done: 0, last: '', pct: 0 };
  }
}

const Meta = ({ done, totalLessons, pct }) => <span className="meta">
  <span className={`progress sm ${pct ? '' : 'is-empty'}`}><i style={{ width: `${pct}%` }} /></span>
  <span>{done}/{totalLessons}</span>
</span>;

export default function SubjectPicker({ courses, onSelect, onImport, onJoin, onTeach, onRemove, userId, exams = [], onOpenExam, news, onNews, onLeaveClass, shelf, onSignOut }) {
  const wallet = useWallet();
  const [hello] = useState(() => deal('outfit'));
  const [open, setOpen] = useState(null); // área abierta para elegir ruta
  useBackClose(Boolean(open), () => setOpen(null));
  const [removing, setRemoving] = useState(null); // materia propia que se va a borrar
  useBackClose(Boolean(removing), () => setRemoving(null));
  const [account, setAccount] = useState(false); // perfil, al tocar el avatar de arriba
  useBackClose(account, () => setAccount(false));
  useEffect(() => { document.body.style.overflow = account ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [account]);

  const progress = Object.fromEntries(courses.map((c) => [c.id, readProgress(c, userId)]));
  const recent = courses.filter((c) => progress[c.id].last && progress[c.id].pct < 100).sort((a, b) => progress[b.id].last.localeCompare(progress[a.id].last))[0];

  function choose(course) { playSound('tap', true); onSelect(course.id); }

  const courseCard = (course, label) => <button key={course.id} className={`course-card ${label ? 'is-recent' : ''}`} style={{ '--course': course.color }} onClick={() => choose(course)}>
    <CourseFlag course={course} size={30} />
    <span className="body">
      {label && <span className="eyebrow">{label}</span>}
      <span className="name">{course.name}{course.tag && !label && <span className="tag">{course.tag}</span>}{course.custom && <span className="tag">PDF</span>}{course.classId && <span className="tag">Salón</span>}</span>
      <span className="desc">{course.description}</span>
      <Meta {...progress[course.id]} />
    </span>
  </button>;

  const groupCard = (group) => {
    const list = courses.filter((c) => c.group === group.id);
    const done = list.reduce((n, c) => n + progress[c.id].done, 0);
    const totalLessons = list.reduce((n, c) => n + progress[c.id].totalLessons, 0);
    return <button key={group.id} className="course-card is-group" style={{ '--course': group.color }} onClick={() => { playSound('tap', true); setOpen(group); }}>
      <span className="course-flag"><Icon name={group.icon} size={30} /></span>
      <span className="body">
        <span className="name">{group.name}</span>
        <span className="desc">{group.description}</span>
        <span className="track-icons">{list.map((c) => <span key={c.id} style={{ '--course': c.color }}><CourseIcon course={c} size={15} />{c.shortName}</span>)}</span>
        <Meta done={done} totalLessons={totalLessons} pct={Math.round((done / Math.max(1, totalLessons)) * 100)} />
      </span>
    </button>;
  };
  // Cursos: los que trae la app. Mis materias: las creadas desde PDF y las de los salones.
  const mine = courses.filter((c) => c.custom || c.classId);
  const builtIn = courses.filter((c) => !c.custom && !c.classId);
  // Las rutas de una misma área aparecen juntas en una sola tarjeta.
  const shown = new Set();
  const cards = builtIn.map((c) => {
    if (!c.group) return courseCard(c);
    if (shown.has(c.group)) return null;
    shown.add(c.group);
    return groupCard(groups[c.group]);
  });

  return (
    <div className="app">
      <header className="site-head">
        <div className="site-head-inner">
          <Brand />
          <div className="head-actions">
            <span className="stat-chip is-xp" title="Gemas para gastar en la tienda"><Gem size={26} />{wallet.gems.toLocaleString('es')}</span>
            <button className="btn btn-outline btn-sm" onClick={onTeach}>Soy profesor</button>
            <button type="button" className="me-btn" onClick={() => { playSound('tap', true); setAccount(true); }} aria-label="Abrir tu perfil" title="Tu perfil"><MyAvatar size={44} /></button>
          </div>
        </div>
      </header>

      <main className="picker">
        {exams.map((e) => <button key={e.id} className="exam-banner" onClick={() => onOpenExam(e.id)}>
          <span className="exam-banner-icon" aria-hidden="true">📝</span>
          <span className="exam-banner-copy">
            <small>Tu aporte</small>
            <b>{e.title}</b>
            <span>{e.sent === 0 ? 'Todavía nadie lo ha enviado' : e.sent === 1 ? '1 alumno ya lo envió' : `${e.sent} alumnos ya lo enviaron`}</span>
          </span>
          <span className="btn exam-banner-go">Ver y calificar</span>
        </button>)}

        {news}
        <section className={`picker-hero ${wallet.equip.banner ? 'has-banner' : ''}`}>
          <Banner id={wallet.equip.banner} />
          <div className="copy">
            <h1>¿Qué quieres aprender hoy?</h1>
            <p>Repaso GO es tu app de estudio: cursos listos para aprender desde cero y repasos que creas con tus propios apuntes.</p>
          </div>
          <Punch scene="home" label="Jugar con la mascota" outfit={wallet.equip.outfit || hello} />
        </section>

        {recent && courseCard(recent, 'Continúa donde te quedaste')}

        <section className="picker-section" aria-labelledby="cursos">
          <header className="picker-section-head">
            <span className="picker-section-icon is-courses"><Icon name="book" size={26} /></span>
            <div>
              <h2 id="cursos">Cursos</h2>
              <p>Hechos por Repaso GO. Empiezan desde cero y avanzan paso a paso, con práctica en cada lección.</p>
            </div>
          </header>
          <div className="course-grid">{cards}</div>
        </section>

        <section className="picker-section" aria-labelledby="mis-materias">
          <header className="picker-section-head">
            <span className="picker-section-icon is-mine"><Icon name="upload" size={26} /></span>
            <div>
              <h2 id="mis-materias">Mis materias</h2>
              <p>Tus propios repasos: los que creas subiendo el PDF de tu clase y los que te comparte tu profesor.</p>
            </div>
          </header>
          {mine.length > 0 && <div className="course-grid">{mine.map((c) => (c.custom && onRemove
            ? <div key={c.id} className="course-card-wrap">
              {courseCard(c)}
              <button type="button" className="card-remove" onClick={() => setRemoving(c)} aria-label={`Eliminar ${c.name}`} title="Eliminar materia"><Icon name="trash" size={20} /></button>
            </div>
            : courseCard(c)))}</div>}
          <div className={`mine-actions ${mine.length ? '' : 'is-empty'}`}>
            {!mine.length && <Punch className="art" clip="laptop" />}
            {!mine.length && <p className="mine-empty">Todavía no tienes materias. Sube las diapositivas de tu clase y Repaso GO las convierte en lecciones cortas, tarjetas y un simulacro de examen.</p>}
            <button className="mine-action" onClick={onImport}>
              <span className="mine-action-icon"><Icon name="plus" size={28} /></span>
              <span><b>Nueva materia</b><small>Sube un PDF y crea tu repaso</small></span>
            </button>
            <button className="mine-action" onClick={onJoin}>
              <span className="mine-action-icon is-code"><Icon name="key" size={26} /></span>
              <span><b>Tengo un código</b><small>Únete al salón de tu profesor</small></span>
            </button>
          </div>
        </section>
      </main>

      {open && <div className="layer"><div className="layer-page">
        <header className="layer-head">
          <button className="icon-btn" onClick={() => setOpen(null)} aria-label="Volver a los cursos"><Icon name="close" size={26} /></button>
          <div className="titles"><h2>{open.name}</h2></div>
        </header>
        <main className="layer-body track-picker">
          <h1>{open.ask}</h1>
          <div className="course-grid">{courses.filter((c) => c.group === open.id).map((c) => courseCard(c))}</div>
        </main>
      </div></div>}
      {account && <div className="layer"><AccountModal courseList={courses} sound shelf={shelf} onRemoveCourse={onRemove} onLeaveClass={onLeaveClass} onNews={onNews} onClose={() => setAccount(false)} onSignOut={onSignOut} /></div>}
      {removing && <RemoveCourseDialog course={removing} onKeep={() => setRemoving(null)} onRemove={() => { onRemove(removing.id); setRemoving(null); playSound('tap', true); }} />}
    </div>
  );
}
