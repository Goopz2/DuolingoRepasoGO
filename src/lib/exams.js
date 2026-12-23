// Aportes (evaluaciones de un solo intento). El alumno entra con un enlace, escribe su nombre
// completo y responde sin crear cuenta. El profesor ve y califica las respuestas.
// Tablas, permisos y funciones: supabase/3_aportes.sql. La demo sin cuenta no tiene aportes.
import { supabase, supabaseConfigured } from './supabaseClient';
import { demoMode } from './demo';
import lengua3Unidad5 from '../data/exams/lengua3Unidad5';
import mate3Unidad5 from '../data/exams/mate3Unidad5';

export const TEMPLATES = { [lengua3Unidad5.id]: lengua3Unidad5, [mate3Unidad5.id]: mate3Unidad5 };
// Los aportes que arma cada profesor (lib/aportes.js) traen sus preguntas en `content`.
export const templateOf = (exam) => exam?.content || TEMPLATES[exam?.template] || null;

function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}

const EXAM_COLUMNS = 'id,code,title,template,teacher_label,open,created_at';
const SUB_COLUMNS = 'id,exam_id,student_name,answers,marks,score,reviewed,created_at';

const cloud = {
  info: async (code) => unwrap(await supabase.rpc('exam_info', { p_code: code })),
  check: async (code, device) => unwrap(await supabase.rpc('exam_check', { p_code: code, p_device: device })),
  submit: async (code, name, device, answers) => unwrap(await supabase.rpc('exam_submit', { p_code: code, p_name: name, p_device: device, p_answers: answers })),
  async mine() {
    const rows = unwrap(await supabase.from('exams').select(`${EXAM_COLUMNS},exam_submissions(count)`).order('created_at', { ascending: false }));
    return rows.map(({ exam_submissions: s, ...e }) => ({ ...e, sent: s?.[0]?.count || 0 }));
  },
  get: async (id) => unwrap(await supabase.from('exams').select(EXAM_COLUMNS).eq('id', id).single()),
  submissions: async (id) => unwrap(await supabase.from('exam_submissions').select(SUB_COLUMNS).eq('exam_id', id).order('created_at')),
  setOpen: async (id, open) => { unwrap(await supabase.from('exams').update({ open }).eq('id', id)); },
  grade: async (subId, changes) => { unwrap(await supabase.from('exam_submissions').update(changes).eq('id', subId)); },
  removeSubmission: async (subId) => { unwrap(await supabase.from('exam_submissions').delete().eq('id', subId)); }
};

// En la demo sin cuenta no hay aportes: son solo de profes reales que entran con Google.
export const examsApi = new Proxy({}, {
  get: (_, method) => async (...args) => {
    // El enlace del alumno (info, check, submit) siempre usa el aporte real, aunque antes se haya abierto la demo.
    const student = ['info', 'check', 'submit'].includes(method);
    if (demoMode && !student) {
      if (method === 'mine') return [];
      throw new Error('EXAM_NOT_FOUND');
    }
    if (!supabaseConfigured && !student) throw new Error('NO_SERVER');
    return cloud[method](...args);
  }
});

export function examError(error) {
  const text = `${error?.code || ''} ${error?.message || ''}`;
  if (/EXAM_NOT_FOUND/.test(text)) return 'No encontramos este aporte. Revisa el enlace que te envió tu profe.';
  if (/EXAM_CLOSED/.test(text)) return 'Tu profe ya cerró este aporte. Ya no se reciben respuestas.';
  if (/ALREADY_SENT/.test(text)) return 'Ya hay un aporte enviado con ese nombre. Si es un error, avísale a tu profe.';
  if (/EXAM_FULL/.test(text)) return 'Este aporte ya recibió el máximo de respuestas. Avísale a tu profe.';
  if (/HAS_ANSWERS/.test(text)) return 'Ya hay alumnos que respondieron: este aporte no se puede cambiar. Haz una copia.';
  if (/TOO_MANY/.test(text)) return 'Llegaste al máximo de 100 aportes. Borra alguno que ya no uses.';
  if (/BAD_NAME/.test(text)) return 'Escribe tu nombre y tu apellido.';
  if (/PGRST20[25]|42P01|42883/.test(text)) return 'Los aportes todavía no están activados en este servidor.';
  if (/fetch|network|load failed/i.test(text)) return 'No hay conexión. Revisa tu internet e inténtalo otra vez.';
  return 'No pudimos completar la acción. Inténtalo otra vez.';
}

