const DAY = 86400000;
const dayOf = (text) => { const [y, m, d] = String(text || '').split('-').map(Number); return y && m && d ? Date.UTC(y, m - 1, d) / DAY : null; };

const todayNumber = (now) => Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY;

// Días completos sin estudiar desde la última vez.
export function missedDays(lastDate, now = new Date()) {
  const last = dayOf(lastDate);
  return last == null ? 0 : Math.max(0, todayNumber(now) - last - 1);
}

// La racha sigue viva si estudiaste hoy o ayer, o si tus protectores cubren los días que faltaste.
export function liveStreak(streak, lastDate, freezes = 0, now = new Date()) {
  const last = dayOf(lastDate);
  if (!streak || last == null) return 0;
  return missedDays(lastDate, now) <= freezes ? streak : 0;
}
