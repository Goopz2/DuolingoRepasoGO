import { useCallback, useEffect, useState } from 'react';
import Brand from '../../components/Brand';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import { classError, classesApi } from '../../lib/classes';
import ClassDetail from './ClassDetail';
import NewClass from './NewClass';
import CourseFlag from '../../components/CourseFlag';
import AporteList from '../aportes/AporteList';
import AportePage from '../aportes/AportePage';

// Panel del profesor: salones y aportes. `classId` viene de la URL; si empieza con «aporte», es una pantalla del creador de aportes.
export default function TeacherPanel(props) {
  return props.classId?.startsWith('aporte')
    ? <AportePage route={props.classId} teacherName={props.teacherName} onGo={props.onOpenClass} />
    : <Classes {...props} />;
}

function Classes({ user, teacherName, classId, onOpenClass, onExit, courses, onImport, importedId, canCreateAportes }) {
  const [classes, setClasses] = useState(null);
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      setClasses(await classesApi.list(user.id));
    } catch (e) {
      setError(classError(e));
      setClasses([]);
    }
  }, [user.id]);
  useEffect(() => { load(); }, [load, classId]);
  useEffect(() => { document.title = 'Panel del profesor · Repaso GO'; }, []);

  return <div className="app teacher">
    <header className="site-head">
      <div className="site-head-inner">
        <Brand />
        <button className="btn btn-outline btn-sm" onClick={onExit}>Ir a mis materias</button>
      </div>
    </header>

    {classId
      ? <ClassDetail key={classId} classId={classId} onBack={() => onOpenClass('')} />
      : <main className="teacher-main">
        <div className="teacher-title">
          <div>
            <h1>Tus salones</h1>
            <p>Comparte una materia con un código y mira qué temas necesita reforzar tu grupo.</p>
          </div>
          {classes?.length > 0 && <button className="btn" onClick={() => setCreating(true)}><Icon name="plus" size={20} /> Crear salón</button>}
        </div>

        {error && <div className="alert error">{error} <button className="inline-link" onClick={load}>Reintentar</button></div>}
        {!classes && <p className="teacher-wait" role="status">Cargando tus salones…</p>}

        {classes?.length > 0 && <div className="class-grid">
          {classes.map((c) => <button key={c.id} className="class-card" style={{ '--course': c.color }} onClick={() => onOpenClass(c.id)}>
            <CourseFlag course={c} size={26} />
            <span className="class-card-body">
              <b>{c.name}</b>
              <span>{c.students} {c.students === 1 ? 'alumno' : 'alumnos'}</span>
            </span>
            {c.published ? <span className="class-code">{c.code}</span> : <span className="chip warn">Cerrado</span>}
          </button>)}
        </div>}

        {classes?.length === 0 && !error && <section className="teacher-empty">
          <Mascot clip="laptop" outfit="scholar" />
          <div>
            <h2>Crea tu primer salón</h2>
            <ol>
              <li>Elige una materia o sube los PDF de tu clase.</li>
              <li>Revisa las preguntas y corrige lo que haga falta.</li>
              <li>Comparte el código con tus alumnos.</li>
            </ol>
            <button className="btn" onClick={() => setCreating(true)}>Crear salón</button>
          </div>
        </section>}

        {canCreateAportes && <AporteList onOpen={(id) => onOpenClass(`aporte-${id}`)} onCreate={() => onOpenClass('aporte-nuevo')} />}
      </main>}

    {creating && <NewClass
      courses={courses}
      teacherName={teacherName}
      onImport={onImport}
      importedId={importedId}
      onClose={() => setCreating(false)}
      onCreated={(id) => { setCreating(false); onOpenClass(id); }}
    />}
  </div>;
}
