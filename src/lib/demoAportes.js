// Aportes de la demo (ver un ejemplo sin cuenta). Se guardan en este navegador y los alumnos son inventados.
const KEY = 'repaso-go-demo-aportes';
export const isDemoCode = (code) => /^DEMO/.test(code || ''); // los códigos reales nunca llevan la letra O

function sample() {
  const s = (id, title, hint, kind, rest) => ({ id, title, hint, points: 2, kind, ...rest });
  const pick = (id, title, options) => s(id, title, 'Toca la respuesta correcta.', 'pick', { items: [{ id, label: title, options }] });
  const content = {
    grade: '4to grado', total: 10,
    sections: [
      pick('d1', '¿Qué parte de la planta absorbe el agua?', ['La hoja', 'La raíz', 'La flor']),
      { ...pick('d2', 'Las plantas fabrican su alimento con la luz del sol.', ['Verdadero', 'Falso']), hint: '¿Es verdadero o falso?' },
      s('d3', 'Une cada parte con lo que hace', 'Toca uno de la izquierda y después su pareja de la derecha.', 'pairs', { right: ['Sostiene la planta', 'Atrae a los insectos', 'Atrapa la luz'], items: [{ id: 'd3-0', label: 'Hoja' }, { id: 'd3-1', label: 'Tallo' }, { id: 'd3-2', label: 'Flor' }] }),
      s('d4', '¿Cómo se llama el proceso con el que la planta fabrica su alimento?', 'Escribe tu respuesta.', 'write', { items: [{ id: 'd4', label: 'Proceso' }] }),
      pick('d5', '¿Qué gas toman las plantas del aire para alimentarse?', ['Oxígeno', 'Dióxido de carbono', 'Vapor de agua'])
    ]
  };
  const keys = { d1: { answer: 'La raíz' }, d2: { answer: 'Verdadero' }, 'd3-0': { answer: 'Atrapa la luz' }, 'd3-1': { answer: 'Sostiene la planta' }, 'd3-2': { answer: 'Atrae a los insectos' }, d4: { accept: ['fotosíntesis'] }, d5: { answer: 'Dióxido de carbono' } };
  const all = { d1: 'La raíz', d2: 'Verdadero', 'd3-0': 'Atrapa la luz', 'd3-1': 'Sostiene la planta', 'd3-2': 'Atrae a los insectos', d4: 'fotosintesis', d5: 'Dióxido de carbono' };
  const sub = (id, student_name, changes, hours) => ({ id, student_name, answers: { ...all, ...changes }, marks: {}, score: null, reviewed: false, device: `demo-${id}`, created_at: new Date(Date.now() - hours * 3_600_000).toISOString() });
  return [{
    id: 'demo-1', code: 'DEMO234', title: 'Las plantas', teacher_label: 'Prof. Andrea Vega', open: true, created_at: new Date(Date.now() - 86_400_000).toISOString(), content, keys,
    subs: [sub('a', 'Valentina Ríos', {}, 5), sub('b', 'Mateo Paredes', { d5: 'Oxígeno', d4: 'la fotosíntesis' }, 4), sub('c', 'Camila Torres', { d1: 'La hoja', d4: 'respiración' }, 2)]
  }];
}

let memory = null;
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || memory || (memory = sample()); } catch { return memory || (memory = sample()); } };
const write = (list) => { memory = list; try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* sin espacio: queda en la pestaña */ } };
const fail = (m) => { throw new Error(m); };
const id = () => Math.random().toString(36).slice(2, 10);
const plain = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const edit = (match, fn) => { const list = read(); const a = list.find(match) || fail('EXAM_NOT_FOUND'); const r = fn(a, list); write(list); return r; };
const editSub = (subId, fn) => edit((a) => a.subs.some((s) => s.id === subId), (a) => fn(a, a.subs.find((s) => s.id === subId)));

export const demoAportes = {
  info: async (code) => { const a = read().find((x) => x.code === code) || fail('EXAM_NOT_FOUND'); return { title: a.title, teacher: a.teacher_label, open: a.open, content: a.content }; },
  check: async (code, device) => { const s = read().find((x) => x.code === code)?.subs.find((x) => x.device === device); return s ? { sent: true, name: s.student_name } : { sent: false }; },
  submit: async (code, name, device, answers) => edit((a) => a.code === code, (a) => {
    if (!a.open) fail('EXAM_CLOSED');
    if (a.subs.some((s) => plain(s.student_name) === plain(name))) fail('ALREADY_SENT');
    const s = { id: id(), student_name: name, device, answers, marks: {}, score: null, reviewed: false, created_at: new Date().toISOString() };
    a.subs.push(s); return s.id;
  }),
  mine: async () => read().map(({ subs, content, keys, ...a }) => ({ ...a, grade: content.grade, sent: subs.length })),
  get: async (aporteId) => { const { subs, ...a } = read().find((x) => x.id === aporteId) || fail('EXAM_NOT_FOUND'); return a; },
  async save(aporteId, { title, teacher, content, keys }) {
    if (aporteId) return edit((a) => a.id === aporteId, (a) => { if (a.subs.length) fail('HAS_ANSWERS'); Object.assign(a, { title, teacher_label: teacher, content, keys }); return a.id; });
    const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    const a = { id: id(), code: `DEMO${Array.from({ length: 3 }, () => letters[Math.floor(Math.random() * letters.length)]).join('')}`, title, teacher_label: teacher, open: true, created_at: new Date().toISOString(), content, keys, subs: [] };
    write([a, ...read()]); return a.id;
  },
  remove: async (aporteId) => write(read().filter((a) => a.id !== aporteId)),
  submissions: async (aporteId) => (read().find((a) => a.id === aporteId) || fail('EXAM_NOT_FOUND')).subs,
  setOpen: async (aporteId, open) => edit((a) => a.id === aporteId, (a) => { a.open = open; }),
  grade: async (subId, changes) => editSub(subId, (a, s) => { Object.assign(s, changes); }),
  removeSubmission: async (subId) => editSub(subId, (a, s) => { a.subs.splice(a.subs.indexOf(s), 1); })
};
