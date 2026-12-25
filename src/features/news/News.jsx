import { Suspense, lazy, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Icon from '../../components/Icon';
import Gem from '../../components/Gem';
import Mascot from '../../components/Mascot';
import { Avatar, MyAvatar, avatarLabel, avatarOptions, normalizeAvatarKey } from '../../components/Avatar';
import { CourseIcon } from '../../components/CourseFlag';
import { useAuth } from '../../contexts/AuthContext';
import { useWallet } from '../../contexts/WalletContext';
import { courseList } from '../../data/courses';
import { levelInfo } from '../../lib/level';
import { playSound } from '../../utils/audio';
import { FACES } from '../avatars/faces';
import TrophyArt from '../certificate/TrophyArt';
import { diploma } from '../certificate/diploma';
import { leap } from '../certificate/leap';
import { Medal } from '../medals/Medal';
import MedalRoom from '../medals/MedalRoom';
import { calm } from '../medals/toss';
import { medalState } from '../medals/state';
import { AVATARS as EXCLUSIVE, BADGES } from '../shop/catalog';
import FilmCard from '../welcome/FilmCard';
import { useBackClose } from '../../hooks/useBackClose';
import { markNewsSeen } from './seen';

const CourseWelcome = lazy(() => import('../welcome/CourseWelcome'));

// Novedades: láminas que se tocan, lo más nuevo primero. Sirve con cuenta (?novedades desde la app) y sin ella (enlace para compartir).
// canCreate: si la cuenta tiene el creador de aportes; sin él, esa lámina no sale.
export default function News({ canCreate, onClose, onCreate, onCourse }) {
  const { user } = useAuth();
  const slides = canCreate ? [...SLIDES, ['teacher', TeacherSlide]] : SLIDES;
  const [at, setAt] = useState(0);
  const root = useRef(null);
  const last = at >= slides.length - 1;
  const [kind, Slide] = slides[at];

  useEffect(() => { if (user) markNewsSeen(user.id); }, [user?.id]);
  useEffect(() => {
    const before = document.title; document.title = 'Novedades · Repaso GO';
    return () => { document.title = before; };
  }, []);
  // Las miradas siguen al dedo o al mouse.
  useEffect(() => {
    const look = (e) => {
      const r = root.current.getBoundingClientRect(); const dx = e.clientX - (r.left + r.width / 2); const dy = e.clientY - (r.top + r.height * 0.4);
      const k = 1 / Math.max(140, Math.hypot(dx, dy));
      root.current.style.setProperty('--gx', (dx * k).toFixed(2)); root.current.style.setProperty('--gy', (dy * k).toFixed(2));
    };
    window.addEventListener('pointermove', look, { passive: true }); window.addEventListener('pointerdown', look, { passive: true });
    return () => { window.removeEventListener('pointermove', look); window.removeEventListener('pointerdown', look); };
  }, []);

  function next() {
    if (last) { onClose(); return; }
    setAt(at + 1); window.scrollTo({ top: 0 });
  }
  return <div className={`news is-${kind}`} ref={root}>
    <header className="news-head">
      <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar novedades"><Icon name="close" size={26} /></button>
      <nav aria-label="Novedades">{slides.map((_, n) => <button type="button" key={n} className={n <= at ? 'is-on' : ''} aria-label={`Novedad ${n + 1} de ${slides.length}`} aria-current={n === at ? 'step' : undefined} onClick={() => setAt(n)}><i /></button>)}</nav>
    </header>
    <Slide key={at} next={next} end={last ? (user ? 'Listo' : 'Empieza ahora') : 'Continuar'} onCreate={onCreate} onCourse={onCourse} />
  </div>;
}

// Lámina: el escenario, el texto y hasta dos botones. En celular el escenario va arriba.
function Page({ stage, title, children, main, second }) {
  const heading = useRef(null);
  useEffect(() => { heading.current.focus({ preventScroll: true }); }, []);
  return <main className="news-page">
    <div className="news-stage">{stage}</div>
    <div className="news-say">
      <h1 ref={heading} tabIndex={-1}>{title}</h1>
      <div className="news-text" aria-live="polite">{children}</div>
    </div>
    <div className="news-actions">{main}{second}</div>
  </main>;
}

// Lienzo de tamaño fijo que se escala al espacio disponible.
function Fit({ w, h, children, className = '', ...rest }) {
  const box = useRef(null);
  useLayoutEffect(() => {
    const el = box.current; const fit = () => el.style.setProperty('--k', Math.min(1.15, el.clientWidth / w, el.clientHeight / h));
    fit(); const size = new ResizeObserver(fit); size.observe(el);
    return () => size.disconnect();
  }, [w, h]);
  return <div className="news-fit" ref={box}><div className={className} style={{ width: w, height: h, margin: `${-h / 2}px 0 0 ${-w / 2}px` }} {...rest}>{children}</div></div>;
}

const hop = (el) => !calm() && el.animate([{ transform: 'none' }, { transform: 'scale(1.14, .84)', offset: 0.2 }, { transform: 'translateY(-26px) scale(.94, 1.1) rotate(-8deg)', offset: 0.48 }, { transform: 'scale(1.08, .9)', offset: 0.78 }, { transform: 'none' }], { duration: 600, easing: 'ease-out' });

/* ---------- Punch estrena look ---------- */
const MOVES = [['wave', null], ['disco', null], ['muscles', 'hero'], ['celebrate', 'party'], ['study', 'scholar'], ['kiss', null], ['groove', 'artist'], ['celebrate', 'king']];

// Cada toque: otra actuación, a veces con disfraz.
function LookSlide({ next, end }) {
  const [n, setN] = useState(0);
  const [clip, outfit] = MOVES[n % MOVES.length];
  const more = () => { playSound('tap', true); setN(n + 1); };
  return <Page
    title="Punch estrena look"
    stage={<button type="button" className="news-look" onClick={more} aria-label="Punch. Tócalo para ver otra animación"><Mascot clip={clip} outfit={outfit} box={[-206, -452, 440, 476]} /></button>}
    main={<button type="button" className="btn" onClick={next}>{end}</button>}
    second={<button type="button" className="btn btn-ghost" onClick={more}>Ver otra animación</button>}
  >
    <p>Ahora gira, se acerca y actúa con más vida, y su peluche también. Tócalo para verlos.</p>
  </Page>;
}

/* ---------- Trofeos y certificado ---------- */
const PLATES = ['arithmetic', 'python', 'english', 'chess', 'geometry', 'javascript', 'fractions'].map((id) => courseList.find((c) => c.id === id));
const TODAY = new Date().toLocaleDateString('en-CA'); // AAAA-MM-DD

// Cada toque: Punch salta y la placa cambia de curso.
function TrophySlide({ next, end }) {
  const [n, setN] = useState(0);
  const [paper, setPaper] = useState(false);
  const box = useRef(null);
  const course = PLATES[n % PLATES.length];
  const art = useMemo(() => (paper ? diploma({ name: 'Tu nombre', course, date: TODAY }) : ''), [paper, course]);
  useLayoutEffect(() => { if (n && !paper && !calm()) leap(box.current, n % 3 === 0); }, [n]); // eslint-disable-line react-hooks/exhaustive-deps

  return <Page
    title={paper ? 'Y un certificado con tu nombre' : 'Gana a Punch de oro'}
    stage={paper
      ? <div className="news-paper" role="img" aria-label={`Muestra del certificado de ${course.name}`} dangerouslySetInnerHTML={{ __html: art }} />
      : <button type="button" className={`news-trophy ${n ? 'is-still' : ''}`} ref={box} onClick={() => { playSound('tap', true); setN(n + 1); }} aria-label={`Trofeo de ${course.shortName}. Tócalo para ver el de otro curso`}><TrophyArt course={course} live sky /></button>}
    main={<button type="button" className="btn" onClick={next}>{end}</button>}
    second={<button type="button" className="btn btn-ghost" onClick={() => { playSound('tap', true); setPaper(!paper); }}>{paper ? 'Ver el trofeo' : 'Ver el certificado'}</button>}
  >
    <p>{paper ? 'Se descarga como imagen para que lo guardes o lo presumas.' : 'Termina un curso y es tuyo. Tócalo: hay uno por cada curso.'}</p>
  </Page>;
}

/* ---------- Matemática desde cero ---------- */
const MATH = courseList.filter((c) => c.group === 'math');
const STEP = 520 / MATH.length;

// Escalera de cursos: Punch salta al escalón que se toca.
function MathSlide({ next, end, onCourse }) {
  const { user } = useAuth();
  const [n, setN] = useState(0);
  const punch = useRef(null);
  const course = MATH[n];
  function climb(i) { playSound('tap', true); setN(i); if (i !== n) hop(punch.current); }
  return <Page
    title={`Matemática desde cero, en ${MATH.length} pasos`}
    stage={<Fit w={520} h={540} className="news-stairs" role="group" aria-label="Cursos de matemática">
      {MATH.map((c, i) => <button type="button" key={c.id} aria-pressed={i === n} aria-label={c.name} onClick={() => climb(i)} style={{ '--course': c.color, '--n': i, left: i * STEP + 2, width: STEP - 4, height: 104 + i * 45 }}><CourseIcon course={c} size={36} /></button>)}
      <div className="news-climber" style={{ transform: `translate(${(n + 0.5) * STEP - 66}px, ${-(104 + n * 45)}px)` }}><span ref={punch}><Mascot clip="wave" /></span></div>
    </Fit>}
    main={<button type="button" className="btn" onClick={next}>{end}</button>}
    second={user && onCourse && <button type="button" className="btn btn-ghost" onClick={() => onCourse(course.id)}>Ir a {course.shortName}</button>}
  >
    <p><b>{course.shortName}.</b> {course.description}</p>
  </Page>;
}

/* ---------- Medallas ---------- */
const PACK = [[100, 104, -8], [262, 84, 3], [420, 106, 8], [88, 270, 6], [260, 266, 0], [434, 276, -7], [104, 438, -5], [266, 448, 5], [424, 444, 8]];
const ORDER = [1, 2, 3, 4, 0, 5, 6, 7, 8]; // el pollito va al centro: es el que se despierta
const HERO = 4;

function MedalSlide({ next, end }) {
  const wallet = useWallet();
  const [awake, setAwake] = useState(false);
  const [room, setRoom] = useState(false);
  const states = wallet ? BADGES.map((b) => medalState(b, wallet, levelInfo(wallet.totalXp))) : [];
  const won = states.filter((s) => s.won).length; const ready = states.filter((s) => s.ready).length;
  const wake = () => { if (awake) return; playSound('correct', true); setAwake(true); };
  const mine = ready ? `En tu perfil tienes ${ready} lista${ready > 1 ? 's' : ''} para despertar.` : won ? `Ya tienes ${won} de 9.` : 'La primera llega en el nivel 3.';

  return <>
    <Page
      title={awake ? '¡Las 9 medallas despertaron!' : 'Shhh… hay alguien durmiendo'}
      stage={<Fit w={520} h={540} className={`news-medals ${awake ? 'is-awake' : ''}`} aria-hidden="true">
        <svg className="news-rays" viewBox="-160 -160 320 320" width="320" height="320">{Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 -126V-152" transform={`rotate(${(i * 360) / 14})`} stroke={['#ffc800', '#1cb0f6', '#ff4b4b', '#58cc02'][i % 4]} strokeWidth="11" strokeLinecap="round" />)}</svg>
        {ORDER.map((id, n) => <span key={id} className={`news-medal ${n === HERO ? 'is-hero' : ''}`} style={{ '--x': `${PACK[n][0] - 103}px`, '--y': `${PACK[n][1] - 103}px`, '--r': `${PACK[n][2]}deg`, '--n': Math.round(Math.hypot(PACK[n][0] - 260, PACK[n][1] - 266) / 40) + (n % 3) }}
          onClick={(e) => (awake ? hop(e.currentTarget.firstChild) : wake())}><span>{n === HERO && <Medal id={BADGES[id].id} size={206} off progress={1} className="is-nap" />}<Medal id={BADGES[id].id} size={206} /></span></span>)}
      </Fit>}
      main={awake ? <button type="button" className="btn" onClick={next}>{end}</button> : <button type="button" className="btn btn-gold" onClick={wake}>Despertarla</button>}
      second={awake && wallet && <button type="button" className="btn btn-ghost" onClick={() => setRoom(true)}>Ver las mías</button>}
    >
      {awake ? <p>Te siguen con la mirada y brincan si las tocas. {wallet ? mine : 'Se ganan subiendo de nivel.'}</p> : <p>Tócala para ver qué pasa.</p>}
    </Page>
    {room && <MedalRoom start={Math.max(0, states.findLastIndex((s) => s.won || s.ready))} sound onClose={() => setRoom(false)} onStudy={() => setRoom(false)} />}
  </>;
}

/* ---------- Personajes ---------- */
const TINTS = ['#89C2FF', '#FFD166', '#F29CC2', '#77D7D2', '#C7A6FF', '#FFB86B', '#8ED081'];
const ALL = [...avatarOptions, ...Object.keys(FACES).filter((id) => id.startsWith('x-'))];

function AvatarSlide({ next, end }) {
  const { user, profile, updateProfile } = useAuth();
  const wallet = useWallet();
  const current = user ? normalizeAvatarKey(profile?.avatar_key) : null;
  const [pick, setPick] = useState(current || 'fox');
  const [state, setState] = useState(''); // '' · saving · saved · error
  const big = useRef(null);
  const special = EXCLUSIVE.find((a) => a.id === pick);
  const locked = Boolean(special) && !wallet?.owned.includes(pick);
  const canWear = Boolean(user) && pick !== current && !locked;

  function choose(id) { playSound('tap', true); setPick(id); setState(''); if (id !== pick) hop(big.current); }
  async function wear() {
    setState('saving');
    try { await updateProfile({ avatar_key: pick }); setState('saved'); playSound('correct', true); hop(big.current); } catch { setState('error'); }
  }
  const props = { avatarKey: pick, size: 190, label: avatarLabel(pick) };
  return <Page
    title="26 personajes con vida"
    stage={<div className="news-cast">
      <div className="news-face"><span ref={big}>{user ? <MyAvatar {...props} /> : <Avatar {...props} avatarBg={TINTS[ALL.indexOf(pick) % TINTS.length]} />}</span></div>
      <p className="news-name"><b>{avatarLabel(pick)}</b>{special && (locked ? <span><Gem size={20} />En la tienda</span> : <span>Ya es tuyo</span>)}</p>
      <div className="news-faces" role="group" aria-label="Elige un personaje">{ALL.map((id, n) => <button type="button" key={id} aria-pressed={id === pick} aria-label={avatarLabel(id)} onClick={() => choose(id)}><Avatar avatarKey={id} avatarBg={TINTS[n % TINTS.length]} size={48} /></button>)}</div>
    </div>}
    main={canWear ? <button type="button" className="btn btn-secondary" onClick={wear} disabled={state === 'saving'}>{state === 'saving' ? 'Guardando…' : 'Ponérmelo'}</button> : <button type="button" className="btn" onClick={next}>{end}</button>}
    second={canWear && <button type="button" className="btn btn-ghost" onClick={next}>{end === 'Listo' ? 'Dejar el mío' : 'Seguir sin cambiarlo'}</button>}
  >
    <p className={state === 'error' ? 'is-error' : ''}>{state === 'saved' ? '¡Te queda genial! Ya está en tu perfil.' : state === 'error' ? 'No se pudo guardar. Revisa tu conexión y vuelve a intentar.' : 'Parpadean y te miran. Toca uno para probártelo.'}</p>
  </Page>;
}

/* ---------- Aportes para profesores ---------- */
const GRADES = [['cat', '#FFD166', 'Sofía', '10'], ['dog', '#89C2FF', 'Mateo', '9'], ['rabbit', '#F29CC2', 'Lucía', '8,5']];

function TeacherSlide({ next, end, onCreate }) {
  const { user } = useAuth();
  return <Page
    title="¿Eres profe? Crea tus aportes"
    stage={<Fit w={520} h={530} className="news-class" aria-hidden="true">
      <div className="news-ask"><small>Pregunta 1</small><b>¿Qué animal vuela?</b>{['Perro', 'Águila', 'Pez'].map((o, i) => <span key={o} className={`choice ${i === 1 ? 'is-correct' : ''}`}><span className="choice-key">{i === 1 ? <Icon name="check" size={16} /> : i + 1}</span>{o}</span>)}</div>
      <div className="news-grades"><small>Notas</small>{GRADES.map(([id, bg, name, grade], n) => <p key={name} style={{ '--n': n }}><Avatar avatarKey={id} avatarBg={bg} size={44} /><b>{name}</b><em>{grade}</em></p>)}</div>
      <span className="news-link"><Icon name="check" size={20} />Enlace enviado</span>
      <div className="news-punch"><Mascot clip="wave" outfit="scholar" /></div>
    </Fit>}
    main={<button type="button" className="btn" onClick={next}>{end}</button>}
    second={user && <button type="button" className="btn btn-ghost" onClick={onCreate}>Crear un aporte</button>}
  >
    <p>Arma las preguntas, comparte el enlace y la app califica sola.</p>
  </Page>;
}

/* ---------- Video de bienvenida de Ajedrez ---------- */
function FilmSlide({ next, end }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  useBackClose(open, close);
  return <Page
    title="Ajedrez estrena bienvenida"
    stage={<FilmCard id="chess" onClick={() => setOpen(true)} />}
    main={<button type="button" className="btn" onClick={next}>{end}</button>}
    second={open && <Suspense fallback={null}><CourseWelcome id="chess" sound onClose={close} /></Suspense>}
  >
    <p>Punch y su peluche se enfrentan en el tablero. Míralo antes de tu primera lección.</p>
  </Page>;
}

const SLIDES = [['film', FilmSlide], ['look', LookSlide], ['trophy', TrophySlide], ['math', MathSlide], ['medals', MedalSlide], ['faces', AvatarSlide]];
