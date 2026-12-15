// Solo los estudiantes con sesión iniciada pueden usar el generador (cada
// llamada consume créditos de la API de Anthropic).
import { createClient } from '@supabase/supabase-js';

// Mismos valores públicos que src/lib/supabaseClient.js.
const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://scoqtzzggwpbmdxpwens.supabase.co';
const SUPABASE_KEY = process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_x6ygd9G3jhTtzFnYsvPH_Q_US1hvNR5';

let supabase;

/** Devuelve el id del usuario dueño del token, o null si no es válido. */
export async function userFromRequest(request) {
  // Solo para desarrollo local (lo activa vite.config.js): permite el modo demo sin sesión.
  if (process.env.ALLOW_ANONYMOUS_GENERATION === '1') return 'local-dev';
  const token = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  supabase ??= createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  const { data, error } = await supabase.auth.getUser(token);
  return error ? null : data.user?.id ?? null;
}
