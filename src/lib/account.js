import { supabase } from './supabaseClient';

const ERRORS = {
  has_exams: 'Tu cuenta tiene aportes hechos a medida con respuestas de alumnos. Escríbenos para borrarla sin perder esas notas por error.',
  no_session: 'Tu sesión se cerró. Entra otra vez y vuelve a intentarlo.'
};

// Quita de este dispositivo la sesión y todo lo que lleva el id de la persona (progreso, materias, monedero).
export function forgetUser(userId, store = window.localStorage) {
  try { Object.keys(store).filter((k) => k.includes(userId) || /^sb-.+-auth-token/.test(k)).forEach((k) => store.removeItem(k)); } catch { /* sin almacenamiento */ }
}

// Borra la cuenta en Supabase (función delete_my_account, supabase/5_cuentas.sql) y lo guardado aquí.
export async function deleteAccount(userId) {
  let error;
  try { ({ error } = await supabase.rpc('delete_my_account')); } catch (e) { error = e; }
  if (error) {
    const known = Object.keys(ERRORS).find((k) => String(error.message).includes(k));
    throw new Error(known ? ERRORS[known] : 'No se pudo borrar tu cuenta. Revisa tu conexión y vuelve a intentarlo.');
  }
  forgetUser(userId);
}
