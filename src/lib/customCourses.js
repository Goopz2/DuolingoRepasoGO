// Materias creadas por el estudiante a partir de sus PDF.
// Hoy se guardan en este dispositivo (localStorage, por usuario).
// TODO(nube): mover a la tabla `custom_courses` de Supabase (ver supabase/custom_courses.sql)
// para que aparezcan en todos los dispositivos del estudiante.
import { normalizeCourseData, slugify } from './courseSchema';

const KEY = (userId) => `repaso-go-custom-courses::${userId || 'anon'}`;

function readRecords(userId) {
  try {
    const list = JSON.parse(localStorage.getItem(KEY(userId)) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function writeRecords(userId, list) {
  try {
    localStorage.setItem(KEY(userId), JSON.stringify(list));
  } catch {
    // Sin espacio o modo privado: la materia vive solo en memoria durante esta sesión.
  }
}

// Convierte un registro guardado en el mismo objeto "course" que usan las materias incluidas.
export function recordToCourse(record) {
  const name = record.name || 'Mi materia';
  return {
    id: record.id,
    name,
    shortName: record.shortName || name,
    eyebrow: name.toUpperCase(),
    description: record.description || `Creada desde ${record.sources?.length || 1} PDF.`,
    practiceDescription: 'Aplica los conceptos de tus diapositivas en situaciones concretas.',
    icon: record.icon || 'book',
    color: record.color || '#1cb0f6',
    data: normalizeCourseData(record.data),
    progressKey: `repaso-go-progress-${record.id}`,
    custom: true,
    sources: record.sources || [],
    createdAt: record.createdAt
  };
}

export function loadCustomCourses(userId) {
  return readRecords(userId).map(recordToCourse);
}

export function saveCustomCourse(userId, { name, icon, color, data, sources }) {
  const list = readRecords(userId);
  const base = `pdf-${slugify(name, 'materia')}`;
  let id = base;
  for (let n = 2; list.some((r) => r.id === id); n += 1) id = `${base}-${n}`;
  const record = { id, name, icon, color, data, sources, createdAt: new Date().toISOString() };
  writeRecords(userId, [...list, record]);
  return recordToCourse(record);
}

export function removeCustomCourse(userId, id) {
  writeRecords(userId, readRecords(userId).filter((r) => r.id !== id));
}
