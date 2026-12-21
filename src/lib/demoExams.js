// Aporte de ejemplo para la demo (?demo=profesor y ?demo=alumno&aporte=DEMO35).
// Vive en este navegador; los alumnos son inventados.
import lengua3Unidad5 from '../data/exams/lengua3Unidad5';
import { cleanName, nameWords } from './exams';

const KEY = 'repaso-go-demo-aporte';
const EXAM = { id: 'demo-aporte', code: 'DEMO35', title: lengua3Unidad5.title, template: lengua3Unidad5.id, teacher_label: 'Miss Andrea', open: true, created_at: new Date(Date.now() - 86_400_000).toISOString() };
const KIDS = [
  ['Valentina Ríos Mora', 0.95], ['Mateo Paredes León', 0.7], ['Camila Torres Vera', 0.85], ['Diego Salazar Cruz', 0.45],
  ['Lucía Mendoza Silva', 1], ['Sebastián Cruz Ortiz', 0.6], ['Daniela Ortiz Campos', 0.8]
];
const TONES = [['triste', 'preocupado', 'feliz'], ['cariñoso', 'suave', 'bajito'], ['amable', 'normal', 'enojado'], ['alegre', 'feliz', 'triste'], ['gritando', 'fuerte', 'enojada']];

function random(seed) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}
function seed() {
  const rnd = random(7);
  const items = lengua3Unidad5.sections.flatMap((s) => s.items.map((i) => ({ ...i, kind: s.kind, words: s.words })));
  const subs = KIDS.map(([name, skill], n) => {
    const answers = {};
    for (const it of items) {
      const good = rnd() < skill;
      if (it.kind === 'open') answers[it.id] = TONES[Number(it.id.slice(-1)) - 1][good ? Math.floor(rnd() * 2) : 2];
      else if (it.kind === 'blank') answers[it.id] = good ? it.answer : it.words.find((w) => w !== it.answer);
      else answers[it.id] = good ? it.answer : it.options.find((o) => o !== it.answer);
    }
    return { id: `demo-sub-${n}`, exam_id: EXAM.id, student_name: name, answers, marks: {}, score: null, reviewed: false, created_at: new Date(Date.now() - (KIDS.length - n) * 2_400_000).toISOString(), device: `demo-${n}` };
  });
  return { exam: EXAM, subs };
}
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || seed(); } catch { return seed(); }
}
function save(db) {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* sin espacio */ }
}
const wait = () => new Promise((r) => setTimeout(r, 250));
const fail = (message) => { throw new Error(message); };
const key = (name) => cleanName(name).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

export const demoExamsApi = {
  async info(code) {
    await wait();
    const { exam } = load();
    if (code !== exam.code) fail('EXAM_NOT_FOUND');
    return { title: exam.title, template: exam.template, teacher: exam.teacher_label, open: exam.open };
  },
  async check(code, device) {
    const s = load().subs.find((x) => x.device === device);
    return s ? { sent: true, name: s.student_name } : { sent: false };
  },
  async submit(code, name, device, answers) {
    await wait();
    const db = load();
    if (code !== db.exam.code) fail('EXAM_NOT_FOUND');
    if (!db.exam.open) fail('EXAM_CLOSED');
    if (nameWords(name).length < 2) fail('BAD_NAME');
    if (db.subs.some((s) => key(s.student_name) === key(name))) fail('ALREADY_SENT');
    const sub = { id: `demo-sub-${Date.now()}`, exam_id: db.exam.id, student_name: cleanName(name), answers, marks: {}, score: null, reviewed: false, created_at: new Date().toISOString(), device };
    db.subs.push(sub);
    save(db);
    return sub.id;
  },
  async mine() { await wait(); const db = load(); return [{ ...db.exam, sent: db.subs.length }]; },
  async get() { await wait(); return load().exam; },
  async submissions() { await wait(); return load().subs; },
  async setOpen(id, open) { const db = load(); db.exam.open = open; save(db); },
  async grade(subId, changes) { const db = load(); Object.assign(db.subs.find((s) => s.id === subId) || {}, changes); save(db); },
  async removeSubmission(subId) { const db = load(); db.subs = db.subs.filter((s) => s.id !== subId); save(db); }
};