// ---------- Nombre del alumno ----------
export const cleanName = (value) => String(value || '').replace(/\s+/g, ' ').trim().slice(0, 80);
export const nameWords = (value) => cleanName(value).split(' ').filter((w) => w.replace(/[^\p{L}]/gu, '').length >= 2);
export const validName = (value) => nameWords(value).length >= 2;
/** Mayúscula al inicio de cada palabra: «juan perez» → «Juan Perez». */
export const prettyName = (value) => cleanName(value).toLowerCase().replace(/(^|\s|-)(\p{L})/gu, (_, a, b) => a + b.toUpperCase());

// ---------- Este dispositivo ----------
export function deviceId() {
  const KEY = 'repaso-go-device';
  try {
    let id = localStorage.getItem(KEY);
    if (!id) {
      id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return `tmp-${Math.random().toString(36).slice(2, 14)}`;
  }
}
const localKey = (code) => `repaso-go-aporte::${code}`;
export function readLocal(code) {
  try { return JSON.parse(localStorage.getItem(localKey(code)) || 'null'); } catch { return null; }
}
export function writeLocal(code, value) {
  try { localStorage.setItem(localKey(code), JSON.stringify(value)); } catch { /* modo privado: se pierde al recargar */ }
}
export const cleanExamCode = (value) => String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
export const examLink = (code) => `${window.location.origin}/?aporte=${code}`;

// ---------- Calificación ----------
export const itemsOf = (template) => template.sections.flatMap((s) => s.items.map((item) => ({ ...item, section: s, value: s.points / s.items.length })));
export const answered = (template, answers) => itemsOf(template).filter((i) => String(answers?.[i.id] ?? '').trim()).length;

/** true / false si está bien o mal; null si falta que el profesor lo califique. */
const plain = (text) => String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// ¿La respuesta escrita tiene alguna palabra que vale? («Triste», «tristeza» y «esta triste» valen por «trist»).
export function autoOpen(item, answer) {
  const words = plain(answer).split(/[^a-z]+/).filter(Boolean);
  if (!words.length) return false;
  return (item.accept || []).some((stem) => words.some((w) => w.startsWith(plain(stem))));
}

// Secciones donde el niño escribe: la app acepta varias formas de decir lo mismo y la profe puede revisar.
export const isTyped = (section) => ['open', 'money', 'ordinal', 'fill', 'write'].includes(section.kind);

const NUMBER_WORDS = { un: 1, uno: 1, una: 1, dos: 2, cinco: 5, diez: 10, veinte: 20, cincuenta: 50, sincuenta: 50, cien: 100, doscientos: 200 };
/** Centavos que representa lo que escribió: «2,50», «$2.5», «2 dólares con 50 centavos», «250 centavos»… */
export function centsOf(answer) {
  const text = plain(answer).replace(/doscientos\s+(cincuenta|sincuenta)/g, '250').replace(/y\s+medio/g, 'con 50').replace(/[a-z]+/g, (w) => NUMBER_WORDS[w] ?? w);
  const m = text.match(/\d+/g);
  if (!m || m.length > 2) return NaN;
  if (m.length === 1) return Number(m[0]) * (/c(en|t)/.test(text) && !/dol/.test(text) ? 1 : 100);
  const oneDecimal = /\d\s*[.,]\s*\d(?!\d)/.test(text); // «2,5» son 2 dólares con 50
  return Number(m[0]) * 100 + Number(m[1]) * (oneDecimal ? 10 : 1);
}

// Respuesta corta de un aporte propio. Un número debe ser el mismo número; en palabras se perdonan tildes,
// mayúsculas, palabras de más («la fotosíntesis») y una letra equivocada si la palabra es larga.
const numbersIn = (text) => (text.match(/\d+(?:[.,]\d+)?/g) || []).map((n) => Number(n.replace(',', '.')));
const wordsIn = (text) => text.split(/[^a-z0-9]+/).filter(Boolean);
function nearly(a, b) {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 6 || Math.abs(a.length - b.length) > 1 || /\d/.test(a + b)) return false;
  let i = 0; while (a[i] === b[i]) i += 1;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || a.slice(i) === b.slice(i + 1);
}
export function autoWrite(item, answer) {
  const text = plain(answer);
  const got = wordsIn(text);
  return (item.accept || []).some((right) => {
    const want = plain(right).trim();
    if (/^\d+(?:[.,]\d+)?$/.test(want)) { const n = numbersIn(text); return n.length === 1 && n[0] === numbersIn(want)[0]; }
    const words = wordsIn(want);
    if (!words.length) return text.trim() === want; // signos, por ejemplo «+»
    if (got.some((w) => w === 'no') && !words.includes('no')) return false;
    return got.some((_, i) => words.every((w, k) => got[i + k] !== undefined && nearly(w, got[i + k])));
  });
}

