// Solo los estudiantes con sesión iniciada pueden usar el generador (cada
// llamada consume créditos de la API de Anthropic).
import { createClient } from '@supabase/supabase-js';

// Mismos valores públicos que src/lib/supabaseClient.js.
const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://scoqtzzggwpbmdxpwens.supabase.co';
const SUPABASE_KEY = process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_x6ygd9G3jhTtzFnYsvPH_Q_US1hvNR5';

let supabase;

const tokenOf = (request) => (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');

/** Devuelve el id del usuario dueño del token, o null si no es válido. */
export async function userFromRequest(request) {
  // Solo para desarrollo local (lo activa vite.config.js): permite el modo demo sin sesión.
  if (process.env.ALLOW_ANONYMOUS_GENERATION === '1') return 'local-dev';
  const token = tokenOf(request);
  if (!token) return null;
  supabase ??= createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  const { data, error } = await supabase.auth.getUser(token);
  return error ? null : data.user?.id ?? null;
}

/**
 * Apunta una llamada en el cupo diario de la persona (función use_ai, supabase/5_cuentas.sql).
 * need: cuántas llamadas hará lo que empieza ahora. Devuelve false si ya no le alcanza.
 */
export async function takeAiTurn(request, need = 1) {
  if (process.env.ALLOW_ANONYMOUS_GENERATION === '1') return true;
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/use_ai`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${tokenOf(request)}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_reserve: need })
  });
  if (response.status === 404) { console.warn('[use_ai] Falta ejecutar supabase/5_cuentas.sql'); return true; }
  if (!response.ok) throw new Error(`use_ai respondió ${response.status}`);
  return Number(await response.json()) >= 0;
}
