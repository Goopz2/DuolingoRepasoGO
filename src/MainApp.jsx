import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useProgress } from './hooks/useProgress';
import { useCourses } from './hooks/useCourses';
import { allItems, itemByQuestionId, lessonItems, moduleTitle, shuffle } from './utils/questions';
import { cue, playSound, preload } from './utils/audio';
import { useAuth } from './contexts/AuthContext';
import { hydrateAllCoursesFromCloud } from './lib/progressSync';
import Login from './components/Login';
import SplashScreen from './components/SplashScreen';
import PasswordRecovery from './components/PasswordRecovery';
import AccountModal from './components/AccountModal';
import SubjectPicker from './components/SubjectPicker';
import TopBar from './components/TopBar';
import BottomNav from './components/BottomNav';
import DesktopSidebar from './components/DesktopSidebar';
import RightRail from './components/RightRail';
import CourseRoute from './components/CourseRoute';
import LessonIntro from './components/LessonIntro';
import Guidebook from './components/Guidebook';
import QuizEngine from './components/QuizEngine';
import ResultScreen from './components/ResultScreen';
import Flashcards from './components/Flashcards';
import WordBook from './components/WordBook';
import { Words } from './components/Rich';
import { WalletProvider, useWallet } from './contexts/WalletContext';
import { dueIds } from './lib/srs';
import { missedDays } from './lib/streak';
import { bestKey } from './features/games/list';
import { GEMS, REWARDS } from './features/shop/catalog';
import Icon from './components/Icon';
import PdfImport from './features/pdf-import/PdfImport';
import Punch from './components/Punch';
import { Look, deal } from './mascot/cast';
import QuitDialog from './components/QuitDialog';
import { useBackClose } from './hooks/useBackClose';
import DemoBar from './components/DemoBar';
import JoinClass from './features/classes/JoinClass';
import { classError, classesApi, clearPendingJoin, flushAnswers, logAnswer, pendingJoin } from './lib/classes';
import { demoMode } from './lib/demo';
import { examsApi } from './lib/exams';
import NewsCard from './features/news/NewsCard';
import CertificateCard from './features/certificate/CertificateCard';
import FilmCard from './features/welcome/FilmCard';

const loadLevelUp = () => import('./components/LevelUp');
// Si no se puede bajar la celebración (sin internet), se salta: el premio queda en la ruta de niveles
const LevelUp = lazy(() => loadLevelUp().catch(() => ({ default: SkipLevelUp })));
function SkipLevelUp({ onClose }) { useEffect(() => { onClose(); }, []); return null; } // eslint-disable-line react-hooks/exhaustive-deps
// La bienvenida en video de un curso también se salta si no carga
const CourseWelcome = lazy(() => import('./features/welcome/CourseWelcome').catch(() => ({ default: SkipWelcome })));
function SkipWelcome({ onClose, onFail = onClose }) { useEffect(() => { onFail(); }, []); return null; } // eslint-disable-line react-hooks/exhaustive-deps
const Certificate = lazy(() => import('./features/certificate/Certificate'));
const Shop = lazy(() => import('./features/shop/Shop'));
const GamesHub = lazy(() => import('./features/games/GamesHub'));
const Game = lazy(() => import('./features/games/Game'));
const TeacherPanel = lazy(() => import('./features/classes/TeacherPanel'));
const ExamPanel = lazy(() => import('./features/exams/ExamPanel'));
const News = lazy(() => import('./features/news/News'));

function courseFromUrl() {
  try {
    return new URLSearchParams(window.location.search).get('course');
  } catch {
    return null;
  }
}

// ?panel=        lista de salones del profesor
// ?panel=<id>    un salón
function panelFromUrl() {
  try {
    return new URLSearchParams(window.location.search).get('panel');
  } catch {
    return null;
  }
}

// ?calificar=<id>  el profesor revisa y califica un aporte
// ?novedades       lo último que llegó a la app (también se puede ver sin cuenta)
const param = (name) => { try { return new URLSearchParams(window.location.search).get(name); } catch { return null; } };

