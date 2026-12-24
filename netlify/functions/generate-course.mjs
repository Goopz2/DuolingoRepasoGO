// Netlify Function: POST /api/generate-course
// Convierte el texto de las diapositivas en una materia de Repaso GO usando Gemini o Claude.
//
// Variables de entorno (Netlify → Site settings → Environment variables):
//   GEMINI_API_KEY     plan gratuito de Google (https://aistudio.google.com/apikey).
//   ANTHROPIC_API_KEY  alternativa de pago. Sin ninguna de las dos responde 501 y la app lo explica.
//   AI_PROVIDER        opcional: "claude" para preferirlo aunque haya clave de Gemini.
//   GEMINI_MODEL       opcional (por defecto gemini-4-hydrogen y, sin cupo, gemini-3.5-flash-lite).
//   AI_MODEL, AI_EFFORT  opcionales para Claude (por defecto claude-opus-5-5 y low).
//
// Cuerpo de la solicitud (el navegador hace una llamada por paso):
//   { step: "outline", title, sources: [{ fileName, slides: [{ page, text }] }] }
//   { step: "module",  title, module: { title, desc, notes }, slides: [{ page, text }] }
import { generateModule, generateOutline, provider } from '../lib/courseGenerator.mjs';
import { GenerationError } from '../lib/errors.mjs';
import { takeAiTurn, userFromRequest } from '../lib/auth.mjs';

const MAX_INPUT_CHARS = 150_000;
const COURSE_CALLS = 11; // un esquema y hasta 10 módulos

const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8' }
});

// Cada persona tiene un cupo diario, para que nadie gaste la IA de todos.
const OUT_OF_TURNS = 'Llegaste al límite de hoy para crear con IA. Mañana puedes seguir.';

const validSlides = (slides) => Array.isArray(slides) && slides.every((s) => Number.isInteger(s?.page) && typeof s?.text === 'string');

export default async (request) => {
  if (request.method !== 'POST') return json(405, { error: 'Usa POST.' });
  if (!provider()) return json(501, { error: 'El generador de repasos todavía no está conectado.' });

  const userId = await userFromRequest(request).catch(() => null);
  if (!userId) return json(401, { error: 'Inicia sesión para crear repasos.' });

  const raw = await request.text();
  if (raw.length > MAX_INPUT_CHARS * 1.5) return json(413, { error: 'El material es demasiado largo para una sola materia.' });
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: 'JSON inválido.' });
  }
  const title = String(body?.title || '').trim().slice(0, 80);
  if (!title) return json(400, { error: 'Falta el nombre de la materia.' });

  try {
    if (body.step === 'outline') {
      const sources = Array.isArray(body.sources) ? body.sources.filter((s) => validSlides(s?.slides)) : [];
      if (!sources.some((s) => s.slides.length)) return json(400, { error: 'No llegaron diapositivas con texto.' });
      if (!await takeAiTurn(request, COURSE_CALLS)) return json(429, { error: OUT_OF_TURNS, retryable: false });
      return json(200, { data: await generateOutline({ title, sources }) });
    }
    if (body.step === 'module') {
      if (!body.module?.title || !validSlides(body.slides)) return json(400, { error: 'Faltan el módulo o sus diapositivas.' });
      if (!await takeAiTurn(request)) return json(429, { error: OUT_OF_TURNS, retryable: false });
      return json(200, { data: await generateModule({ title, module: body.module, slides: body.slides }) });
    }
    return json(400, { error: 'Paso desconocido.' });
  } catch (error) {
    if (error instanceof GenerationError) return json(error.status, { error: error.message, retryable: error.retryable });
    console.error('[generate-course]', error);
    return json(500, { error: 'No se pudo generar el repaso.', retryable: true });
  }
};
