// Esquema único de una materia de Repaso GO.
// Lo usan las materias incluidas, el script `npm run validate:data` y las
// materias generadas a partir de PDF (lo que devuelva la IA pasa por aquí).
//
// CourseData = {
//   modules:   [{ id, unit, title, color, desc, notes: [[concepto, explicación], ...] }],
//   questions: [{ m, q, o: [opciones], a: índiceCorrecto, e: explicación }],          // una respuesta
//   cases:     [{ m, type: 'case', scenario, q, o, a, e }],                           // caso aplicado
//   selects:   [{ m, type: 'multi', q, o, a: [índices], e }],                         // varias correctas
//   orders:    [{ m, type: 'order', q, items: [pasos en orden correcto], e }],        // ordenar
//   flashcards:[[frente, reverso], ...],
//   lesson_defs: { [moduleId]: [{ id, kind: 'learn'|'practice'|'case', name }] }
// }
import { isInteractive } from './answers.js';
import { allItems, questionId } from '../utils/questions.js';

export const MODULE_COLORS = ['#58cc02', '#1cb0f6', '#ce82ff', '#ff9600', '#ff4b4b', '#2b70c9', '#ffc800', '#00cd9c'];
const LESSON_KINDS = [['learn', 'Conceptos'], ['practice', 'Práctica'], ['case', 'Casos']];

export function slugify(value, fallback = 'item') {
  const slug = String(value || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return slug || fallback;
}

const asArray = (v) => (Array.isArray(v) ? v : []);
const asText = (v) => String(v ?? '').trim();

// Completa valores por defecto para que datos "casi correctos" (p. ej. de la IA) sean utilizables.
export function normalizeCourseData(raw = {}) {
  const used = new Set();
  const modules = asArray(raw.modules).map((m, i) => {
    let id = slugify(m.id || m.title, `modulo-${i + 1}`);
    while (used.has(id)) id = `${id}-${i + 1}`;
    used.add(id);
    return {
      id,
      unit: asText(m.unit) || `UNIDAD ${Math.floor(i / 2) + 1}`,
      title: asText(m.title) || `Módulo ${i + 1}`,
      color: /^#[0-9a-f]{6}$/i.test(m.color || '') ? m.color : MODULE_COLORS[i % MODULE_COLORS.length],
      desc: asText(m.desc),
      notes: asArray(m.notes).filter((n) => Array.isArray(n) && n[0] && n[1]).map(([a, b]) => [asText(a), asText(b)])
    };
  });
  const remap = new Map(asArray(raw.modules).map((m, i) => [m.id ?? m.title, modules[i]?.id]));
  const fixM = (item) => ({ ...item, m: remap.get(item.m) || item.m });

  const lessonDefs = {};
  for (const [i, m] of modules.entries()) {
    const originalId = asArray(raw.modules)[i]?.id;
    const given = asArray(raw.lesson_defs?.[m.id] || raw.lesson_defs?.[originalId]);
    lessonDefs[m.id] = given.length
      ? given.map((l, i) => ({ id: l.id || `${m.id}-${l.kind || 'learn'}-${i}`, kind: l.kind || 'learn', name: l.name || 'Lección', ...(Array.isArray(l.seq) ? { seq: l.seq } : {}) }))
      : LESSON_KINDS.map(([kind, name]) => ({ id: `${m.id}-${kind}`, kind, name }));
  }

  return {
    ...(raw.rich ? { rich: true, hints: raw.hints } : {}),
    ...(raw.glossary && typeof raw.glossary === 'object' ? { glossary: raw.glossary } : {}),
    modules,
    questions: asArray(raw.questions).map(fixM),
    cases: asArray(raw.cases).map((c) => ({ type: 'case', ...fixM(c) })),
    selects: asArray(raw.selects).map((c) => ({ type: 'multi', ...fixM(c) })),
    orders: asArray(raw.orders).map((c) => ({ type: 'order', ...fixM(c) })),
    flashcards: asArray(raw.flashcards).filter((f) => Array.isArray(f) && f[0] && f[1]),
    lesson_defs: lessonDefs
  };
}

// Devuelve una lista de errores legibles. Lista vacía = la materia es válida.
export function validateCourseData(data) {
  const errors = [];
  if (!data || !Array.isArray(data.modules) || !data.modules.length) return ['La materia no tiene módulos.'];
  const moduleIds = new Set(data.modules.map((m) => m.id));
  if (moduleIds.size !== data.modules.length) errors.push('Hay IDs de módulo duplicados.');

  const lessonIds = [];
  for (const module of data.modules) {
    const lessons = data.lesson_defs?.[module.id];
    if (!Array.isArray(lessons) || lessons.length === 0) errors.push(`El módulo ${module.id} no tiene lecciones.`);
    for (const lesson of lessons || []) lessonIds.push(lesson.id);
  }
  if (new Set(lessonIds).size !== lessonIds.length) errors.push('Hay IDs de lección duplicados.');

  for (const listName of ['questions', 'cases', 'orders', 'selects']) {
    for (const [index, item] of (data[listName] || []).entries()) {
      const where = `${listName}[${index}]`;
      if (!moduleIds.has(item.m)) errors.push(`${where} apunta a un módulo inexistente (${item.m}).`);
      if (!item.q) errors.push(`${where} no tiene pregunta.`);
      if (isInteractive(item) || (listName === 'questions' && ['multi', 'order'].includes(item.type))) continue;
      if ((listName === 'questions' || listName === 'cases') && (!Array.isArray(item.o) || !Number.isInteger(item.a) || item.a < 0 || item.a >= item.o.length)) {
        errors.push(`${where} tiene una respuesta fuera de rango.`);
      }
      if (listName === 'selects' && (!Array.isArray(item.o) || !Array.isArray(item.a) || item.a.some((x) => !Number.isInteger(x) || x < 0 || x >= item.o.length))) {
        errors.push(`${where} tiene respuestas múltiples inválidas.`);
      }
      if (listName === 'orders' && (!Array.isArray(item.items) || item.items.length < 2)) errors.push(`${where} no tiene suficientes pasos.`);
    }
  }

  const ids = allItems(data).map((item) => questionId(data, item));
  if (new Set(ids).size !== ids.length) errors.push('Hay IDs estables de preguntas duplicados.');
  if (ids.length === 0) errors.push('La materia no tiene retos.');
  return errors;
}

export function countLessons(data) {
  return Object.values(data.lesson_defs || {}).reduce((sum, list) => sum + list.length, 0);
}
