// Netlify Function: POST /api/generate-course
// Convierte el texto de las diapositivas en una materia de Repaso GO usando Claude.
//
// Variables de entorno (Netlify → Site settings → Environment variables):
//   ANTHROPIC_API_KEY  obligatoria. Sin ella responde 501 y la app lo explica.
//   AI_MODEL           opcional (por defecto claude-opus-5-5).
//   AI_EFFORT          opcional: low | medium | high (por defecto low, para no pasar de 60 s).
//
// Cuerpo de la solicitud (el navegador hace una llamada por paso):
//   { step: "outline", title, sources: [{ fileName, slides: [{ page, text }] }] }
//   { step: "module",  title, module: { title, desc, notes }, slides: [{ page, text }] }
import Anthropic from '@anthropic-ai/sdk';
import { GenerationError, generateModule, generateOutline } from '../lib/courseGenerator.mjs';
import { userFromRequest } from '../lib/auth.mjs';

const MAX_INPUT_CHARS = 150_000;

const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8' }
});

const validSlides = (slides) => Array.isArray(slides) && slides.every((s) => Number.isInteger(s?.page) && typeof s?.text === 'string');

let client;

export default async (request) => {
  if (request.method !== 'POST') return json(405, { error: 'Usa POST.' });
  if (!process.env.ANTHROPIC_API_KEY) return json(501, { error: 'El generador de repasos todavía no está conectado.' });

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

  // Un solo reintento aquí: el navegador también reintenta, y cada llamada debe caber en 60 s.
  client ??= new Anthropic({ maxRetries: 1 });
  try {
    if (body.step === 'outline') {
      const sources = Array.isArray(body.sources) ? body.sources.filter((s) => validSlides(s?.slides)) : [];
      if (!sources.some((s) => s.slides.length)) return json(400, { error: 'No llegaron diapositivas con texto.' });
      return json(200, { data: await generateOutline(client, { title, sources }) });
    }
    if (body.step === 'module') {
      if (!body.module?.title || !validSlides(body.slides)) return json(400, { error: 'Faltan el módulo o sus diapositivas.' });
      return json(200, { data: await generateModule(client, { title, module: body.module, slides: body.slides }) });
    }
    return json(400, { error: 'Paso desconocido.' });
  } catch (error) {
    if (error instanceof GenerationError) return json(error.status, { error: error.message, retryable: error.status >= 500 || error.status === 429 });
    console.error('[generate-course]', error);
    return json(500, { error: 'No se pudo generar el repaso.', retryable: true });
  }
};
