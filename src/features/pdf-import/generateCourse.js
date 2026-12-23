// Puente entre las diapositivas extraídas y el generador de repasos con IA.
//
// Endpoint  POST /api/generate-course  (netlify/functions/generate-course.mjs)
//   1. { step: 'outline', title, sources }          → { data: { modules, flashcards } }
//   2. { step: 'module', title, module, slides }    → { data: { questions, cases, selects, orders, flashcards } }
// Cada paso es una llamada corta (Netlify corta las funciones a los 60 s); aquí se
// juntan las partes, se mezclan las opciones y se valida la materia antes de guardarla.
import { normalizeCourseData, slugify, validateCourseData } from '../../lib/courseSchema';
import { shuffle } from '../../utils/questions';
import { supabase, supabaseConfigured } from '../../lib/supabaseClient';
import { demoMode } from '../../lib/demo';

export const GENERATE_ENDPOINT = '/api/generate-course';
const MAX_CHARS = 120_000; // texto máximo enviado en el paso del índice
const CONCURRENCY = 2; // el plan gratuito de Gemini admite pocas solicitudes por minuto
const WAITS = [1500, 6000];
const QUOTA_WAITS = [15_000, 35_000]; // cupo por minuto agotado: esperar a que se renueve

export class GeneratorUnavailableError extends Error {
  constructor(message = 'El generador de repasos todavía no está conectado.') {
    super(message);
    this.name = 'GeneratorUnavailableError';
  }
}

class RequestError extends Error {
  constructor(message, retryable, status = 0) {
    super(message);
    this.retryable = retryable;
    this.status = status;
  }
}

// Numera las diapositivas de todos los archivos de forma correlativa (1..N) para que
// la IA pueda referirse a ellas sin ambigüedad, y recorta si el material es enorme.
export function buildPayload(title, sources) {
  const total = sources.reduce((sum, s) => sum + s.slides.reduce((a, sl) => a + sl.text.length, 0), 0);
  const ratio = total > MAX_CHARS ? MAX_CHARS / total : 1;
  let page = 0;
  return {
    title,
    sources: sources.map((s) => ({
      fileName: s.fileName,
      slides: s.slides.map((sl) => ({
        page: ++page,
        text: ratio < 1 ? sl.text.slice(0, Math.max(80, Math.floor(sl.text.length * ratio))) : sl.text
      }))
    }))
  };
}

async function authHeader() {
  if (!supabaseConfigured) return {};
  const { data } = await supabase.auth.getSession();
  return data.session ? { Authorization: `Bearer ${data.session.access_token}` } : {};
}

async function post(body, signal) {
  if (demoMode && import.meta.env.PROD) throw new RequestError('La demo lee tu PDF, pero no crea las lecciones. Crea una cuenta gratis para generarlas.', false);
  let response;
  try {
    response = await fetch(GENERATE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(await authHeader()) },
      body: JSON.stringify(body),
      signal
    });
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw new RequestError('No se pudo contactar al generador. Revisa tu conexión.', true);
  }
  if ([404, 405, 501].includes(response.status)) throw new GeneratorUnavailableError();
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const retryable = data?.retryable ?? (response.status >= 500 || response.status === 429);
    throw new RequestError(data?.error || `El generador respondió con un error (${response.status}).`, retryable, response.status);
  }
  return data?.data;
}

async function withRetry(fn, signal) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      const wait = (error.status === 429 ? QUOTA_WAITS : WAITS)[attempt];
      if (!(error instanceof RequestError) || !error.retryable || !wait || signal?.aborted) throw error;
      await new Promise((r) => setTimeout(r, wait));
      signal?.throwIfAborted();
    }
  }
}

// La IA tiende a poner la respuesta correcta siempre en el mismo lugar: se reordena aquí.
function shuffleChoice(item) {
  if (!Array.isArray(item.o) || !Number.isInteger(item.a) || item.a < 0 || item.a >= item.o.length) return null;
  const order = shuffle(item.o.map((_, i) => i));
  return { ...item, o: order.map((i) => item.o[i]), a: order.indexOf(item.a) };
}

function shuffleMulti(item) {
  if (!Array.isArray(item.o) || !Array.isArray(item.a) || !item.a.length || item.a.some((x) => !Number.isInteger(x) || x < 0 || x >= item.o.length)) return null;
  const order = shuffle(item.o.map((_, i) => i));
  return { ...item, o: order.map((i) => item.o[i]), a: item.a.map((x) => order.indexOf(x)).sort((x, y) => x - y) };
}

function slidesFor(module, index, count, slides) {
  const byPage = new Map(slides.map((s) => [s.page, s]));
  const picked = (module.pages || []).map((p) => byPage.get(p)).filter(Boolean);
  if (picked.length) return picked;
  // Sin páginas válidas: se le asigna el tramo proporcional de diapositivas.
  const size = Math.ceil(slides.length / count);
  return slides.slice(index * size, (index + 1) * size);
}

