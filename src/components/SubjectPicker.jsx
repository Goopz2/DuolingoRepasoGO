import { useState } from 'react';
import Icon from './Icon';
import Brand from './Brand';
import Avatar from './Avatar';
import { playSound } from '../utils/audio';
import { ensureScopedProgress } from '../lib/progressSync';
import { countLessons } from '../lib/courseSchema';
import { useAuth } from '../contexts/AuthContext';
import Mascot from './Mascot';
import { deal } from '../mascot/cast';

function readProgress(course, userId) {
  const totalLessons = countLessons(course.data);
  try {
    const saved = JSON.parse(localStorage.getItem(ensureScopedProgress(course.progressKey, userId)) || '{}');
    const done = Array.isArray(saved.lessonDone) ? saved.lessonDone.length : 0;
    return { totalLessons, done, xp: Number(saved.xp || 0), pct: totalLessons ? Math.min(100, Math.round((done / totalLessons) * 100)) : 0 };
  } catch {
    return { totalLessons, done: 0, xp: 0, pct: 0 };
  }
}

export default function SubjectPicker({ courses, onSelect, onImport, onJoin, onTeach, userId }) {
  const { profile } = useAuth();
  const [hello] = useState(() => ({ clip: deal('hello'), outfit: deal('outfit') }));

  function choose(course) {
    playSound('tap', true);
    onSelect(course.id);
  }

  return (
    <div className="app">
      <header className="site-head">
        <div className="site-head-inner">
          <Brand />
          <div className="head-actions">
            <button className="btn btn-outline btn-sm" onClick={onTeach}>Soy profesor</button>
            <Avatar avatarKey={profile?.avatar_key} avatarBg={profile?.avatar_bg} size={40} label="Tu perfil" />
          </div>
        </div>
      </header>

      <main className="picker">
        <section className="picker-hero">
          <div className="copy">
            <h1>¿Qué quieres repasar hoy?</h1>
            <p>Elige una materia y sigue donde te quedaste.</p>
            <button className="btn btn-white btn-sm" onClick={onJoin}>Tengo un código</button>
          </div>
          <Mascot clip={hello.clip} outfit={hello.outfit} />
        </section>

        <div className="course-grid">
          {courses.map((course) => {
            const p = readProgress(course, userId);
            return (
              <button key={course.id} className="course-card" style={{ '--course': course.color }} onClick={() => choose(course)}>
                <span className="course-flag"><Icon name={course.icon} size={30} /></span>
                <span className="body">
                  <span className="name">{course.name}{course.custom && <span className="tag">PDF</span>}{course.classId && <span className="tag">Salón</span>}</span>
                  <span className="desc">{course.description}</span>
                  <span className="meta">
                    <span className={`progress sm ${p.pct ? '' : 'is-empty'}`}><i style={{ width: `${p.pct}%` }} /></span>
                    <span>{p.done}/{p.totalLessons}</span>
                  </span>
                </span>
              </button>
            );
          })}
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
            <span className="eyebrow">Nuevo</span>
            <h2>¿Tienes examen? Sube tus diapositivas.</h2>
            <p>Repaso GO lee el PDF de tu clase y lo convierte en lecciones cortas, casos, tarjetas y un simulacro, como en Duolingo.</p>
            <button className="btn btn-secondary" onClick={onImport}><Icon name="upload" size={18} /> Subir PDF</button>
          </div>
          <Mascot className="art" clip="laptop" />
        </section>
      </main>
    </div>
  );
}
