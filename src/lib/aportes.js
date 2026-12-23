// Aportes que arma cada profesor desde su panel (supabase/4_creador_aportes.sql).
// Usan las mismas pantallas que los de lib/exams.js, pero otras tablas y códigos de 7 letras (los otros son de 6).
import { supabase, supabaseConfigured } from './supabaseClient';
import { demoMode } from './demo';
import { examsApi } from './exams';
import { demoAportes, isDemoCode } from './demoAportes';

function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}

const COLUMNS = 'id,code,title,teacher_label,content,keys,open,created_at';
const LIST_COLUMNS = 'id,code,title,open,created_at,grade:content->>grade,aporte_submissions(count)';
const SUB_COLUMNS = 'id,student_name,answers,marks,score,reviewed,created_at';
const asExam = ({ content, keys, ...row }) => ({ ...row, content: withKeys(content, keys) });

const cloud = {
  info: async (code) => unwrap(await supabase.rpc('aporte_info', { p_code: code })),
  check: async (code, device) => unwrap(await supabase.rpc('aporte_check', { p_code: code, p_device: device })),
  submit: async (code, name, device, answers) => unwrap(await supabase.rpc('aporte_submit', { p_code: code, p_name: name, p_device: device, p_answers: answers })),
  async mine() {
    const rows = unwrap(await supabase.from('aportes').select(LIST_COLUMNS).order('created_at', { ascending: false }));
    return rows.map(({ aporte_submissions: s, ...a }) => ({ ...a, sent: s?.[0]?.count || 0 }));
  },
  get: async (id) => unwrap(await supabase.from('aportes').select(COLUMNS).eq('id', id).single()),
  save: async (id, { title, teacher, content, keys }) => unwrap(await supabase.rpc('aporte_save', { p_id: id, p_title: title, p_teacher: teacher, p_content: content, p_keys: keys })),
  remove: async (id) => { unwrap(await supabase.from('aportes').delete().eq('id', id)); },
  submissions: async (id) => unwrap(await supabase.from('aporte_submissions').select(SUB_COLUMNS).eq('aporte_id', id).order('created_at')),
  setOpen: async (id, open) => { unwrap(await supabase.from('aportes').update({ open }).eq('id', id)); },
  grade: async (subId, changes) => { unwrap(await supabase.from('aporte_submissions').update(changes).eq('id', subId)); },
  removeSubmission: async (subId) => { unwrap(await supabase.from('aporte_submissions').delete().eq('id', subId)); }
};

const STUDENT = ['info', 'check', 'submit'];
export const aportesApi = new Proxy({}, {
  get: (_, method) => async (...args) => {
    const demo = STUDENT.includes(method) ? isDemoCode(args[0]) : demoMode;
    if (!demo && !supabaseConfigured && !STUDENT.includes(method)) throw new Error('NO_SERVER');
    const result = await (demo ? demoAportes : cloud)[method](...args);
    return method === 'get' ? asExam(result) : result;
  }
});

/** El alumno entra con ?aporte=CODIGO: el largo del código dice de cuál de los dos tipos es. */
export const apiForCode = (code) => (code.length === 7 ? aportesApi : examsApi);

// ---------- Preguntas ----------
// En el editor, una pregunta es { id, type, q, points, photo, o, a, pairs, accept }.
export const KINDS = {
  pick: { name: 'Opción múltiple', icon: 'list', hint: 'Toca la respuesta correcta.' },
  tf: { name: 'Verdadero o falso', icon: 'check', hint: '¿Es verdadero o falso?' },
  pairs: { name: 'Unir parejas', icon: 'connect', hint: 'Toca uno de la izquierda y después su pareja de la derecha.' },
  write: { name: 'Respuesta corta', icon: 'pen', hint: 'Escribe tu respuesta.' }
};
export const MAX_QUESTIONS = 40;
export const MAX_PHOTOS = 15;
const TF = ['Verdadero', 'Falso'];
const tidy = (v) => String(v ?? '').replace(/\s+/g, ' ').trim();
const same = (v) => tidy(v).toLowerCase();
let seq = 0;
const newId = () => `p${Date.now().toString(36)}${(seq++).toString(36)}`;

export const blankQuestion = (type) => ({ id: newId(), type, q: '', points: 1, photo: '', o: type === 'pick' ? ['', '', ''] : [], a: 0, pairs: type === 'pairs' ? [['', ''], ['', ''], ['', '']] : [], accept: [''] });
export const blankForm = (teacher = '') => ({ title: '', grade: '', teacher, questions: [] });

/** Qué le falta a la pregunta, o '' si está lista. */
export function problemOf(q) {
  if (tidy(q.q).length < 3) return 'Escribe la pregunta.';
  if (!(q.points > 0 && q.points <= 100)) return 'El puntaje debe ser mayor que 0.';
  if (q.type === 'pick') {
    const list = q.o.map(same).filter(Boolean);
    if (list.length < 2) return 'Escribe al menos 2 opciones.';
    if (!same(q.o[q.a])) return 'Marca cuál es la respuesta correcta.';
    if (new Set(list).size < list.length) return 'Hay dos opciones iguales.';
  }
  if (q.type === 'pairs') {
    if (q.pairs.some(([l, r]) => Boolean(same(l)) !== Boolean(same(r)))) return 'A una pareja le falta un lado.';
    const full = q.pairs.filter(([l]) => same(l));
    if (full.length < 2) return 'Escribe al menos 2 parejas.';
    if (new Set(full.map(([l]) => same(l))).size < full.length || new Set(full.map(([, r]) => same(r))).size < full.length) return 'Hay dos textos iguales en el mismo lado.';
  }
  if (q.type === 'write' && !q.accept.some((x) => same(x))) return 'Escribe la respuesta correcta para que la app pueda calificar.';
  return '';
}

