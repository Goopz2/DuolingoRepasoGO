import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { useProgress } from './hooks/useProgress';
import { useCourses } from './hooks/useCourses';
import { allItems, itemByQuestionId, lessonItems, moduleTitle, shuffle } from './utils/questions';
import { playSound } from './utils/audio';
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
import LevelUp from './components/LevelUp';
import { levelInfo } from './lib/level';
import ResultScreen from './components/ResultScreen';
import Flashcards from './components/Flashcards';
import MethodologyStudyEngine from './components/MethodologyStudyEngine';
import Icon from './components/Icon';
import PdfImport from './features/pdf-import/PdfImport';
import { methodologySession, recoverySession } from './data/methodologyLearning';
import Mascot from './components/Mascot';
import { Look, deal } from './mascot/cast';
import QuitDialog from './components/QuitDialog';
import { useBackClose } from './hooks/useBackClose';
import DemoBar from './components/DemoBar';
import JoinClass from './features/classes/JoinClass';
import { classError, classesApi, clearPendingJoin, flushAnswers, logAnswer, pendingJoin } from './lib/classes';
import { demoMode } from './lib/demo';

const TeacherPanel = lazy(() => import('./features/classes/TeacherPanel'));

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

export default function App() {
  const { user, profile, loading: authLoading, authEvent } = useAuth();
  const { courses, courseList, addCourse, removeCourse, syncCourses, refreshClasses } = useCourses(user?.id);
  const [panel, setPanel] = useState(panelFromUrl);
  const [importedId, setImportedId] = useState(null);
  const [joining, setJoining] = useState(() => Boolean(pendingJoin()));
  const closeJoin = () => { clearPendingJoin(); setJoining(false); };
  useBackClose(Boolean(user) && joining, closeJoin);
  const [selectedCourseId, setSelectedCourseId] = useState(courseFromUrl);
  const [cloudReady, setCloudReady] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  useBackClose(importOpen, () => setImportOpen(false));

  useEffect(() => {
    const onPop = () => { setSelectedCourseId(courseFromUrl()); setPanel(panelFromUrl()); };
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

  // Respuestas de salones que quedaron sin enviar por falta de conexión.
  useEffect(() => {
    if (!user) return undefined;
    const send = () => flushAnswers(user.id);
    send();
    window.addEventListener('online', send);
    return () => window.removeEventListener('online', send);
  }, [user?.id]);

  function go({ course = null, panel: nextPanel = null }) {
    const url = new URL(window.location.href);
    url.searchParams.delete('course');
    url.searchParams.delete('panel');
    if (course) url.searchParams.set('course', course);
    if (nextPanel !== null) url.searchParams.set('panel', nextPanel);
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    setSelectedCourseId(course);
    setPanel(nextPanel);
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
  if (!user) return <Login />;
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

  if (panel !== null) {
    return <>
      {demoMode && <DemoBar role="profesor" />}
      <Suspense fallback={<p className="teacher-wait">Abriendo el panel…</p>}>
        <TeacherPanel
          user={user}
          teacherName={profile?.display_name}
          classId={panel}
          courses={courseList.filter((c) => !c.classId)}
          importedId={importedId}
          onOpenClass={(id) => go({ panel: id })}
          onImport={() => setImportOpen(true)}
          onExit={openSubjectPicker}
        />
      </Suspense>
      {extras}
    </>;
  }

  if (!course) {
    return <>
      {demoMode && <DemoBar role="alumno" />}
      <SubjectPicker courses={courseList} onSelect={selectCourse} onImport={() => setImportOpen(true)} onJoin={() => setJoining(true)} onTeach={() => go({ panel: '' })} userId={user.id} />
      {extras}
    </>;
  }

  return <>
    {demoMode && <DemoBar role="alumno" />}
    <LearningApp
      key={course.id}
      course={course}
      courseList={courseList}
      onCourseChange={openSubjectPicker}
      onImport={() => setImportOpen(true)}
      onRemoveCourse={(id) => { removeCourse(id); if (id === course.id) openSubjectPicker(); }}
      onLeaveClass={leaveClass}
      user={user}
    />
    {extras}
  </>;
}

function LearningApp({ course, courseList, onCourseChange, onImport, onRemoveCourse, onLeaveClass, user }) {
  const data = course.data;
  const { signOut } = useAuth();
  const [state, progress] = useProgress(course.progressKey, user.id, course.id);
  const [tab, setTab] = useState('route');
  const [layer, setLayer] = useState(null);
  const [result, setResult] = useState(null);
  const [quitting, setQuitting] = useState(false);
  // Punch y su peluche estrenan ropa en cada lección
  const [look, setLook] = useState(() => deal('outfit'));
  const atHome = !layer;
  useEffect(() => { if (atHome) setLook(deal('outfit')); }, [atHome]);
  const modules = data.modules;
  // Nivel con el que empezó la sesión: si sube al terminar, se celebra.
  const startLevel = useRef(null);
  const inSession = layer?.type === 'quiz' || layer?.type === 'study' || layer?.type === 'flash';
  if (inSession && startLevel.current == null) startLevel.current = levelInfo(state.xp).level;

  function closeResult() {
    const before = startLevel.current;
    const { level } = levelInfo(state.xp);
    startLevel.current = null;
    setResult(null);
    setLayer(before != null && level > before ? { type: 'levelup', level } : null);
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

  function startLesson(module, lesson) {
    playSound('tap', state.sound);
    if (course.id === 'methodology') {
      progress.touchStreak();
      setLayer({ type: 'study', session: methodologySession(module.id, lesson.kind) });
      return;
    }
    setLayer({ type: 'intro', module, lesson });
  }

  function launch(module, lesson) {
    const items = lessonItems(data, module.id, lesson.kind, 8);
    progress.touchStreak();
    setLayer({ type: 'quiz', items, meta: { mode: 'lesson', title: module.title, moduleId: module.id, lessonId: lesson.id } });
  }

  function finishStudy(r) {
    const session = layer?.session;
    const total = Math.max(1, r.total || 0);
    const ratio = (r.correct || 0) / total;
    if (session?.lessonId && ratio >= 0.6) progress.markLesson(session.lessonId);
    const xp = ratio >= 0.8 ? 18 : ratio >= 0.6 ? 12 : 7;
    progress.addXp(xp);
    playSound('complete', state.sound);
    setResult({ ...r, total, xp: xp + (r.correct || 0) * 2, meta: { mode: session?.lessonId ? 'lesson' : 'study', title: session?.title, moduleId: session?.moduleId, lessonId: session?.lessonId } });
    setLayer({ type: 'result' });
  }

  function recoveryMode() {
    progress.touchStreak();
    setLayer({ type: 'study', session: recoverySession });
  }

  function handleProgress(item, id, ok) {
    progress.updateMastery(item.m, ok);
    if (course.classId) logAnswer(user.id, course.classId, { m: item.m, q: id, ok });
    const legacyId = allItems(data).indexOf(item);
    if (ok) {
      progress.clearMistake(id, legacyId);
      progress.addXp(3);
    } else {
      progress.addMistake(id, legacyId);
    }
  }

  function handleStudyProgress(item, id, ok) {
    progress.updateMastery(item.m, ok);
    if (ok) progress.addXp(2);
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
    progress.addXp(xp);
    playSound('complete', state.sound);
    // En pantalla se muestra todo lo ganado: +3 por acierto (handleProgress) + bono final.
    setResult({ ...r, total, correct, xp: xp + correct * 3, meta });
    setLayer({ type: 'result' });
  }

  function startItems(items, meta) {
    progress.touchStreak();
    setResult(null);
    setLayer({ type: 'quiz', items, meta });
  }

  function adaptive() {
    if (course.id === 'methodology') {
      const id = weak[0]?.id || 'problema';
      progress.touchStreak();
      setLayer({ type: 'study', session: methodologySession(id, 'practice') });
      return;
    }
    const ids = weak.map((x) => x.id);
    const pool = allItems(data).filter((q) => ids.includes(q.m));
    startItems(shuffle(pool).slice(0, 12), { mode: 'adaptive', title: 'Repaso adaptativo' });
  }

  function cases() {
    if (course.id === 'methodology') {
      const id = weak[0]?.id || 'problema';
      progress.touchStreak();
      setLayer({ type: 'study', session: methodologySession(id, 'case') });
      return;
    }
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

  function exam() {
    const out = [];
    const core = [...data.questions, ...data.cases];
    for (const m of modules) {
      out.push(...shuffle(core.filter((q) => q.m === m.id)).slice(0, 3));
    }
    out.push(...shuffle([...data.orders, ...data.selects]).slice(0, 3));
    const used = new Set(out);
    if (out.length < 30) out.push(...shuffle(allItems(data).filter((q) => !used.has(q))).slice(0, 30 - out.length));
    startItems(shuffle(out).slice(0, 30), { mode: 'exam', title: `Simulacro · ${course.shortName}` });
  }

  const pastQuestions = (data.questions || []).filter((q) => q.past).sort((a, b) => a.past - b.past);
  function pastExam() {
    startItems(pastQuestions, { mode: 'exam', title: data.pastExam.title });
  }

  function unitReview(m) {
    if (course.id === 'methodology') {
      progress.touchStreak();
      setLayer({ type: 'study', session: methodologySession(m.id, 'case') });
      return;
    }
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

  const closeLayer = () => { startLevel.current = null; setQuitting(false); setLayer(null); };
  // Cerrar a mitad de una lección pide confirmación; con «atrás» ocurre lo mismo.
  const quit = () => {
    if (layer?.type === 'quiz' || layer?.type === 'study') { setQuitting((open) => !open); return false; }
    if (layer?.type === 'result' || layer?.type === 'flash') { closeResult(); return true; }
    closeLayer();
    return true;
  };
  useBackClose(!!layer, quit);
  const examCount = Math.min(30, allItems(data).length);

  const mistakesByTopic = Object.entries(state.mistakes.reduce((acc, id) => {
    const topic = itemByQuestionId(data, id)?.m;
    if (topic) acc[topic] = (acc[topic] || 0) + 1;
    return acc;
  }, {})).sort((a, b) => b[1] - a[1]).slice(0, 6);

  return <div className="app">
    <DesktopSidebar
      active={tab}
      onChange={changeTab}
      badges={{ errors: state.mistakes.length }}
      course={course}
      onCourseChange={onCourseChange}
      onAccount={() => setLayer({ type: 'account' })}
      onImport={onImport}
    />
    <TopBar state={state} course={course} onCourseChange={onCourseChange} />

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
        />}

        {tab === 'practice' && <section className="hub">
          <header className="hub-hero">
            <div>
              <span className="eyebrow">Práctica · {course.shortName}</span>
              <h1>Centro de práctica</h1>
              <p>Repasa lo que más te cuesta o entra directo a los casos.</p>
            </div>
            <Mascot clip="lift" outfit="sport" />
          </header>
          <div className="hub-list">
            {course.id === 'methodology' && <HubCard tone="var(--orange)" icon="target" title="Modo recuperación" text="15–20 min: paradigmas, población/muestra, cálculo muestral, H0/H1, preguntas y objetivos." onClick={recoveryMode} />}
            <HubCard feature tone="var(--color-eager-green)" icon="target" title="Repaso adaptativo" text="Prioriza automáticamente tus tres módulos más débiles." onClick={adaptive} />
            <HubCard tone="var(--color-spark-blue)" icon="case" title="Casos de estudio" text={course.practiceDescription} onClick={cases} />
            <HubCard tone="var(--purple)" icon="cards" title="Tarjetas" text="Recuerdo rápido: repite las tarjetas que te cuestan." onClick={() => setLayer({ type: 'flash' })} />
            <HubCard tone="var(--red)" icon="errors" title="Errores guardados" text={state.mistakes.length ? `${state.mistakes.length} preguntas esperando otra oportunidad.` : 'No tienes errores pendientes.'} onClick={mistakes} />
          </div>
        </section>}

        {tab === 'errors' && <section className="hub">
          <header className="hub-hero" style={{ '--tone': 'var(--orange)' }}>
            <div>
              <span className="eyebrow">Errores · {course.shortName}</span>
              <h1>{state.mistakes.length ? 'Convierte errores en aciertos' : 'Sin errores pendientes'}</h1>
              <p>{state.mistakes.length ? 'Cada respuesta incorrecta se queda aquí hasta que la resuelvas bien.' : 'Sigue practicando. Cuando falles algo, aparecerá aquí para repetirlo.'}</p>
            </div>
            <Mascot clip={state.mistakes.length ? 'search' : 'toyDance'} />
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
          <header className="hub-hero" style={{ '--tone': 'var(--gold)' }}>
            <div>
              <span className="eyebrow">Simulacro · {course.shortName}</span>
              <h1>Examen completo sin pistas</h1>
              <p>{examCount} retos de los {modules.length} módulos. Las correcciones aparecen al final.</p>
            </div>
            <Mascot clip="exam" outfit="scholar" />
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
        onCases={cases}
        onFlash={() => setLayer({ type: 'flash' })}
        onSound={() => progress.setSound(!state.sound)}
        onImport={onImport}
      />
    </div>

    <BottomNav active={tab} onChange={changeTab} badges={{ errors: state.mistakes.length }} onAccount={() => setLayer({ type: 'account' })} />

    {layer && <Look.Provider value={look}><div className="layer">
      {layer.type === 'intro' && <LessonIntro module={layer.module} lesson={layer.lesson} onStart={() => launch(layer.module, layer.lesson)} onClose={closeLayer} />}
      {layer.type === 'guide' && <Guidebook module={layer.module} onClose={closeLayer} onPractice={() => { closeLayer(); unitReview(layer.module); }} />}
      {layer.type === 'study' && <MethodologyStudyEngine session={layer.session} state={state} onProgress={handleStudyProgress} onFinish={finishStudy} onClose={quit} />}
      {layer.type === 'quiz' && <QuizEngine data={data} initialItems={layer.items} meta={layer.meta} state={state} onProgress={handleProgress} onFinish={finishSession} onClose={quit} />}
      {layer.type === 'result' && result && <ResultScreen result={result} data={data} xpTotal={state.xp} hasMistakes={state.mistakes.length > 0} onMistakes={mistakes} onClose={closeResult} />}
      {layer.type === 'levelup' && <LevelUp level={layer.level} courseName={course.shortName} lessonsDone={state.lessonDone.length} sound={state.sound} onClose={closeLayer} />}
      {layer.type === 'flash' && <Flashcards cards={data.flashcards} sound={state.sound} onXp={progress.addXp} onClose={closeResult} />}
      {layer.type === 'emptyErrors' && <div className="empty-state">
        <Mascot clip="toyBanana" />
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
        onClose={closeLayer}
        onSignOut={handleSignOut}
      />}
      {quitting && <QuitDialog onStay={() => setQuitting(false)} onQuit={closeLayer} />}
    </div></Look.Provider>}
  </div>;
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
