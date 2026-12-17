import { supabase, supabaseConfigured } from './supabaseClient';

export const today = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const scopedProgressKey = (storageKey, userId) => userId ? `${storageKey}::${userId}` : storageKey;

export function ensureScopedProgress(storageKey, userId) {
  const key = scopedProgressKey(storageKey, userId);
  if (userId) migrateLegacyProgress(storageKey, key, userId);
  return key;
}

export const freshProgress = () => ({
  xp: 0,
  streak: 0,
  lastDate: null,
  todayDate: today(),
  todayXp: 0,
  lessonDone: [],
  mastery: {},
  mistakes: [],
  seen: {},
  sound: true,
  examHistory: []
});

export function readLocalProgress(storageKey) {
  try {
    const saved = { ...freshProgress(), ...JSON.parse(localStorage.getItem(storageKey) || '{}') };
    if (saved.todayDate !== today()) {
      saved.todayDate = today();
      saved.todayXp = 0;
    }
    return saved;
  } catch {
    return freshProgress();
  }
}

export function writeLocalProgress(storageKey, state) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // localStorage puede fallar en modo privado; la app sigue funcionando en memoria/nube.
  }
}

// "Pendiente" = hay avance en este dispositivo que todavía no llegó a la nube
// (sin internet, o la app se cerró antes de subirlo). Mientras exista, gana lo local.
const pendingKey = (storageKey) => `${storageKey}::pending`;
export function setPendingSync(storageKey, pending) {
  try {
    if (pending) localStorage.setItem(pendingKey(storageKey), '1');
    else localStorage.removeItem(pendingKey(storageKey));
  } catch {
    // Sin localStorage no hay caché local que proteger.
  }
}
export function hasPendingSync(storageKey) {
  try { return localStorage.getItem(pendingKey(storageKey)) === '1'; } catch { return false; }
}

function hasLocalValue(storageKey) {
  try { return localStorage.getItem(storageKey) !== null; } catch { return false; }
}

function migrateLegacyProgress(storageKey, scopedKey, userId) {
  if (!userId || hasLocalValue(scopedKey) || !hasLocalValue(storageKey)) return;
  try {
    const ownerKey = `repaso-go-legacy-owner::${storageKey}`;
    const owner = localStorage.getItem(ownerKey);
    // El progreso antiguo sin usuario solo se asigna al primer usuario que lo migra.
    if (!owner || owner === userId) {
      writeLocalProgress(scopedKey, readLocalProgress(storageKey));
      localStorage.setItem(ownerKey, userId);
    }
  } catch {
    // Si localStorage falla, simplemente no se migra el caché antiguo.
  }
}

export function stateToRow(userId, courseId, state) {
  return {
    user_id: userId,
    course_id: courseId,
    xp: state.xp,
    streak: state.streak,
    last_date: state.lastDate,
    today_date: state.todayDate,
    today_xp: state.todayXp,
    lesson_done: state.lessonDone,
    mastery: state.mastery,
    mistakes: state.mistakes,
    seen: state.seen,
    sound: state.sound,
    exam_history: state.examHistory,
    updated_at: new Date().toISOString()
  };
}

export function rowToState(row) {
  const state = {
    xp: row.xp ?? 0,
    streak: row.streak ?? 0,
    lastDate: row.last_date ?? null,
    todayDate: row.today_date || today(),
    todayXp: row.today_xp ?? 0,
    lessonDone: Array.isArray(row.lesson_done) ? row.lesson_done : [],
    mastery: row.mastery && typeof row.mastery === 'object' ? row.mastery : {},
    mistakes: Array.isArray(row.mistakes) ? row.mistakes : [],
    seen: row.seen && typeof row.seen === 'object' ? row.seen : {},
    sound: row.sound ?? true,
    examHistory: Array.isArray(row.exam_history) ? row.exam_history : []
  };
  if (state.todayDate !== today()) {
    state.todayDate = today();
    state.todayXp = 0;
  }
  return state;
}

// XP ganado en materias que ya no están en la app: sigue sirviendo en la tienda.
const otherXpKey = (userId) => `repaso-go-other-xp::${userId}`;
export function readOtherXp(userId) {
  try { return Number(localStorage.getItem(otherXpKey(userId))) || 0; } catch { return 0; }
}

// La billetera de la tienda viaja como una fila más de `progress`, sin tablas nuevas.
export const WALLET = { id: 'wallet', progressKey: 'repaso-go-wallet-v1' };

export async function hydrateAllCoursesFromCloud(userId, list) {
  const courseList = [...list, WALLET];
  if (!supabaseConfigured || !userId) return;
  try {
    const { data, error } = await supabase.from('progress').select('*').eq('user_id', userId);
    if (error) {
      console.error('[Supabase] No se pudo sincronizar el progreso al iniciar sesión:', error.message);
      return;
    }
    const byCourse = Object.fromEntries((data || []).map((row) => [row.course_id, row]));
    const known = new Set(courseList.map((c) => c.id));
    const other = (data || []).filter((row) => !known.has(row.course_id)).reduce((sum, row) => sum + (row.xp || 0), 0);
    try { localStorage.setItem(otherXpKey(userId), String(other)); } catch { /* sin almacenamiento */ }
    for (const course of courseList) {
      const scopedKey = ensureScopedProgress(course.progressKey, userId);
      const row = byCourse[course.id];
      if (hasPendingSync(scopedKey)) continue;
      if (row) {
        writeLocalProgress(scopedKey, rowToState(row));
      } else {
        migrateLegacyProgress(course.progressKey, scopedKey, userId);
      }
    }
  } catch (error) {
    console.error('[Supabase] Error de red al sincronizar el progreso:', error?.message || error);
  }
}
