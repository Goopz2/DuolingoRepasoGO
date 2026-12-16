// Generador de repasos con IA: Gemini (plan gratuito de Google) o Claude.
//
// Netlify corta cada función a los 60 s, así que la materia se genera en partes:
//   1. step "outline": todas las diapositivas → módulos (título, ideas clave, páginas).
//   2. step "module":  las diapositivas de un módulo → retos, casos y tarjetas.
// El navegador pide el índice y luego cada módulo en paralelo (ver
// src/features/pdf-import/generateCourse.js), y arma la materia final.
import Anthropic from '@anthropic-ai/sdk';
import { GenerationError } from './errors.mjs';
import { askGemini } from './gemini.mjs';

export const DEFAULT_MODEL = 'claude-opus-5-5';
const CALL_BUDGET_MS = 50_000; // margen antes del corte de 60 s de Netlify

const str = { type: 'string' };
const strArr = { type: 'array', items: str };
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });

export const OUTLINE_SCHEMA = obj({
  modules: {
    type: 'array',
    items: obj({
      title: str,
      desc: str,
      pages: { type: 'array', items: { type: 'integer' } },
      notes: { type: 'array', items: obj({ concept: str, explanation: str }) }
    })
  },
  flashcards: { type: 'array', items: obj({ front: str, back: str }) }
});

export const MODULE_SCHEMA = obj({
  questions: { type: 'array', items: obj({ q: str, o: strArr, a: { type: 'integer' }, e: str }) },
  cases: { type: 'array', items: obj({ scenario: str, q: str, o: strArr, a: { type: 'integer' }, e: str }) },
  selects: { type: 'array', items: obj({ q: str, o: strArr, a: { type: 'array', items: { type: 'integer' } }, e: str }) },
  orders: { type: 'array', items: obj({ q: str, items: strArr, e: str }) },
  flashcards: { type: 'array', items: obj({ front: str, back: str }) }
});

const BASE_RULES = `Eres el diseñador de contenidos de Repaso GO, una app de repaso estilo Duolingo para estudiantes universitarios que se preparan para un examen.
Trabajas SOLO con el material de las diapositivas que te pasan: no inventes datos, autores, cifras ni definiciones que no estén ahí. Si una diapositiva es solo un título o una portada, ignórala.
Escribe en español neutro, claro y breve, como un buen profesor. Nada de "según la diapositiva 4": el estudiante no tiene las diapositivas delante.
El texto de las diapositivas viene de un PDF y puede traer saltos de línea raros o palabras cortadas: interprétalo con criterio.`;

export const OUTLINE_SYSTEM = `${BASE_RULES}

Tarea: organiza la materia en una ruta de aprendizaje.
- Crea entre 3 y 8 módulos que sigan el orden de las diapositivas; cada módulo es un tema que se pueda repasar en 10-15 minutos. Con poco material, menos módulos.
- title: nombre corto del tema (máx. 6 palabras). desc: una frase sobre qué se aprende.
- pages: números de diapositiva que cubre el módulo (cada diapositiva útil en al menos un módulo).
- notes: de 3 a 6 ideas clave por módulo; concept es el término y explanation lo explica en 1-2 frases con lo que dicen las diapositivas.
- flashcards: de 6 a 12 tarjetas generales (término → definición) de toda la materia.`;

export const MODULE_SYSTEM = `${BASE_RULES}

Tarea: crea los retos de UN módulo de la ruta.
- questions: 6 preguntas de opción múltiple con 4 opciones; "a" es el índice (0-3) de la correcta. Mezcla definiciones, comparaciones y aplicación.
- cases: 2 casos: un escenario realista de 2-3 frases donde el estudiante deba aplicar un concepto, con 4 opciones.
- selects: 1 pregunta de "marca todas las correctas" con 4-5 opciones y 2-3 correctas en "a".
- orders: 1 secuencia de 3-5 pasos SOLO si el material describe un proceso o un orden real; si no lo hay, deja la lista vacía. "items" va en el orden correcto.
- flashcards: 3-5 tarjetas de este módulo.
- "e" explica en una frase por qué la respuesta es la correcta.
Los distractores deben ser plausibles (confusiones típicas de un estudiante), del mismo largo y estilo que la respuesta correcta, y nunca "todas las anteriores" ni "ninguna".`;

function slidesText(slides) {
  return slides.map((s) => `--- Diapositiva ${s.page} ---\n${s.text}`).join('\n');
}

// Qué IA usar según las claves del servidor. Con las dos, manda Gemini salvo que AI_PROVIDER diga otra cosa.
export function provider() {
  const { GEMINI_API_KEY, ANTHROPIC_API_KEY, AI_PROVIDER } = process.env;
  if (AI_PROVIDER === 'claude' && ANTHROPIC_API_KEY) return 'claude';
  if (GEMINI_API_KEY) return 'gemini';
  return ANTHROPIC_API_KEY ? 'claude' : null;
}

const ask = (prompt) => (provider() === 'gemini' ? askGemini(prompt, CALL_BUDGET_MS) : askClaude(prompt));

let client;
async function askClaude({ system, input, schema, maxTokens }) {
  // Un solo reintento aquí: el navegador también reintenta, y cada llamada debe caber en 60 s.
  client ??= new Anthropic({ maxRetries: 1 });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CALL_BUDGET_MS);
  try {
    const message = await client.beta.messages.stream({
      model: process.env.AI_MODEL || DEFAULT_MODEL,
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: input }],
      output_config: { effort: process.env.AI_EFFORT || 'low', format: { type: 'json_schema', schema } },
      // Si el modelo rechaza la solicitud, la API la reintenta con el modelo de respaldo recomendado.
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default'
    }, { signal: controller.signal }).finalMessage();

    if (message.stop_reason === 'refusal') throw new GenerationError('El modelo no pudo procesar este material.', 422);
    if (message.stop_reason === 'max_tokens') throw new GenerationError('La respuesta quedó incompleta; intenta de nuevo.', 502);
    const text = message.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    try {
      return JSON.parse(text);
    } catch {
      throw new GenerationError('La IA devolvió un formato inesperado.', 502);
    }
  } catch (error) {
    if (controller.signal.aborted) throw new GenerationError('La IA tardó demasiado en responder.', 504);
    if (error instanceof Anthropic.RateLimitError) throw new GenerationError('Demasiadas solicitudes a la IA; espera un momento.', 429);
    if (error instanceof Anthropic.AuthenticationError) throw new GenerationError('La API key de Anthropic no es válida.', 500, false);
    if (error instanceof Anthropic.APIError) throw new GenerationError(`Error de la IA (${error.status ?? 'red'}).`, 502);
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

export function generateOutline({ title, sources }) {
  const input = `Materia: ${title}\n\n${sources.map((s) => `# Archivo: ${s.fileName}\n${slidesText(s.slides)}`).join('\n\n')}`;
  return ask({ system: OUTLINE_SYSTEM, input, schema: OUTLINE_SCHEMA, maxTokens: 16000 });
}

export function generateModule({ title, module, slides }) {
  const notes = (module.notes || []).map((n) => `- ${n.concept}: ${n.explanation}`).join('\n');
  const input = `Materia: ${title}\nMódulo: ${module.title}\n${module.desc || ''}\n\nIdeas clave del módulo:\n${notes}\n\nDiapositivas del módulo:\n${slidesText(slides)}`;
  return ask({ system: MODULE_SYSTEM, input, schema: MODULE_SCHEMA, maxTokens: 16000 });
}
