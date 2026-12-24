// Edición actual de Novedades. Al cambiarla, la tarjeta vuelve a salir una vez para todos.
const EDITION = '2026-12-trofeos';
const SINCE = '2026-12-24'; // las cuentas creadas desde este día ya nacen con todo esto
const key = (userId) => `repaso-go-novedades:${userId}`;

export function newsDue(user) {
  if (user.created_at && user.created_at >= SINCE) return false;
  try { return localStorage.getItem(key(user.id)) !== EDITION; } catch { return false; }
}
export function markNewsSeen(userId) {
  try { localStorage.setItem(key(userId), EDITION); } catch { /* sin almacenamiento la tarjeta no aparece */ }
}