export const totalOf = (questions) => Math.round(questions.reduce((n, q) => n + (Number(q.points) || 0), 0) * 100) / 100;
/** Reparte `total` puntos por igual; si no da exacto, lo que sobra va a las últimas. */
export function sharePoints(questions, total) {
  const cents = Math.round(total * 100); const each = Math.floor(cents / questions.length); const extra = cents - each * questions.length;
  return questions.map((q, i) => ({ ...q, points: (each + (i >= questions.length - extra ? 1 : 0)) / 100 }));
}

// Orden fijo pero revuelto (depende del id), y nunca igual al original: así «unir» no sale ya resuelto.
function mixed(list, seed) {
  let s = [...seed].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) { s = (s * 1664525 + 1013904223) >>> 0; const j = s % (i + 1); [out[i], out[j]] = [out[j], out[i]]; }
  return out.every((x, i) => x === list[i]) ? [...out.slice(1), out[0]] : out;
}

/** Del editor a lo que se guarda: `content` (lo ve el alumno, sin respuestas) y `keys` (solo el profesor). */
export function packForm(form) {
  const keys = {};
  const sections = form.questions.map((q) => {
    const base = { id: q.id, title: tidy(q.q), hint: KINDS[q.type].hint, points: Number(q.points), kind: q.type === 'tf' ? 'pick' : q.type, ...(q.photo ? { photo: q.photo } : {}) };
    if (q.type === 'pairs') {
      const full = q.pairs.map((p) => p.map(tidy)).filter(([l]) => l);
      const items = full.map(([label, right], i) => { const id = `${q.id}-${i}`; keys[id] = { answer: right }; return { id, label }; });
      return { ...base, right: mixed(full.map(([, r]) => r), q.id), items };
    }
    if (q.type === 'write') {
      keys[q.id] = { accept: q.accept.map(tidy).filter(Boolean) };
      return { ...base, items: [{ id: q.id, label: base.title }] };
    }
    const options = q.type === 'tf' ? TF : q.o.map(tidy).filter(Boolean);
    keys[q.id] = { answer: q.type === 'tf' ? TF[q.a] : tidy(q.o[q.a]) };
    return { ...base, items: [{ id: q.id, label: base.title, options }] };
  });
  return { title: tidy(form.title), teacher: tidy(form.teacher), content: { grade: tidy(form.grade), total: totalOf(form.questions), sections }, keys };
}

/** Junta las preguntas con sus respuestas, para calificar. */
export function withKeys(content, keys = {}) {
  const written = content.sections.some((s) => s.kind === 'write');
  return {
    ...content,
    note: written ? 'En las de escribir, la app compara con las respuestas que pusiste y perdona tildes y faltas pequeñas: dales una mirada.' : '',
    sections: content.sections.map((s) => ({ ...s, items: s.items.map((i) => { const k = keys[i.id] || {}; return { ...i, ...k, ...(k.accept ? { ideas: k.accept.join(' o ') } : {}) }; }) }))
  };
}

/** De un aporte guardado al editor (para corregirlo o hacer una copia). */
export function unpackExam(exam) {
  return {
    title: exam.title, teacher: exam.teacher_label, grade: exam.content.grade || '',
    questions: exam.content.sections.map((s) => {
      const item = s.items[0]; const tf = s.kind === 'pick' && item.options.join() === TF.join();
      const q = { ...blankQuestion(tf ? 'tf' : s.kind), id: newId(), q: s.title, points: s.points, photo: s.photo || '' };
      if (s.kind === 'pairs') q.pairs = s.items.map((i) => [i.label, i.answer]);
      else if (s.kind === 'write') q.accept = [...item.accept];
      else { q.o = tf ? [] : [...item.options]; q.a = Math.max(0, item.options.indexOf(item.answer)); }
      return q;
    })
  };
}

// ---------- Borrador ----------
// Lo que se está armando se guarda en el dispositivo, por si se cierra la página sin querer.
const DRAFT = 'repaso-go-aporte-borrador';
export function readDraft() { try { return JSON.parse(localStorage.getItem(DRAFT) || 'null'); } catch { return null; } }
export function writeDraft(form) {
  try { if (form) localStorage.setItem(DRAFT, JSON.stringify(form)); else localStorage.removeItem(DRAFT); return true; } catch { return false; }
}

// ---------- Fotos ----------
/** Achica la foto para que el aporte abra rápido con internet lento. Devuelve un data URL. */
export async function shrinkPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('BAD_PHOTO')); i.src = url; });
    let side = 900;
    for (let turn = 0; turn < 5; turn += 1) {
      const k = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
      const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
      let data = c.toDataURL('image/webp', 0.8);
      if (!data.startsWith('data:image/webp')) data = c.toDataURL('image/jpeg', 0.78); // Safari no guarda en webp
      if (data.length < 170_000) return data;
      side *= 0.75;
    }
    throw new Error('BAD_PHOTO');
  } finally { URL.revokeObjectURL(url); }
}
