import { createClient } from '@supabase/supabase-js';
import { demoMode } from './demo';

// La URL y la publishable key de Supabase son datos públicos de cliente.
// Las variables VITE_* tienen prioridad; estos valores evitan que Netlify
// quede en blanco si olvidas configurar variables de entorno en el panel.
const FALLBACK_SUPABASE_URL = 'https://scoqtzzggwpbmdxpwens.supabase.co';
const FALLBACK_SUPABASE_KEY = 'sb_publishable_x6ygd9G3jhTtzFnYsvPH_Q_US1hvNR5';

const supabaseUrl = String(import.meta.env.VITE_SUPABASE_URL || FALLBACK_SUPABASE_URL).trim();
const supabaseAnonKey = String(import.meta.env.VITE_SUPABASE_ANON_KEY || FALLBACK_SUPABASE_KEY).trim();

export const supabaseConfigured = !demoMode && /^https:\/\/.+\.supabase\.co$/i.test(supabaseUrl) && supabaseAnonKey.length > 20;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    flowType: 'pkce'
  }
});
