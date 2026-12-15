import { useEffect, useRef, useState } from 'react';
import CourseUnit from './CourseUnit';
import guideBookIcon from '../assets/guidebook.svg';

export default function CourseRoute({ modules, lessonDefs, lessonDone, masteryFor, onLesson, onGuide, onReview }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const bannerRef = useRef(null);
  const rafRef = useRef(0);

  // El cartel fijo muestra la unidad cuyo inicio ya pasó por debajo de él.
  useEffect(() => {
    setActiveIndex(0);
    const update = () => {
      rafRef.current = 0;
      const banner = bannerRef.current;
      const sections = Array.from(document.querySelectorAll('[data-route-section]'));
      if (!banner || !sections.length) return;
      const triggerY = banner.getBoundingClientRect().bottom + 8;
      let next = 0;
      sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= triggerY) next = index;
      });
      setActiveIndex((current) => (current === next ? current : next));
    };
    const schedule = () => {
      if (!rafRef.current) rafRef.current = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [modules]);

  const active = modules[Math.min(activeIndex, modules.length - 1)] || modules[0];

  return (
    <div className="path">
      <div className="unit-banner-wrap" ref={bannerRef}>
        <header className="unit-banner" style={{ '--unit': active.color }}>
          <div className="copy">
            <span className="kicker">Sección {activeIndex + 1}{active.unit ? `, ${active.unit.toLowerCase()}` : ''}</span>
            <h2>{active.title}</h2>
          </div>
          <button className="guide-btn" type="button" onClick={() => onGuide(active)}>
            <img src={guideBookIcon} alt="" />
            <span>Guía</span>
          </button>
        </header>
      </div>

      {modules.map((module, index) => {
        const previous = modules.slice(0, index).flatMap((m) => lessonDefs[m.id]);
        const unlocked = previous.every((lesson) => lessonDone.includes(lesson.id));
        return (
          <CourseUnit
            key={module.id}
            module={module}
            index={index}
            lessons={lessonDefs[module.id]}
            done={lessonDone}
            mastery={masteryFor(module.id)}
            sectionUnlocked={unlocked}
            onLesson={(lesson) => onLesson(module, lesson)}
            onReview={() => onReview(module)}
          />
        );
      })}
    </div>
  );
}
