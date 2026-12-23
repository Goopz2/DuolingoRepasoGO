// Salón de ejemplo para la demo. Los alumnos y sus respuestas son inventados.
import { readLocalProgress, scopedProgressKey } from './progressSync';
import { courses } from '../data/courses';
import { allItems, questionId } from '../utils/questions';
import { normalizeCourseData } from './courseSchema';

const NAMES = ['Valentina Ríos', 'Mateo Paredes', 'Camila Torres', 'Diego Salazar', 'Lucía Mendoza', 'Sebastián Cruz', 'Daniela Ortiz', 'Andrés Molina', 'Sofía Herrera', 'Joaquín León', 'Martina Vera', 'Nicolás Campos', 'Renata Silva', 'Gabriel Núñez', 'Emilia Castro', 'Tomás Aguirre'];
const DAY = 86_400_000;

function random(seed) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}

function sampleClass() {
  const rnd = random(42);
  const joined = new Date(Date.now() - 24 * DAY).toISOString(); // la misma para todos: el orden no cambia entre visitas
  const full = normalizeCourseData(courses.python.data);
  const modules = full.modules.slice(0, 8);
  const keep = new Set(modules.map((m) => m.id));
  const only = (list) => list.filter((x) => keep.has(x.m));
  const data = { ...full, modules, questions: only(full.questions), cases: only(full.cases), selects: only(full.selects), orders: only(full.orders), lesson_defs: Object.fromEntries(modules.map((m) => [m.id, full.lesson_defs[m.id]])) };
  const items = allItems(data);
  const hard = { [modules[3].id]: 0.34, [modules[5].id]: 0.22, [modules[1].id]: 0.12 };
  const answers = [];
  const members = NAMES.map((name, n) => {
    const id = `demo-${n}`;
    const skill = [4, 9].includes(n) ? 0.45 : 0.7 + rnd() * 0.25;
    const reached = n === 15 ? 0 : 2 + Math.floor(rnd() * (modules.length - 1.1));
    const last = n === 11 || n === 13 ? 9 + n : rnd() * 5;
    for (const m of modules.slice(0, reached)) {
      for (const item of items.filter((x) => x.m === m.id).slice(0, 10)) {
        const trap = questionId(data, item).charCodeAt(4) % 5 === 0 ? 0.2 : 0;
        answers.push({ student: id, m: item.m, q: questionId(data, item), ok: rnd() < skill - (hard[m.id] || 0) - trap, at: Date.now() - (last + rnd() * 6) * DAY });
      }
    }
    if (reached) answers.push({ ...answers.at(-1), at: Date.now() - last * DAY });
    return { id, name, joinedAt: joined, lessons: Math.max(0, reached * 3 - Math.floor(rnd() * 3)), xp: reached * 85 };
  });
  return { id: 'demo-class', name: 'Programación · 2.º semestre B', teacher_name: 'Prof. Andrea Vega', code: 'PUNCH7', icon: 'python', color: '#3776ab', published: true, created_at: new Date(Date.now() - 25 * DAY).toISOString(), data, members, answers };
}

// Lecciones y XP del alumno de la demo, leídas de su progreso local.
function myProgress(classId) {
  const p = readLocalProgress(scopedProgressKey(`repaso-go-progress-class-${classId}`, 'demo-user'));
  return { lessons: p.lessonDone.length, xp: p.xp };
}

let store;
// Lo que responde el alumno de la demo se guarda en la pestaña, para verlo luego como profesor.
const ME = 'repaso-go-demo-me';
function restore() {
  const sample = sampleClass();
  try {
    const me = JSON.parse(sessionStorage.getItem(ME));
    if (me) { sample.members.push(me.member); sample.answers.push(...me.answers); }
  } catch { /* demo sin almacenamiento */ }
  return [sample];
}
function saveMe() {
  const c = find('demo-class');
  const member = c?.members.find((m) => m.id === 'demo-user');
  try {
    if (member) sessionStorage.setItem(ME, JSON.stringify({ member, answers: c.answers.filter((a) => a.student === 'demo-user') }));
    else sessionStorage.removeItem(ME);
  } catch { /* demo sin almacenamiento */ }
}
const all = () => (store ??= restore());
const find = (id) => all().find((c) => c.id === id);
const fail = (message) => { throw Object.assign(new Error(message), { message }); };
const card = ({ data, answers, members, ...c }) => ({ ...c, students: members.length });

export const demoApi = {
  list: async () => all().map(card),
  get: async (id) => { const c = find(id) || fail('CLASS_NOT_FOUND'); return { ...card(c), data: c.data }; },
  async create(input) {
    const c = { ...input, id: `demo-${Date.now()}`, code: Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, 'X'), created_at: new Date().toISOString(), members: [], answers: [] };
    store = [...all(), c];
    return c.id;
  },
  update: async (id, changes) => { Object.assign(find(id), changes); },
  remove: async (id) => { store = all().filter((c) => c.id !== id); },
  removeMember: async (id, student) => { const c = find(id); c.members = c.members.filter((m) => m.id !== student); c.answers = c.answers.filter((a) => a.student !== student); saveMe(); },
  async report(id) {
    const c = find(id);
    const group = (list, key) => {
      const map = new Map();
      for (const a of list) {
        const g = map.get(a[key]) || { id: a[key], answers: 0, correct: 0, who: new Set(), last: 0 };
        g.answers += 1; g.correct += a.ok ? 1 : 0; g.who.add(a.student); g.last = Math.max(g.last, a.at);
        map.set(a[key], g);
      }
      return map;
    };
    const byStudent = group(c.answers, 'student');
    const plain = (g) => ({ id: g.id, answers: g.answers, correct: g.correct, students: g.who.size });
    return {
      students: c.members.map((m) => { const g = byStudent.get(m.id); return { ...m, ...(m.id === 'demo-user' && myProgress(id)), answers: g?.answers || 0, correct: g?.correct || 0, lastAt: g ? new Date(g.last).toISOString() : null }; }),
      modules: [...group(c.answers, 'm').values()].map(plain),
      questions: [...group(c.answers, 'q').values()].map(plain)
    };
  },
  async join(code, name) {
    const c = all().find((x) => x.code === code && x.published) || fail('CLASS_NOT_FOUND');
    if (!c.members.some((m) => m.id === 'demo-user')) c.members.push({ id: 'demo-user', name, joinedAt: new Date().toISOString(), lessons: 0, xp: 0 });
    saveMe();
    return c.id;
  },
  leave: async (id) => demoApi.removeMember(id, 'demo-user'),
  joined: async () => all().filter((c) => c.published && c.members.some((m) => m.id === 'demo-user')),
  log: async (id, items) => { const c = find(id); if (c) c.answers.push(...items.map((x) => ({ student: 'demo-user', m: x.m, q: x.q, ok: x.ok, at: Date.now() }))); saveMe(); }
};