async function runPool(tasks, limit, onDone) {
  const results = new Array(tasks.length);
  let next = 0;
  async function worker() {
    while (next < tasks.length) {
      const i = next++;
      try {
        results[i] = { ok: true, value: await tasks[i]() };
      } catch (error) {
        if (error?.name === 'AbortError' || error instanceof GeneratorUnavailableError) throw error;
        results[i] = { ok: false, error };
      }
      onDone();
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
}

/**
 * @param {{ title: string, sources: object[], signal?: AbortSignal,
 *           onProgress?: (p: { phase: 'outline'|'modules', done: number, total: number }) => void }} args
 * @returns {Promise<{ data: object, skipped: string[] }>}
 */
export async function generateCourse({ title, sources, signal, onProgress }) {
  const payload = buildPayload(title, sources);
  const slides = payload.sources.flatMap((s) => s.slides);

  onProgress?.({ phase: 'outline', done: 0, total: 1 });
  const outline = await withRetry(() => post({ step: 'outline', title, sources: payload.sources }, signal), signal);
  const outlineModules = (outline?.modules || []).filter((m) => m?.title).slice(0, 10);
  if (!outlineModules.length) throw new Error('La IA no encontró temas en estas diapositivas.');

  let done = 0;
  onProgress?.({ phase: 'modules', done, total: outlineModules.length });
  const results = await runPool(
    outlineModules.map((m, i) => () => withRetry(() => post({
      step: 'module',
      title,
      module: { title: m.title, desc: m.desc, notes: m.notes },
      slides: slidesFor(m, i, outlineModules.length, slides)
    }, signal), signal)),
    CONCURRENCY,
    () => onProgress?.({ phase: 'modules', done: ++done, total: outlineModules.length })
  );

  const raw = { modules: [], questions: [], cases: [], selects: [], orders: [], flashcards: [] };
  const skipped = [];
  const usedIds = new Set();
  // Un reto repetido rompería los IDs estables de pregunta: se descarta.
  const seen = new Set();
  const unique = (item) => {
    const key = `${item.q}|${item.scenario || ''}`.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  };
  outlineModules.forEach((m, i) => {
    const r = results[i];
    const items = r?.ok ? r.value || {} : {};
    const questions = (items.questions || []).map(shuffleChoice).filter(Boolean).filter(unique);
    const cases = (items.cases || []).map(shuffleChoice).filter(Boolean).filter(unique);
    const selects = (items.selects || []).map(shuffleMulti).filter(Boolean).filter(unique);
    const orders = (items.orders || []).filter((o) => Array.isArray(o.items) && o.items.length >= 2).filter(unique);
    if (questions.length + cases.length + selects.length + orders.length < 3) {
      skipped.push(m.title);
      return;
    }
    let id = slugify(m.title, `modulo-${i + 1}`);
    while (usedIds.has(id)) id = `${id}-${i + 1}`;
    usedIds.add(id);
    raw.modules.push({
      id,
      unit: `UNIDAD ${Math.floor(raw.modules.length / 2) + 1}`,
      title: m.title,
      desc: m.desc,
      notes: (m.notes || []).map((n) => [n.concept, n.explanation])
    });
    raw.questions.push(...questions.map((q) => ({ ...q, m: id })));
    raw.cases.push(...cases.map((q) => ({ ...q, m: id })));
    raw.selects.push(...selects.map((q) => ({ ...q, m: id })));
    raw.orders.push(...orders.map((q) => ({ ...q, m: id })));
    raw.flashcards.push(...(items.flashcards || []).map((f) => [f.front, f.back]));
  });
  if (!raw.modules.length) {
    const firstError = results.find((r) => !r.ok)?.error;
    throw new Error(firstError?.message || 'La IA no pudo crear retos con este material.');
  }
  raw.flashcards.unshift(...(outline.flashcards || []).map((f) => [f.front, f.back]));

  const data = normalizeCourseData(raw);
  const errors = validateCourseData(data);
  if (errors.length) throw new Error(`El repaso generado no es válido: ${errors.slice(0, 3).join(' ')}`);
  return { data, skipped };
}

/** Preguntas de opción múltiple para un aporte, sacadas de un PDF. Una sola llamada al generador. */
export async function generateQuestions({ title, grade, slides, signal }) {
  const [{ slides: numbered }] = buildPayload(title, [{ fileName: title, slides }]).sources;
  const ratio = Math.min(1, 40_000 / Math.max(1, numbered.reduce((n, s) => n + s.text.length, 0)));
  const items = await withRetry(() => post({
    step: 'module',
    title,
    module: { title, desc: `Preguntas para una evaluación corta de ${grade || 'la clase'}. Usa palabras que entienda un alumno de ese grado y preguntas breves.`, notes: [] },
    slides: numbered.map((s) => ({ ...s, text: s.text.slice(0, Math.max(80, Math.floor(s.text.length * ratio))) }))
  }, signal), signal);
  const seen = new Set();
  return [...(items?.questions || []), ...(items?.cases || []).map((c) => ({ ...c, q: `${c.scenario} ${c.q}` }))]
    .map(shuffleChoice).filter((x) => x?.q && !seen.has(x.q) && seen.add(x.q)).slice(0, 10)
    .map(({ q, o, a }) => ({ q, o, a }));
}
