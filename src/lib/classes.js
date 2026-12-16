// Salones: el profesor comparte una materia con un código y ve cómo le va al grupo.
// Tablas, permisos y funciones: supabase/2_salones.sql. En la demo se usa demoClasses.js.
import { supabase, supabaseConfigured } from './supabaseClient';
import { demoMode } from './demo';
import { normalizeCourseData } from './courseSchema';

const COLUMNS = 'id,name,teacher_name,code,icon,color,published,created_at';
const demo = async () => (await import('./demoClasses')).demoApi;

function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}

const cloud = {
  async list(userId) {
    const rows = unwrap(await supabase.from('classes').select(`${COLUMNS},class_members(count)`).eq('teacher_id', userId).order('created_at', { ascending: false }));
    return rows.map(({ class_members: m, ...c }) => ({ ...c, students: m?.[0]?.count || 0 }));
  },
  get: async (id) => unwrap(await supabase.from('classes').select(`${COLUMNS},data`).eq('id', id).single()),
  create: async (input) => unwrap(await supabase.from('classes').insert(input).select('id').single()).id,
  update: async (id, changes) => { unwrap(await supabase.from('classes').update(changes).eq('id', id)); },
  remove: async (id) => { unwrap(await supabase.from('classes').delete().eq('id', id)); },
  removeMember: async (id, student) => { unwrap(await supabase.from('class_members').delete().eq('class_id', id).eq('student_id', student)); },
  report: async (id) => unwrap(await supabase.rpc('class_report', { p_class: id })),
  join: async (code, name) => unwrap(await supabase.rpc('join_class', { p_code: code, p_name: name })),
  leave: async (id, userId) => { unwrap(await supabase.from('class_members').delete().eq('class_id', id).eq('student_id', userId)); },
  async joined(userId) {
    const rows = unwrap(await supabase.from('class_members').select(`classes(${COLUMNS},data)`).eq('student_id', userId).order('joined_at'));
    return rows.map((r) => r.classes).filter(Boolean);
  },
  log: async (id, items) => { unwrap(await supabase.rpc('log_class_answers', { p_class: id, p_items: items })); }
};

export const classesApi = new Proxy({}, {
  get: (_, method) => async (...args) => {
    const api = demoMode ? await demo() : cloud;
    if (!demoMode && !supabaseConfigured) throw new Error('NO_SERVER');
    return api[method](...args);
  }
});

export const cleanCode = (value) => String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);

export function classError(error) {
  const text = `${error?.code || ''} ${error?.message || ''}`;
  if (/CLASS_NOT_FOUND/.test(text)) return 'No encontramos un salón con ese código. Revísalo con tu profesor.';
  if (/OWN_CLASS/.test(text)) return 'Este salón es tuyo. Comparte el código con tus alumnos.';
  if (/PGRST20[25]|42P01|42883/.test(text)) return 'Los salones todavía no están activados en este servidor.';
  if (/fetch|network|load failed/i.test(text)) return 'No hay conexión. Revisa tu internet e inténtalo otra vez.';
  if (/classes_data_check/.test(text)) return 'La materia es demasiado grande para un salón. Divídela en dos.';
  return 'No pudimos completar la acción. Inténtalo otra vez.';
}

// ---------- Materias del alumno que vienen de un salón ----------
export function classToCourse(row) {
  return {
    id: `class-${row.id}`,
    classId: row.id,
    name: row.name,
    shortName: row.name,
    eyebrow: row.name.toUpperCase(),
    description: `Salón de ${row.teacher_name}`,
    practiceDescription: 'Aplica lo que viste en clase a situaciones concretas.',
    icon: row.icon,
    color: row.color,
    data: normalizeCourseData(row.data),
    progressKey: `repaso-go-progress-class-${row.id}`
  };
}

const cacheKey = (userId) => `repaso-go-classes::${userId}`;
export function cachedClassCourses(userId) {
  try { return JSON.parse(localStorage.getItem(cacheKey(userId)) || '[]').map(classToCourse); } catch { return []; }
}
export async function syncClassCourses(userId) {
  try {
    const rows = await classesApi.joined(userId);
    try { localStorage.setItem(cacheKey(userId), JSON.stringify(rows)); } catch { /* sin espacio: se vuelve a pedir al abrir */ }
    return rows.map(classToCourse);
  } catch (error) {
    console.warn('[Salones]', error?.message || error);
    return cachedClassCourses(userId);
  }
}

// ---------- Respuestas para el profesor ----------
// Se guardan primero en el dispositivo y se envían en lote: si falla la conexión, se reintenta.
const queueKey = (userId) => `repaso-go-answers::${userId}`;
const readQueue = (userId) => { try { return JSON.parse(localStorage.getItem(queueKey(userId)) || '[]'); } catch { return []; } };
const writeQueue = (userId, list) => { try { localStorage.setItem(queueKey(userId), JSON.stringify(list.slice(-2000))); } catch { /* modo privado */ } };

// randomUUID solo existe en páginas https; esto cubre también la red local en desarrollo.
function uuid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16));
}

let timer;
let sending = false;
export async function flushAnswers(userId) {
  if (sending || !userId) return;
  sending = true;
  try {
    for (const classId of new Set(readQueue(userId).map((x) => x.c))) {
      const batch = readQueue(userId).filter((x) => x.c === classId).slice(0, 500);
      try {
        await classesApi.log(classId, batch.map(({ c, ...x }) => x));
      } catch (error) {
        // 42501 / 23503: ya no pertenece al salón. Cualquier otro fallo se reintenta después.
        if (!/42501|23503/.test(error?.code || '')) continue;
      }
      const sent = new Set(batch.map((x) => x.id));
      writeQueue(userId, readQueue(userId).filter((x) => !sent.has(x.id)));
    }
  } finally {
    sending = false;
  }
}
export function logAnswer(userId, classId, { m, q, ok }) {
  writeQueue(userId, [...readQueue(userId), { c: classId, id: uuid(), m, q, ok, at: new Date().toISOString() }]);
  clearTimeout(timer);
  timer = setTimeout(() => flushAnswers(userId), 1200);
}

// ---------- Enlace de invitación (?join=CODIGO) ----------
// El código se recuerda mientras la persona crea su cuenta o entra con Google.
const JOIN_KEY = 'repaso-go-join';
try {
  const url = new URL(window.location.href);
  const code = cleanCode(url.searchParams.get('join'));
  if (code) {
    localStorage.setItem(JOIN_KEY, code);
    url.searchParams.delete('join');
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  }
} catch { /* sin localStorage: se escribe el código a mano */ }
export const pendingJoin = () => { try { return localStorage.getItem(JOIN_KEY) || ''; } catch { return ''; } };
export const clearPendingJoin = () => { try { localStorage.removeItem(JOIN_KEY); } catch { /* nada que borrar */ } };
export const joinLink = (code) => `${window.location.origin}/?join=${code}`;