const ORDINAL_STEMS = { 1: ['prim', 'prin'], 2: ['segu', 'cegu'], 3: ['terc', 'ters'] };

export function autoTyped(item, answer) {
  const text = plain(answer).trim();
  if (!text) return false;
  const digits = text.match(/\d+/g) || [];
  const only = (n) => digits.length === 1 && Number(digits[0]) === n;
  switch (item.section.kind) {
    case 'money': return centsOf(text) === item.cents;
    case 'ordinal': return digits.length ? only(item.order) : ORDINAL_STEMS[item.order].some((stem) => text.split(/[^a-z]+/).some((w) => w.startsWith(stem)));
    case 'fill': return digits.length ? only(item.number) : item.words.test(text);
    case 'write': return autoWrite(item, answer);
    default: return autoOpen(item, answer);
  }
}

// true/false. Lo que marcó la profe manda; si no tocó nada, la app califica sola.
export function markOf(item, sub) {
  const set = sub.marks?.[item.id];
  if (set === true || set === false) return set;
  if (isTyped(item.section)) return autoTyped(item, sub.answers?.[item.id]);
  return sub.answers?.[item.id] === item.answer;
}

// ¿Esta nota la puso la app (y conviene que la profe le eche un ojo)?
export const isAuto = (item, sub) => typeof sub.marks?.[item.id] !== 'boolean';

export function gradeOf(template, sub) {
  let score = 0;
  let pending = 0;
  const bySection = {};
  for (const item of itemsOf(template)) {
    const m = markOf(item, sub);
    const sec = (bySection[item.section.id] ||= { score: 0, points: item.section.points, pending: 0 });
    if (m === null) { pending += 1; sec.pending += 1; } else if (m) { score += item.value; sec.score += item.value; }
  }
  const round = (n) => Math.round(n * 100) / 100;
  Object.values(bySection).forEach((s) => { s.score = round(s.score); });
  return { score: round(score), pending, bySection, total: template.total };
}

const decimal = new Intl.NumberFormat('es', { maximumFractionDigits: 2 });
export const fmtScore = (n) => decimal.format(n);

export function gradesCsv(template, exam, subs) {
  const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const head = ['N.º', 'Alumno', ...template.sections.map((s, i) => `Pregunta ${i + 1} (/${s.points})`), `Nota (/${template.total})`, 'Estado', 'Enviado'];
  const rows = [...subs].sort((a, b) => a.student_name.localeCompare(b.student_name, 'es')).map((s, n) => {
    const g = gradeOf(template, s);
    return [n + 1, s.student_name, ...template.sections.map((sec) => fmtScore(g.bySection[sec.id].score)), fmtScore(g.score), s.reviewed ? 'Revisado por la profe' : 'Calificado por la app', new Date(s.created_at).toLocaleString('es')];
  });
  // El BOM hace que Excel muestre bien las tildes; «;» es el separador que espera Excel en español.
  return `\uFEFF${[head, ...rows].map((r) => r.map(cell).join(';')).join('\r\n')}`;
}
