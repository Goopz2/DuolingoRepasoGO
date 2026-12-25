import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import Punch from './Punch';
import { unitCast } from '../mascot/cast';

// Zigzag del camino: las unidades pares van a la izquierda y las impares a la derecha.
// Cada valor se multiplica por --zig (path.css), que crece con la pantalla.
const SHIFTS = [0, -0.65, -1, -0.65];
const NAP_PHRASES = ['Zzz… termina la unidad anterior y me despierto', 'Zzz… cinco minutos más'];

function ProgressRing({ value }) {
  const r = 44;
  const len = 2 * Math.PI * r;
  return (
    <svg className="node-ring" viewBox="0 0 98 98" aria-hidden="true">
      <circle className="track" cx="49" cy="49" r={r} />
      {value > 0 && <circle className="fill" cx="49" cy="49" r={r} strokeDasharray={`${(value / 100) * len} ${len}`} />}
    </svg>
  );
}

function Glyph({ kind, check = false, firstSection = false }) {
  const c = 'currentColor';
  if (check) {
    return <svg viewBox="0 0 42 34" aria-hidden="true"><path fill={c} fillRule="evenodd" clipRule="evenodd" d="M18.5239 18.112L14.4053 13.9934C13.1459 12.734 11.104 12.734 9.84455 13.9934C8.58514 15.2528 8.58514 17.2947 9.84455 18.5541L16.1331 24.8427C16.7889 25.4985 17.6569 25.8128 18.5161 25.7856C19.3802 25.817 20.2545 25.5028 20.9142 24.8432L32.2521 13.5053C33.5115 12.2459 33.5115 10.204 32.2521 8.94456C30.9927 7.68515 28.9508 7.68515 27.6914 8.94456L18.5239 18.112Z"/></svg>;
  }
  if (kind === 'practice') {
    return <svg viewBox="0 0 42 34" aria-hidden="true"><line x1="16" y1="20.3246" x2="24.7589" y2="15.2676" stroke={c} strokeWidth="4"/><rect x="17.7635" y="3.66309" width="9.1025" height="26.2961" rx="4.55125" transform="rotate(-30 17.7635 3.66309)" fill={c}/><rect x="2.87354" y="12.2598" width="9.1025" height="26.2961" rx="4.55125" transform="rotate(-30 2.87354 12.2598)" fill={c}/><rect x="25.9183" y="3.62891" width="9.1025" height="18.205" rx="4.55125" transform="rotate(-30 25.9183 3.62891)" fill={c}/><rect x="-1.23499" y="19.3027" width="9.1025" height="18.205" rx="4.55125" transform="rotate(-30 -1.23499 19.3027)" fill={c}/></svg>;
  }
  if (kind === 'case') {
    return <svg viewBox="0 0 42 34" aria-hidden="true"><path d="M42 8.49236C42 6.4901 40.3329 4.86694 38.2765 4.86694H29.9359C24.4521 4.86694 20.0066 9.19536 20.0066 14.5347V31.8401C20.0066 32.5075 20.5686 33.0638 21.2481 32.9753C25.129 32.4696 23.7034 29.5177 30.4323 29.5177C32.3039 29.5177 36.1106 29.5177 38.2776 29.5177C40.3341 29.5177 42 27.8945 42 25.8923V8.49236Z" fill={c}/><path d="M0 8.49237C0 6.4901 1.66706 4.86694 3.72348 4.86694H12.0641C17.5479 4.86694 21.9934 9.19536 21.9934 14.5347V31.8401C21.9934 32.5075 21.4313 33.0594 20.749 32.9948C15.97 32.5427 18.3992 29.3905 11.5676 29.3905C9.69604 29.3905 5.88932 29.3905 3.72233 29.3905C1.66591 29.3905 0 27.7673 0 25.765V8.49237Z" fill={c}/><path d="M36.8864 3.90058C36.8864 2.29877 35.5527 1.00024 33.9076 1.00024H27.95C23.563 1.00024 20.0066 4.46298 20.0066 8.73448V26.1365C20.0066 26.6704 20.4591 27.1221 20.9949 27.0082C23.3482 26.5078 23.1355 24.2029 28.4465 24.2029C29.9718 24.2029 32.1481 24.2029 33.9087 24.2029C35.5538 24.2029 36.8864 22.9044 36.8864 21.3026V3.90058Z" fill="currentColor" opacity=".75"/><path d="M5.11316 3.90058C5.11316 2.29877 6.44681 1.00024 8.09194 1.00024H14.0495C18.4366 1.00024 21.9929 4.46298 21.9929 8.73448V26.1365C21.9929 26.6704 21.5445 27.1184 21.0036 27.0307C18.236 26.5817 18.9484 24.2029 13.5531 24.2029C12.0277 24.2029 9.85141 24.2029 8.09083 24.2029C6.44569 24.2029 5.11316 22.9044 5.11316 21.3026V3.90058Z" fill="currentColor" opacity=".75"/></svg>;
  }
  if (kind === 'mastery') {
    return <svg viewBox="0 0 42 34" aria-hidden="true"><path fill={c} fillRule="evenodd" clipRule="evenodd" d="M14.0867 0.656357C11.241 -0.566997 7.97179 1.50405 7.97179 4.66166V13.4091C7.97179 19.8104 12.3546 25.1645 18.2181 26.5027C19.2287 26.8827 19.5393 27.3939 19.5793 27.8013V27.8899L19.579 27.8896L19.5793 27.8957V27.9759C19.5687 28.2279 19.4591 28.5701 19.1536 28.8471H15.9409C15.1526 28.8471 14.5136 29.4861 14.5136 30.2744C14.5136 30.435 14.5401 30.5893 14.5889 30.7333H13.0182C12.2272 30.7333 11.5859 31.3746 11.5859 32.1657C11.5859 32.9568 12.2272 33.598 13.0182 33.598H28.7601C29.5512 33.598 30.1925 32.9568 30.1925 32.1657C30.1925 31.3746 29.5512 30.7333 28.7601 30.7333H27.4615C27.5103 30.5893 27.5368 30.435 27.5368 30.2744C27.5368 29.4861 26.8978 28.8471 26.1095 28.8471H22.8507C22.5685 28.6241 22.4241 28.3499 22.3681 28.1133V27.8309C22.4457 27.3726 22.8765 26.805 24.2268 26.4375C29.9533 24.998 34.2011 19.711 34.2011 13.4091V4.66166C34.2011 1.50405 30.9319 -0.566996 28.0862 0.656358C25.4325 1.79713 22.5919 2.84158 21.0864 2.84158C19.581 2.84158 16.7403 1.79713 14.0867 0.656357ZM4.35009 16.3748C2.6223 15.4664 1.68222 13.4485 2.20034 11.4887C2.30684 11.0859 2.71874 10.8494 3.12034 10.9605L3.25989 10.9991C4.46034 11.3312 5.40222 12.1498 5.93 13.1841C6.27824 13.3866 6.50967 13.7663 6.50263 14.1977C6.48629 15.1997 6.65091 16.9075 7.20872 18.6485C7.76885 20.3967 8.68562 22.0565 10.0855 23.122C10.5909 23.5066 10.6887 24.2281 10.3041 24.7335C10.2195 24.8446 10.1187 24.936 10.0075 25.0069C9.05615 26.8441 6.86647 27.7005 4.88711 26.9278C4.50596 26.7791 4.31291 26.3477 4.45591 25.9643L4.57108 25.6556C5.00725 24.4863 5.91081 23.6374 6.98825 23.2401C6.67974 22.8379 6.40435 22.4164 6.15877 21.9847C4.26086 22.3411 2.32119 21.3362 1.55668 19.4685C1.39911 19.0836 1.58132 18.6388 1.96365 18.475L2.11386 18.4107C2.9626 18.0472 3.85995 17.9849 4.68935 18.1762C4.53785 17.5503 4.42727 16.9423 4.35009 16.3748ZM35.6154 13.2459C35.3208 13.4585 35.1315 13.8069 35.1379 14.1977C35.1542 15.1997 34.9896 16.9075 34.4318 18.6485C33.8717 20.3967 32.9549 22.0565 31.555 23.122C31.0496 23.5066 30.9518 24.2281 31.3364 24.7335C31.4351 24.8632 31.556 24.9661 31.6897 25.0408C32.6503 26.8546 34.8252 27.6957 36.7924 26.9278C37.1735 26.7791 37.3666 26.3477 37.2236 25.9643L37.1084 25.6556C36.6681 24.4753 35.7516 23.6214 34.6608 23.229C34.9786 22.8134 35.2612 22.3774 35.5122 21.9309C37.4859 22.4262 39.5623 21.4168 40.3598 19.4685C40.5174 19.0836 40.3352 18.6388 39.9528 18.475L39.8026 18.4107C38.852 18.0035 37.8405 17.9743 36.9317 18.2559C37.0997 17.5756 37.2193 16.9152 37.3 16.3035C39.0398 15.3373 39.9272 13.2427 39.3135 11.2768C39.1894 10.8792 38.7679 10.6618 38.372 10.7911L38.2291 10.8378C37.0073 11.2369 36.0835 12.1414 35.6154 13.2459Z"/></svg>;
  }
  if (firstSection) {
    return <Icon name="star" size={50}/>;
  }
  return <svg viewBox="0 0 42 34" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M22.0423 14.9989C23.4698 15.8749 23.4698 17.9491 22.0423 18.825L8.91839 26.8783C7.42288 27.796 5.5 26.7199 5.5 24.9653V8.85865C5.5 7.10401 7.42288 6.02791 8.9184 6.94562L22.0423 14.9989Z" fill={c}/><path fillRule="evenodd" clipRule="evenodd" d="M35.4535 14.9989C36.881 15.8749 36.881 17.9491 35.4535 18.825L22.3296 26.8783C20.8341 27.796 18.9112 26.7199 18.9112 24.9653V8.85865C18.9112 7.10401 20.8341 6.02791 22.3296 6.94562L35.4535 14.9989Z" fill={c}/></svg>;
}

