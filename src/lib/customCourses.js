// Materias creadas por el estudiante a partir de sus PDF.
// Se guardan en este dispositivo (localStorage) y en la tabla `custom_courses` de
// Supabase, para que aparezcan en todos los dispositivos del estudiante.
import { supabase, supabaseConfigured } from './supabaseClient';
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

// ---------- Nube ----------
const canSync = (userId) => supabaseConfigured && Boolean(userId);

const recordToRow = (userId, r) => ({
  user_id: userId, id: r.id, name: r.name, icon: r.icon || 'book', color: r.color || '#1cb0f6',
  data: r.data, sources: r.sources || [], created_at: r.createdAt || new Date().toISOString()
});
const rowToRecord = (row) => ({
  id: row.id, name: row.name, icon: row.icon, color: row.color, data: row.data,
  sources: row.sources || [], createdAt: row.created_at, synced: true
});

async function uploadRecord(userId, record) {
  const { error } = await supabase.from('custom_courses').upsert(recordToRow(userId, record));
  if (error) throw error;
  writeRecords(userId, readRecords(userId).map((r) => (r.id === record.id ? { ...r, synced: true } : r)));
}

export async function uploadCustomCourse(userId, id) {
  const record = readRecords(userId).find((r) => r.id === id);
  if (!record || !canSync(userId)) return;
  try {
    await uploadRecord(userId, record);
  } catch (error) {
    // Queda sin `synced`: se vuelve a intentar en el próximo inicio de sesión.
    console.error('[Supabase] No se pudo subir la materia:', error?.message || error);
  }
}

// Borrados hechos sin conexión: se repiten al sincronizar para que la materia no reaparezca.
const DELETED_KEY = (userId) => `repaso-go-custom-courses-deleted::${userId}`;
const readDeleted = (userId) => { try { return JSON.parse(localStorage.getItem(DELETED_KEY(userId)) || '[]'); } catch { return []; } };
const writeDeleted = (userId, ids) => { try { localStorage.setItem(DELETED_KEY(userId), JSON.stringify(ids)); } catch { /* modo privado */ } };

export async function deleteCloudCourse(userId, id) {
  if (!canSync(userId)) return;
  writeDeleted(userId, [...new Set([...readDeleted(userId), id])]);
  try {
    const { error } = await supabase.from('custom_courses').delete().eq('user_id', userId).eq('id', id);
    if (error) throw error;
    writeDeleted(userId, readDeleted(userId).filter((x) => x !== id));
  } catch (error) {
    console.error('[Supabase] No se pudo borrar la materia de la nube:', error?.message || error);
  }
}

// Une lo de la nube con lo de este dispositivo. Una materia ya sincronizada que no
// está en la nube se borró desde otro dispositivo, así que también se quita aquí.
export async function syncCustomCourses(userId) {
  if (!canSync(userId)) return;
  try {
    for (const id of readDeleted(userId)) await deleteCloudCourse(userId, id);
    const { data, error } = await supabase.from('custom_courses').select('*').eq('user_id', userId).order('created_at');
    if (error) throw error;
    const deleted = new Set(readDeleted(userId));
    const cloud = (data || []).filter((row) => !deleted.has(row.id)).map(rowToRecord);
    const used = new Set(cloud.map((r) => r.id));
    const local = readRecords(userId).filter((r) => !r.synced).map((r) => {
      let id = r.id;
      for (let n = 2; used.has(id); n += 1) id = `${r.id}-${n}`;
      used.add(id);
      return { ...r, id };
    });
    writeRecords(userId, [...cloud, ...local]);
    for (const record of local) await uploadRecord(userId, record);
  } catch (error) {
    console.error('[Supabase] No se pudieron sincronizar tus materias:', error?.message || error);
  }
}