export default function MainApp() {
  const { user, profile, loading: authLoading, authEvent, signOut } = useAuth();
  const { courses, courseList, addCourse, removeCourse, syncCourses, refreshClasses } = useCourses(user?.id);
  const [panel, setPanel] = useState(panelFromUrl);
  const [grading, setGrading] = useState(() => param('calificar'));
  const [myExams, setMyExams] = useState(null); // null: todavía no se sabe
  const [news, setNews] = useState(() => param('novedades') !== null);
  const [importedId, setImportedId] = useState(null);
  const [joining, setJoining] = useState(() => Boolean(pendingJoin()));
  const closeJoin = () => { clearPendingJoin(); setJoining(false); };
  useBackClose(Boolean(user) && joining, closeJoin);
  const [selectedCourseId, setSelectedCourseId] = useState(courseFromUrl);
  const [cloudReady, setCloudReady] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  useBackClose(importOpen, () => setImportOpen(false));

  useEffect(() => {
    const onPop = () => { setSelectedCourseId(courseFromUrl()); setPanel(panelFromUrl()); setGrading(param('calificar')); setNews(param('novedades') !== null); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Al iniciar sesión, traemos de Supabase el progreso de todas las materias
  // para que el selector de materias muestre datos correctos en cualquier dispositivo.
  useEffect(() => {
    if (!user) { setCloudReady(false); return; }
    let cancelled = false;
    setCloudReady(false);
    syncCourses().then((list) => hydrateAllCoursesFromCloud(user.id, list)).finally(() => {
      if (!cancelled) setCloudReady(true);
    });
    return () => { cancelled = true; };
  }, [user?.id]);

  // Aportes que este profesor puede calificar (se asignan por correo en Supabase).
  useEffect(() => {
    if (!user) { setMyExams(null); return; }
    examsApi.mine().then(setMyExams).catch(() => setMyExams(null));
  }, [user?.id, grading]);

  // Respuestas de salones que quedaron sin enviar por falta de conexión.
  useEffect(() => {
    if (!user) return undefined;
    const send = () => flushAnswers(user.id);
    send();
    window.addEventListener('online', send);
    return () => window.removeEventListener('online', send);
  }, [user?.id]);

  function go({ course = null, panel: nextPanel = null, exam = null, news: nextNews = false, replace = false }) {
    const url = new URL(window.location.href);
    url.searchParams.delete('course');
    url.searchParams.delete('panel');
    url.searchParams.delete('calificar');
    url.searchParams.delete('novedades');
    if (course) url.searchParams.set('course', course);
    if (nextPanel !== null) url.searchParams.set('panel', nextPanel);
    if (exam) url.searchParams.set('calificar', exam);
    if (nextNews) url.searchParams.set('novedades', '');
    window.history[replace ? 'replaceState' : 'pushState']({}, '', `${url.pathname}${url.search}${url.hash}`);
    setSelectedCourseId(course);
    setPanel(nextPanel);
    setGrading(exam);
    setNews(nextNews);
    window.scrollTo({ top: 0 });
  }
  const selectCourse = (id) => go({ course: id });
  const openSubjectPicker = () => go({});

  async function joined(classId) {
    await refreshClasses();
    closeJoin();
    selectCourse(`class-${classId}`);
  }

  async function leaveClass(course) {
    try {
      await classesApi.leave(course.classId, user.id);
      await refreshClasses();
      openSubjectPicker();
    } catch (error) {
      window.alert(classError(error));
    }
  }

  if (authLoading) return <SplashScreen />;
  const resetRequested = new URLSearchParams(window.location.search).get('reset') === '1' || authEvent === 'PASSWORD_RECOVERY';
  if (user && resetRequested) return <PasswordRecovery />;
  const newsPage = (canCreate) => <Suspense fallback={<SplashScreen />}><News canCreate={canCreate} onClose={() => go({ course: selectedCourseId })} onCreate={() => go({ panel: 'aporte-nuevo' })} onCourse={(id) => go({ course: id })} /></Suspense>;
  if (!user) return news ? newsPage(true) : <Login />;
  if (!cloudReady) return <SplashScreen text="Sincronizando tu progreso" />;

  const course = courses[selectedCourseId];
  const importLayer = importOpen && <div className="layer">
    <PdfImport
      onClose={() => setImportOpen(false)}
      onCreate={addCourse}
      doneLabel={panel !== null ? 'Usar en mi salón' : undefined}
      onOpenCourse={(id) => {
        if (panel !== null) setImportedId(id);
        setImportOpen(false);
        if (panel === null) selectCourse(id);
      }}
    />
  </div>;
  const extras = <>
    {importLayer}
    {joining && <JoinClass initialCode={pendingJoin()} initialName={demoMode ? 'Estudiante demo' : profile?.display_name} onClose={closeJoin} onJoined={joined} />}
  </>;

  const canCreateAportes = myExams?.length === 0; // quien ya tiene aportes hechos a medida conserva su cuenta como estaba
  const withWallet = (screen) => <WalletProvider userId={user.id} courseList={courseList}>{screen}</WalletProvider>;

  if (news) return withWallet(newsPage(canCreateAportes));

  if (grading) {
    return <Suspense fallback={<SplashScreen />}><ExamPanel examId={grading} onExit={() => go({})} /></Suspense>;
  }

  if (panel !== null) {
    return withWallet(<>
      {demoMode && <DemoBar role="profesor" />}
      <Suspense fallback={<p className="teacher-wait">Abriendo el panel…</p>}>
        <TeacherPanel
          user={user}
          teacherName={profile?.display_name}
          canCreateAportes={canCreateAportes}
          classId={panel}
          courses={courseList.filter((c) => !c.classId)}
          importedId={importedId}
          onOpenClass={(id, replace) => go({ panel: id, replace })}
          onImport={() => setImportOpen(true)}
          onExit={openSubjectPicker}
        />
      </Suspense>
      {extras}
    </>);
  }

  if (!course) {
    return withWallet(<>
      {demoMode && <DemoBar role="alumno" />}
      <SubjectPicker courses={courseList} onSelect={selectCourse} onImport={() => setImportOpen(true)} onJoin={() => setJoining(true)} onTeach={() => go({ panel: '' })} onRemove={removeCourse} userId={user.id} exams={myExams || []} onOpenExam={(id) => go({ exam: id })} news={canCreateAportes && <NewsCard user={user} onOpen={() => go({ news: true })} />} onNews={() => go({ news: true })} onLeaveClass={leaveClass} shelf={canCreateAportes} onSignOut={signOut} />
      {extras}
    </>);
  }

  return withWallet(<>
    {demoMode && <DemoBar role="alumno" />}
    <LearningApp
      key={course.id}
      course={course}
      courseList={courseList}
      onCourseChange={openSubjectPicker}
      onImport={() => setImportOpen(true)}
      onRemoveCourse={(id) => { removeCourse(id); if (id === course.id) openSubjectPicker(); }}
      onLeaveClass={leaveClass}
      shelf={canCreateAportes}
      onNews={() => go({ course: course.id, news: true })}
      user={user}
    />
    {extras}
  </>);
}

// Materias sin glosario propio (las creadas desde PDF): sus conceptos hacen de diccionario.
function glossaryOf(data) {
  if (data.glossary) return data.glossary;
  const list = data.modules.flatMap((m) => m.notes).filter(([term]) => term.length > 2 && term.split(' ').length <= 4 && !/[|:]/.test(term));
  return list.length ? Object.fromEntries(list.map(([term, text]) => [term, [text]])) : undefined;
}

function LearningApp({ course, courseList, onCourseChange, onImport, onRemoveCourse, onLeaveClass, onNews, shelf, user }) {
  const data = course.data;
  const { signOut, profile } = useAuth();
  const [state, progress] = useProgress(course.progressKey, user.id, course.id);
  const wallet = useWallet();
  useEffect(() => { wallet.setCourseXp(course.id, state.xp); }, [course.id, state.xp, wallet.setCourseXp]);
  const [tab, setTab] = useState('route');
  const hasFilm = course.film && !course.classId;
  const [layer, setLayer] = useState(() => (hasFilm && !state.seen._hi ? { type: 'welcome' } : null)); // la primera vez, el curso se presenta
  const [result, setResult] = useState(null);
  const [quitting, setQuitting] = useState(false);
  // Punch y su peluche estrenan ropa en cada lección
  const [look, setLook] = useState(() => deal('outfit'));
  const outfit = wallet.equip.outfit || look;
  const atHome = !layer;
  useEffect(() => { if (atHome) setLook(deal('outfit')); }, [atHome]);
  const modules = data.modules;
  // Nivel con el que empezó la sesión: si sube al terminar, se celebra.
  const startLevel = useRef(null);
  const inSession = ['quiz', 'flash', 'game'].includes(layer?.type);
  if (inSession && startLevel.current == null) startLevel.current = wallet.level;

  // Los cursos de la app dan un certificado al aprobar todas sus lecciones.
  const lessonIds = useMemo(() => Object.values(data.lesson_defs).flat().map((l) => l.id), [data]);
  const lessonsLeft = lessonIds.filter((id) => !state.lessonDone.includes(id)).length;
  const certifies = !course.custom && !course.classId;
  const cert = certifies ? state.seen._cert : null;
  const freshCert = useRef(false); // recién ganado: se celebra al cerrar los resultados
  useEffect(() => {
    if (certifies && !lessonsLeft && !cert) { freshCert.current = true; progress.certify(); }
  }, [certifies, lessonsLeft, cert]); // eslint-disable-line react-hooks/exhaustive-deps
  const celebrateCert = () => { const won = freshCert.current; freshCert.current = false; return won ? { type: 'certificate', fresh: true } : null; };

  // Si esta sesión subió de nivel, la celebración se va cargando mientras se ven los resultados
  const leveled = layer?.type === 'result' && startLevel.current != null && wallet.level > startLevel.current;
  useEffect(() => { if (leveled) { loadLevelUp().catch(() => {}); if (state.sound) preload('level'); } }, [leveled]); // eslint-disable-line react-hooks/exhaustive-deps

  function closeResult() {
    const before = startLevel.current;
    const { level } = wallet;
    startLevel.current = null;
    setResult(null);
    const up = before != null && level > before;
    if (up) cue('level', state.sound);
    setLayer(up ? { type: 'levelup', level, from: before } : celebrateCert());
  }
  const weak = useMemo(() => modules.map((m) => ({ id: m.id, p: progress.mastery(m.id) })).sort((a, b) => a.p - b.p).slice(0, 3), [state.mastery, modules]);

  useEffect(() => {
    document.title = `${course.shortName} · Repaso GO`;
  }, [course]);

  // Mientras hay una capa a pantalla completa, la página de fondo no se desplaza.
  useEffect(() => {
    document.body.style.overflow = layer ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [layer]);

  // Suma XP (el doble si la ayuda está activa) y la anota en las misiones del día.
  const sessionXp = useRef(0);
  function gain(n, extra) {
    const xp = n * (wallet.boosted ? 2 : 1);
    sessionXp.current += xp;
    progress.addXp(xp);
    wallet.track({ xp, ...extra });
    return xp;
  }
  // Primera actividad del día: cuida la racha, con protectores si faltaste.
  function startDay() {
    const missed = missedDays(state.lastDate);
    const saved = state.streak > 0 && missed > 0 && missed <= wallet.freeze;
    if (saved) wallet.spendFreeze(missed);
    progress.touchStreak(saved);
  }

  function startLesson(module, lesson) {
    playSound('tap', state.sound);
    // Las materias interactivas enseñan dentro de la lección; las demás muestran antes las ideas clave.
    if (data.rich) launch(module, lesson);
    else setLayer({ type: 'intro', module, lesson });
  }

  function launch(module, lesson) {
    const items = lesson.seq
      ? lesson.seq.map((x) => (typeof x === 'object' ? x : itemByQuestionId(data, x))).filter(Boolean)
      : lessonItems(data, module.id, lesson.kind, 8);
    startItems(items, { mode: 'lesson', title: module.title, moduleId: module.id, lessonId: lesson.id });
  }

  function handleProgress(item, id, ok) {
    progress.updateMastery(item.m, ok);
    progress.review(id, ok);
    if (course.classId) logAnswer(user.id, course.classId, { m: item.m, q: id, ok });
    const legacyId = allItems(data).indexOf(item);
    if (ok) {
      progress.clearMistake(id, legacyId);
      gain(3, { right: 1 });
    } else {
      progress.addMistake(id, legacyId);
    }
  }

  function finishSession(r) {
    const meta = layer.meta;
    const correct = r.answers.filter((a) => a.ok).length;
    const total = Math.max(1, r.total || 0);
    const ratio = correct / total;
    let xp = 5;
    if (meta.mode === 'lesson') {
      if (ratio >= 0.7) progress.markLesson(meta.lessonId);
      xp = ratio >= 0.8 ? 15 : 7;
    } else if (meta.mode === 'exam') {
      xp = ratio >= 0.7 ? 30 : 10;
      progress.addExam({ date: new Date().toISOString(), pct: Math.round(ratio * 100), answers: r.answers });
    }
    gain(xp, meta.mode === 'lesson' && ratio >= 0.7 ? { lessons: 1 } : undefined);
    playSound('complete', state.sound);
    const passed = ratio >= 0.7;
    const gems = meta.mode === 'lesson' ? (passed ? (state.lessonDone.includes(meta.lessonId) ? GEMS.repeat : GEMS.lesson) + (correct === total ? GEMS.perfect : 0) : 0)
      : meta.mode === 'exam' ? (passed ? GEMS.exam : 0) : meta.mode === 'review' ? GEMS.review : 0;
    wallet.addGems(gems);
    setResult({ ...r, total, correct, xp: sessionXp.current, gems, meta });
    setLayer({ type: 'result' });
  }

  function startItems(items, meta) {
    startDay();
    sessionXp.current = 0;
    setResult(null);
    setLayer({ type: 'quiz', items, meta });
  }

  function adaptive() {
    const ids = weak.map((x) => x.id);
    const pool = allItems(data).filter((q) => ids.includes(q.m));
    startItems(shuffle(pool).slice(0, 12), { mode: 'adaptive', title: 'Repaso adaptativo' });
  }

  function cases() {
    startItems(shuffle(data.cases).slice(0, 12), { mode: 'cases', title: 'Casos de estudio' });
  }

  function mistakes() {
    const pool = state.mistakes.map((id) => itemByQuestionId(data, id)).filter(Boolean);
    if (!pool.length) {
      setLayer({ type: 'emptyErrors' });
      return;
    }
    startItems(shuffle(pool).slice(0, 15), { mode: 'mistakes', title: 'Reparar errores' });
  }

  // Retos que ya toca repasar, según cuándo los respondiste por última vez.
  const due = useMemo(() => dueIds(state.seen).map((id) => itemByQuestionId(data, id)).filter(Boolean), [state.seen, data]);
  function review() { startItems(due.slice(0, 12), { mode: 'review', title: 'Repaso de hoy' }); }

  const playGame = (id) => { playSound('tap', state.sound); sessionXp.current = 0; setLayer({ type: 'game', id }); };
  // Los juegos dan XP hasta un tope diario. Devuelve lo que se muestra al terminar.
  const finishGame = (id, score, xp) => {
    startDay();
    const key = bestKey(id, course);
    const old = wallet.best[key] || 0;
    wallet.saveBest(key, score);
    const base = Math.min(xp, wallet.gameXpLeft);
    const got = gain(base, { games: 1, gameXp: base });
    wallet.addGems(wallet.gameGems);
    return { xp: got, gems: wallet.gameGems, record: score > old, best: Math.max(old, score) };
  };
  const finishRef = useRef();
  finishRef.current = finishGame;
  const onGameEnd = useCallback((...args) => finishRef.current(...args), []);

  const examSize = data.rich ? 20 : 30;
  const examPool = allItems(data).filter((q) => q.type !== 'match');
  function exam() {
    const out = [];
    const core = [...data.questions, ...data.cases].filter((q) => q.type !== 'match');
    for (const m of modules) {
      out.push(...shuffle(core.filter((q) => q.m === m.id)).slice(0, 3));
    }
    out.push(...shuffle([...data.orders, ...data.selects]).slice(0, 3));
    const used = new Set(out);
    if (out.length < examSize) out.push(...shuffle(examPool.filter((q) => !used.has(q))).slice(0, examSize - out.length));
    startItems(shuffle(out).slice(0, examSize), { mode: 'exam', title: `Simulacro · ${course.shortName}` });
  }

  const pastQuestions = (data.questions || []).filter((q) => q.past).sort((a, b) => a.past - b.past);
  function pastExam() {
    startItems(pastQuestions, { mode: 'exam', title: data.pastExam.title });
  }

  function unitReview(m) {
    const pool = allItems(data).filter((q) => q.m === m.id);
    startItems(shuffle(pool).slice(0, 10), { mode: 'unit-review', title: `Dominio: ${m.title}` });
  }

  function changeTab(id) {
    playSound('tap', state.sound);
    setTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSignOut() {
    setLayer(null);
    await signOut();
  }

  const closeLayer = () => { if (layer?.type === 'welcome') progress.greet(); startLevel.current = null; setQuitting(false); setLayer(null); };
  // Cerrar a mitad de una lección pide confirmación; con «atrás» ocurre lo mismo.
  const quit = () => {
    if (layer?.type === 'quiz') { setQuitting((open) => !open); return false; }
    if (['result', 'flash', 'game'].includes(layer?.type)) { closeResult(); return true; }
    closeLayer();
    return true;
  };
  useBackClose(!!layer, quit);
  const examCount = Math.min(examSize, examPool.length);
  const openShop = () => changeTab('shop');
  const glossary = useMemo(() => glossaryOf(data), [data]);
  const voice = data.hints === 'always' ? 'en-US' : undefined;
  const words = useMemo(() => ({ glossary, rich: data.rich, seen: state.seen._w, learn: progress.learnWord, voice }), [glossary, data.rich, state.seen._w, voice]); // eslint-disable-line react-hooks/exhaustive-deps
  const navTab = ['errors', 'exam'].includes(tab) ? 'practice' : tab;
  const badges = { practice: due.length, shop: wallet.questsReady + wallet.levelsReady };
  const backToPractice = <button className="btn btn-ghost btn-sm back-link" onClick={() => changeTab('practice')}>Volver a Practicar</button>;

  const mistakesByTopic = Object.entries(state.mistakes.reduce((acc, id) => {
    const topic = itemByQuestionId(data, id)?.m;
    if (topic) acc[topic] = (acc[topic] || 0) + 1;
    return acc;
  }, {})).sort((a, b) => b[1] - a[1]).slice(0, 6);

  return <Words.Provider value={words}><div className="app">
    <DesktopSidebar
      active={navTab}
      onChange={changeTab}
      badges={badges}
      course={course}
      onCourseChange={onCourseChange}
      onAccount={() => setLayer({ type: 'account' })}
      onImport={onImport}
    />
    <TopBar state={state} course={course} onCourseChange={onCourseChange} onShop={openShop} />

    <div className="app-body">
      <main className="app-main">
        {tab === 'route' && <CourseRoute
          modules={modules}
          lessonDefs={data.lesson_defs}
          lessonDone={state.lessonDone}
          masteryFor={(moduleId) => progress.mastery(moduleId)}
          onLesson={startLesson}
          onGuide={(module) => setLayer({ type: 'guide', module })}
          onReview={unitReview}
        >{certifies && <CertificateCard course={course} left={lessonsLeft} cert={cert} onOpen={() => { playSound('tap', state.sound); setLayer({ type: 'certificate' }); }} />}</CourseRoute>}

        {tab === 'practice' && <section className="hub">
          <header className="hub-hero">
            <div>
              <span className="eyebrow">Práctica · {course.shortName}</span>
              <h1>Centro de práctica</h1>
              <p>Repasar en el momento justo es lo que hace que no se te olvide.</p>
            </div>
            <Punch scene="gym" outfit={wallet.equip.outfit || 'sport'} />
          </header>
          <div className="hub-list">
            <HubCard feature tone="var(--color-eager-green)" icon="clock" title="Repaso de hoy" text={due.length ? `${due.length} ${due.length === 1 ? 'reto está' : 'retos están'} a punto de olvidarse. Repásalos ahora.` : 'Estás al día. Los retos vuelven aquí a los 1, 3, 7, 16 y 35 días.'} onClick={due.length ? review : adaptive} />
            <HubCard tone="var(--orange)" icon="target" title="Puntos débiles" text="Retos de las tres unidades que más te cuestan." onClick={adaptive} />
            {data.cases.length > 0 && <HubCard tone="var(--color-spark-blue)" icon="case" title="Casos de estudio" text={course.practiceDescription} onClick={cases} />}
            <HubCard tone="var(--red)" icon="errors" title="Errores guardados" text={state.mistakes.length ? `${state.mistakes.length} ${state.mistakes.length === 1 ? 'reto espera' : 'retos esperan'} otra oportunidad.` : 'No tienes errores pendientes.'} onClick={() => changeTab('errors')} />
            {glossary && <HubCard tone="var(--color-spark-blue)" icon="book" title="Palabras" text={`${Object.keys(glossary).length} palabras con su significado y un ejemplo.`} onClick={() => setLayer({ type: 'words' })} />}
            <HubCard tone="var(--purple)" icon="cards" title="Tarjetas" text="Recuerdo rápido: repite las que te cuestan." onClick={() => setLayer({ type: 'flash' })} />
            <HubCard tone="var(--gold-lip)" icon="exam" title="Simulacro de examen" text={`${examCount} retos de todas las unidades, sin pistas.`} onClick={() => changeTab('exam')} />
          </div>
        </section>}

        {tab === 'games' && <Suspense fallback={<p className="teacher-wait">Abriendo los juegos…</p>}><GamesHub course={course} onPlay={playGame} /></Suspense>}
        {tab === 'shop' && <Suspense fallback={<p className="teacher-wait">Abriendo la tienda…</p>}><Shop sound={state.sound} /></Suspense>}

        {tab === 'errors' && <section className="hub">
          {backToPractice}
          <header className="hub-hero" style={{ '--tone': 'var(--orange)' }}>
            <div>
              <span className="eyebrow">Errores · {course.shortName}</span>
              <h1>{state.mistakes.length ? 'Convierte errores en aciertos' : 'Sin errores pendientes'}</h1>
              <p>{state.mistakes.length ? 'Cada respuesta incorrecta se queda aquí hasta que la resuelvas bien.' : 'Sigue practicando. Cuando falles algo, aparecerá aquí para repetirlo.'}</p>
            </div>
            <Punch clip={state.mistakes.length ? 'search' : 'toyDance'} />
          </header>
          {mistakesByTopic.length > 0 && <section className="card">
            <h3 className="subheading" style={{ marginBottom: 14 }}>Temas que más te cuestan</h3>
            <div className="topic-list">
              {mistakesByTopic.map(([id, n]) => <div key={id}>
                <span>{moduleTitle(data, id)}</span><b>{n}</b>
                <div className="progress sm"><i style={{ width: `${(n / mistakesByTopic[0][1]) * 100}%` }} /></div>
              </div>)}
            </div>
          </section>}
          <button className="btn btn-wide" disabled={!state.mistakes.length} onClick={mistakes}>
            {state.mistakes.length ? `Repasar ${state.mistakes.length} ${state.mistakes.length === 1 ? 'error' : 'errores'}` : 'Nada por repasar'}
          </button>
        </section>}

        {tab === 'exam' && <section className="hub">
          {backToPractice}
          <header className="hub-hero" style={{ '--tone': 'var(--gold)' }}>
            <div>
              <span className="eyebrow">Simulacro · {course.shortName}</span>
              <h1>Examen completo sin pistas</h1>
              <p>{examCount} retos de los {modules.length} módulos. Las correcciones aparecen al final.</p>
            </div>
            <Punch clip="exam" outfit="scholar" />
          </header>
          <div className="exam-facts">
            <div><strong>{examCount}</strong><span>retos</span></div>
            <div><strong>{modules.length}</strong><span>módulos</span></div>
            <div><strong>70%</strong><span>meta</span></div>
          </div>
          <button className="btn btn-wide" onClick={exam}>Empezar simulacro</button>
          {data.pastExam && pastQuestions.length > 0 && <HubCard tone="var(--color-spark-blue)" icon="exam" title={data.pastExam.title} text={data.pastExam.text} onClick={pastExam} />}
          {state.examHistory.length > 0 && <section className="card attempts">
            <h3 className="subheading" style={{ marginBottom: 4 }}>Intentos recientes</h3>
            {state.examHistory.map((x, i) => <div key={i}><span>{new Date(x.date).toLocaleDateString('es-EC')}</span><b className={x.pct >= 70 ? 'ok' : ''}>{x.pct}%</b></div>)}
          </section>}
        </section>}
      </main>

      <RightRail
        state={state}
        course={course}
        weak={weak}
        moduleTitle={(id) => moduleTitle(data, id)}
        onCourseChange={onCourseChange}
        onAdaptive={adaptive}
        onCases={data.cases.length ? cases : null}
        onShop={openShop}
        onFlash={() => setLayer({ type: 'flash' })}
        onSound={() => progress.setSound(!state.sound)}
        onImport={onImport}
      />
    </div>

    <BottomNav active={navTab} onChange={changeTab} badges={badges} onAccount={() => setLayer({ type: 'account' })} />

    {layer && <Look.Provider value={outfit}><div className="layer">
      {layer.type === 'intro' && <LessonIntro module={layer.module} lesson={layer.lesson} onStart={() => launch(layer.module, layer.lesson)} onClose={closeLayer} />}
      {layer.type === 'guide' && <Guidebook module={layer.module} film={hasFilm && layer.module === modules[0] && <FilmCard id={course.id} onClick={() => setLayer({ type: 'welcome' })} />} onClose={closeLayer} onPractice={() => { closeLayer(); unitReview(layer.module); }} />}
      {layer.type === 'welcome' && <Suspense fallback={<div className="wel" />}><CourseWelcome id={course.id} sound={state.sound} onClose={closeLayer} onFail={() => setLayer(null)} /></Suspense>}
      {layer.type === 'quiz' && <QuizEngine data={data} initialItems={layer.items} meta={layer.meta} state={state} onProgress={handleProgress} onFinish={finishSession} onClose={quit} />}
      {layer.type === 'result' && result && <ResultScreen result={result} data={data} xpTotal={wallet.totalXp} hasMistakes={state.mistakes.length > 0} onMistakes={mistakes} onClose={closeResult} />}
      {layer.type === 'levelup' && <Suspense fallback={<div className="lvl" />}><LevelUp level={layer.level} from={layer.from} onClaim={() => wallet.claimLevels(REWARDS.filter((x) => x.level <= layer.level))} sound={state.sound} onClose={() => { startLevel.current = null; setLayer(celebrateCert()); }} /></Suspense>}
      {layer.type === 'certificate' && cert && <Suspense fallback={<p className="teacher-wait">Preparando tu certificado…</p>}><Certificate course={course} cert={cert} profileName={profile?.display_name} fresh={layer.fresh} sound={state.sound} onRename={progress.certify} onClose={closeLayer} /></Suspense>}
      {layer.type === 'flash' && <Flashcards cards={data.flashcards} sound={state.sound} onXp={(n) => gain(n)} onClose={closeResult} />}
      {layer.type === 'words' && <WordBook glossary={glossary} seen={state.seen._w} voice={voice} onClose={closeLayer} onFlash={() => setLayer({ type: 'flash' })} />}
      {layer.type === 'game' && <Suspense fallback={<p className="teacher-wait">Preparando el juego…</p>}><Game id={layer.id} course={course} sound={state.sound} onFinish={onGameEnd} onClose={quit} /></Suspense>}
      {layer.type === 'emptyErrors' && <div className="empty-state">
        <Punch clip="toyBanana" />
        <h2>No tienes errores pendientes</h2>
        <p>Cuando una pregunta te cueste, se guardará aquí automáticamente.</p>
        <button className="btn" onClick={() => { closeLayer(); adaptive(); }}>Practicar ahora</button>
        <button className="btn btn-ghost" onClick={closeLayer}>Volver</button>
      </div>}
      {layer.type === 'account' && <AccountModal
        courseList={courseList}
        sound={state.sound}
        onToggleSound={() => progress.setSound(!state.sound)}
        onRemoveCourse={onRemoveCourse}
        onLeaveClass={onLeaveClass}
        shelf={shelf}
        onNews={onNews}
        onClose={closeLayer}
        onSignOut={handleSignOut}
      />}
      {quitting && <QuitDialog onStay={() => setQuitting(false)} onQuit={closeLayer} />}
    </div></Look.Provider>}
  </div></Words.Provider>;
}

function HubCard({ tone, icon, title, text, onClick, feature = false }) {
  return (
    <button className={`hub-card ${feature ? 'is-feature' : ''}`} onClick={onClick}>
      <span className="hub-icon" style={{ '--tone': tone }}><Icon name={icon} size={28} /></span>
      <span><b>{title}</b><span className="desc">{text}</span></span>
      <Icon name="chevronRight" size={22} />
    </button>
  );
}
