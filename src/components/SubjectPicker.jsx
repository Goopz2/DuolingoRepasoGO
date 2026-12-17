import { useState } from 'react';
import Icon from './Icon';
import Brand from './Brand';
import Gem from './Gem';
import { MyAvatar } from './Avatar';
import { playSound } from '../utils/audio';
import { ensureScopedProgress } from '../lib/progressSync';
import { countLessons } from '../lib/courseSchema';
import Mascot from './Mascot';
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

export default function SubjectPicker({ courses, onSelect, onImport, onJoin, onTeach, userId }) {
  const wallet = useWallet();
  const [hello] = useState(() => ({ clip: deal('hello'), outfit: deal('outfit') }));
  const [open, setOpen] = useState(null); // área abierta para elegir ruta
  useBackClose(Boolean(open), () => setOpen(null));

  const progress = Object.fromEntries(courses.map((c) => [c.id, readProgress(c, userId)]));
  const recent = courses.filter((c) => progress[c.id].last && progress[c.id].pct < 100).sort((a, b) => progress[b.id].last.localeCompare(progress[a.id].last))[0];

  function choose(course) { playSound('tap', true); onSelect(course.id); }

  const courseCard = (course, label) => <button key={course.id} className={`course-card ${label ? 'is-recent' : ''}`} style={{ '--course': course.color }} onClick={() => choose(course)}>
    <span className="course-flag"><Icon name={course.icon} size={30} /></span>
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
        <span className="track-icons">{list.map((c) => <span key={c.id} style={{ '--course': c.color }}><Icon name={c.icon} size={16} />{c.shortName}</span>)}</span>
        <Meta done={done} totalLessons={totalLessons} pct={Math.round((done / Math.max(1, totalLessons)) * 100)} />
      </span>
    </button>;
  };
  // Salones primero; las materias con área aparecen juntas en una sola tarjeta.
  const shown = new Set();
  const cards = courses.map((c) => {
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
            <MyAvatar size={44} label="Tu perfil" />
          </div>
        </div>
      </header>

      <main className="picker">
        <section className={`picker-hero ${wallet.equip.banner ? 'has-banner' : ''}`}>
          <Banner id={wallet.equip.banner} />
          <div className="copy">
            <h1>¿Qué quieres aprender hoy?</h1>
            <p>Lecciones cortas en las que practicas de verdad.</p>
            <button className="btn btn-white btn-sm" onClick={onJoin}>Tengo un código</button>
          </div>
          <Mascot clip={hello.clip} outfit={wallet.equip.outfit || hello.outfit} />
        </section>

        {recent && courseCard(recent, 'Continúa donde te quedaste')}

        <div className="course-grid">
          {cards}
          <button className="course-card is-new" onClick={onImport}>
            <span className="course-flag"><Icon name="plus" size={30} /></span>
            <span className="body">
              <span className="name">Nueva materia</span>
              <span className="desc">Sube los PDF de tus diapositivas y crea tu propio repaso.</span>
            </span>
          </button>
        </div>

        <section className="pdf-promo">
          <div style={{ display: 'grid', gap: 12 }}>
            <h2>¿Tienes examen? Sube tus diapositivas.</h2>
            <p>Repaso GO lee el PDF de tu clase y lo convierte en lecciones cortas, casos, tarjetas y un simulacro.</p>
            <button className="btn btn-secondary" onClick={onImport}><Icon name="upload" size={18} /> Subir PDF</button>
          </div>
          <Mascot className="art" clip="laptop" />
        </section>
      </main>

      {open && <div className="layer"><div className="layer-page">
        <header className="layer-head">
          <button className="icon-btn" onClick={() => setOpen(null)} aria-label="Volver a las materias"><Icon name="close" size={26} /></button>
          <div className="titles"><h2>{open.name}</h2></div>
        </header>
        <main className="layer-body track-picker">
          <h1>{open.ask}</h1>
          <div className="course-grid">{courses.filter((c) => c.group === open.id).map((c) => courseCard(c))}</div>
        </main>
      </div></div>}
    </div>
  );
}
