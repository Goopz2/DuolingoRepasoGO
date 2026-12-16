const DAY = 86400000;
const dayOf = (text) => { const [y, m, d] = String(text || '').split('-').map(Number); return y && m && d ? Date.UTC(y, m - 1, d) / DAY : null; };

// La racha guardada solo sigue viva si estudiaste hoy o ayer.
export function liveStreak(streak, lastDate, now = new Date()) {
  const last = dayOf(lastDate);
  if (!streak || last == null) return 0;
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY - last <= 1 ? streak : 0;
}