// Globo que sale al tocar un círculo: dice qué toca antes de entrar. Se cierra tocando fuera o con Escape.
function NodeCard({ shift, title, text, action, onGo, onClose }) {
  const box = useRef(null);
  useEffect(() => {
    const row = box.current.parentElement;
    (box.current.querySelector('.btn') || box.current).focus({ preventScroll: true });
    box.current.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const out = (e) => { if (!row.contains(e.target)) onClose(); };
    const esc = (e) => {
      if (e.key !== 'Escape') return;
      onClose();
      row.querySelector('.node')?.focus({ preventScroll: true });
    };
    document.addEventListener('pointerdown', out);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc); };
  }, [onClose]);
  return <div ref={box} className={`node-card ${action ? '' : 'is-locked'}`} role="dialog" aria-label={title} tabIndex={-1} style={{ '--x': shift }}>
    <strong>{title}</strong>
    <p>{text}</p>
    {action && <button type="button" className="btn" onClick={onGo}>{action}</button>}
  </div>;
}

export default function CourseUnit({ module, index, seed, lessons, done, mastery, sectionUnlocked = true, onLesson, onReview }) {
  const allDone = lessons.every((l) => done.includes(l.id));
  const [open, setOpen] = useState(null); // círculo con el globo abierto
  const close = useRef(() => setOpen(null)).current;
  const toggle = (id) => setOpen((now) => (now === id ? null : id));
  const dir = index % 2 === 0 ? 1 : -1;
  const shift = (i) => SHIFTS[i % SHIFTS.length] * dir;
  // Duerme en las unidades bloqueadas y celebra en las terminadas.
  const mascot = unitCast(allDone ? 'done' : sectionUnlocked ? 'open' : 'locked', index, seed);
  const asleep = !allDone && !sectionUnlocked;
  return (
    <section className={`unit ${open ? 'has-card' : ''}`} style={{ '--unit': module.color }} data-route-section>
      {index > 0 && <div className="unit-divider">{module.title}</div>}
      <div className="unit-path">
        {lessons.map((lesson, i) => {
          const isDone = done.includes(lesson.id);
          const unlocked = sectionUnlocked && (i === 0 || done.includes(lessons[i - 1].id));
          const jumpable = !sectionUnlocked && index > 0 && i === 0;
          const enabled = unlocked || jumpable || isDone;
          const current = unlocked && !isDone;
          return (
            <div className={`node-row ${current || jumpable ? 'has-bubble' : ''} ${open === lesson.id ? 'is-open' : ''}`} style={{ '--x': shift(i) }} key={lesson.id}>
              <div className={`node-wrap ${current ? 'is-current' : ''}`}>
                {current && <ProgressRing value={mastery} />}
                {current && <div className="node-bubble">Empezar</div>}
                {jumpable && <div className="node-bubble is-jump">¿Saltar aquí?</div>}
                <button
                  className={`node ${isDone ? 'is-done' : ''} ${!enabled ? 'is-locked' : ''} ${jumpable ? 'is-jump' : ''}`}
                  onClick={() => toggle(lesson.id)}
                  aria-expanded={open === lesson.id}
                  aria-label={`${lesson.name || 'Lección'} ${i + 1}${isDone ? ' (completada)' : enabled ? '' : ' (cerrada)'}`}
                >
                  <Glyph kind={lesson.kind} check={isDone} firstSection={!isDone && index === 0 && i === 0} />
                </button>
              </div>
              {open === lesson.id && <NodeCard
                shift={shift(i)} title={module.title} onClose={close} onGo={() => onLesson(lesson)}
                text={!enabled ? 'Termina las lecciones de arriba para abrir esta.' : jumpable ? '¿Ya sabes lo anterior? Empieza desde aquí.' : isDone ? '¡Ya la completaste! Puedes repasarla.' : `Lección ${i + 1} de ${lessons.length}`}
                action={!enabled ? null : isDone ? 'Repasar' : 'Empezar'}
              />}
            </div>
          );
        })}
        <div className={`node-row ${open === 'mastery' ? 'is-open' : ''}`} style={{ '--x': shift(lessons.length) }}>
          <div className="node-wrap">
            <button
              className={`node is-mastery ${allDone ? '' : 'is-locked'} ${allDone && mastery >= 80 ? 'is-done' : ''}`}
              onClick={() => toggle('mastery')}
              aria-expanded={open === 'mastery'}
              aria-label={`Repaso de la unidad${allDone ? '' : ' (cerrado)'}`}
            >
              <Glyph kind="mastery" />
            </button>
          </div>
          {open === 'mastery' && <NodeCard
            shift={shift(lessons.length)} title="Repaso de la unidad" onClose={close} onGo={onReview}
            text={allDone ? 'Pon a prueba todo lo que aprendiste aquí.' : 'Termina todas las lecciones de la unidad para abrirlo.'}
            action={allDone ? 'Empezar' : null}
          />}
        </div>
        <Punch label="Saludar a la mascota" className={`path-mascot ${dir > 0 ? 'is-right' : 'is-left'}`} {...mascot} pace="breathe" phrases={asleep ? NAP_PHRASES : undefined} />
      </div>
    </section>
  );
}
