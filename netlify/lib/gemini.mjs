// Llamadas a Gemini (Google) con su plan gratuito.
// Documentación: https://ai.google.dev/gemini-api/docs/structured-output
import { GenerationError } from './errors.mjs';

const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions';
// Los dos tienen uso gratis. Cada uno lleva su propio cupo: si se agota el primero, sigue el segundo.
const MODELS = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];

const models = () => [...new Set([process.env.GEMINI_MODEL, ...MODELS].filter(Boolean))];

async function request(model, { system, input, schema, maxTokens }, signal) {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY, 'Api-Revision': '2026-05-20' },
    body: JSON.stringify({
      model,
      system_instruction: system,
      input,
      store: false, // que Google no guarde la conversación en el proyecto
      generation_config: { thinking_level: 'low', max_output_tokens: maxTokens },
      response_format: { type: 'text', mime_type: 'application/json', schema }
    }),
    signal
  });
  const body = await response.json().catch(() => null);
  const data = Array.isArray(body) ? body[0] : body; // los errores llegan dentro de una lista
  return { status: response.status, data, detail: String(data?.error?.message || '') };
}

function readText(data) {
  if (data?.status === 'incomplete') throw new GenerationError('La respuesta quedó incompleta; intenta de nuevo.', 502);
  const text = (data?.steps || [])
    .filter((s) => s.type === 'model_output')
    .flatMap((s) => s.content || [])
    .filter((c) => c.type === 'text')
    .map((c) => c.text)
    .join('');
  if (!text) throw new GenerationError('El modelo no pudo procesar este material.', 422);
  try {
    return JSON.parse(text);
  } catch {
    throw new GenerationError('La IA devolvió un formato inesperado.', 502);
  }
}

export async function askGemini(prompt, budgetMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), budgetMs);
  let last = 0;
  try {
    for (const model of models()) {
      const { status, data, detail } = await request(model, prompt, controller.signal);
      if (status === 200) return readText(data);
      console.error(`[gemini] ${model} → ${status} ${detail.slice(0, 200)}`);
      if (status === 401 || status === 403 || /api key/i.test(detail)) throw new GenerationError('La clave de Gemini no es válida o no tiene permiso.', 500, false);
      last = status;
      // Cupo agotado, modelo saturado o retirado: prueba con el siguiente
      if (status !== 429 && status !== 404 && status < 500) break;
    }
  } catch (error) {
    if (controller.signal.aborted) throw new GenerationError('La IA tardó demasiado en responder.', 504);
    if (error instanceof GenerationError) throw error;
    throw new GenerationError('No se pudo contactar a la IA.', 502);
  } finally {
    clearTimeout(timer);
  }
  if (last === 429) throw new GenerationError('Se llenó el cupo gratis de la IA. Espera un minuto; si sigue igual, vuelve a intentarlo mañana.', 429);
  throw new GenerationError(`Error de la IA (${last}).`, last >= 500 ? 502 : 422);
}
