import { useEffect, useState } from 'react';
import Icon from '../../components/Icon';
import { classError, classesApi } from '../../lib/classes';
import { allItems } from '../../utils/questions';
import { normalizeCourseData } from '../../lib/courseSchema';
import CourseFlag from '../../components/CourseFlag';

export default function NewClass({ courses, teacherName, onImport, importedId, onClose, onCreated }) {
  const [name, setName] = useState('');
  const [teacher, setTeacher] = useState(teacherName || '');
  const [picked, setPicked] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  // Al terminar de crear una materia desde PDF, queda elegida.
  useEffect(() => { if (importedId) setPicked(importedId); }, [importedId]);

  const course = courses.find((c) => c.id === picked);
  const ready = name.trim().length >= 2 && teacher.trim().length >= 2 && course;

  async function create(e) {
    e.preventDefault();
    if (!ready || busy) return;
    setBusy(true);
    setError('');
    try {
      onCreated(await classesApi.create({
        name: name.trim(), teacher_name: teacher.trim(), icon: course.icon, color: course.color,
        data: normalizeCourseData(course.data),
        published: !course.custom // lo que escribió la IA se revisa antes de abrir el salón
      }));
    } catch (err) {
      setError(classError(err));
      setBusy(false);
    }
  }

  return <div className="layer">
    <form className="layer-page" onSubmit={create}>
      <header className="layer-head">
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={26} /></button>
        <div className="titles"><h2>Nuevo salón</h2></div>
      </header>
      <main className="layer-body new-class">
        <label className="field"><span>Nombre del salón</span>
          <input autoFocus value={name} maxLength={60} onChange={(e) => setName(e.target.value)} placeholder="Ej.: Redes, 3.º semestre A" /></label>
        <label className="field"><span>Tu nombre, como lo verán tus alumnos</span>
          <input value={teacher} maxLength={60} onChange={(e) => setTeacher(e.target.value)} placeholder="Ej.: Prof. Andrea Vega" /></label>

        <fieldset className="material">
          <legend>Material del salón</legend>
          {courses.map((c) => <label key={c.id} className={`material-row ${picked === c.id ? 'is-selected' : ''}`} style={{ '--course': c.color }}>
            <input type="radio" name="material" checked={picked === c.id} onChange={() => setPicked(c.id)} />
            <CourseFlag course={c} size={22} />
            <span><b>{c.name}</b><small>{c.data.modules.length} módulos, {allItems(c.data).length} preguntas{c.custom ? ', creada desde PDF' : ''}</small></span>
          </label>)}
          <button type="button" className="btn btn-outline" onClick={onImport}><Icon name="upload" size={20} /> Subir los PDF de mi clase</button>
        </fieldset>
        <p className="note">El salón usa una copia del material: puedes cambiar sus preguntas sin afectar la materia original.</p>
        {error && <p className="alert error">{error}</p>}
      </main>
      <footer className="lesson-foot"><div className="lesson-foot-inner">
        <span className="foot-hint" />
        <button className="btn" disabled={!ready || busy}>{busy ? 'Creando…' : 'Crear salón'}</button>
      </div></footer>
    </form>
  </div>;
}
