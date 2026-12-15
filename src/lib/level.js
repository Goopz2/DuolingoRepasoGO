// Nivel de la materia según su XP. Los primeros niveles llegan rápido y luego cuestan más:
// nivel 2 = 30 XP, nivel 3 = 120, nivel 4 = 270, nivel 5 = 480…
const xpFor = (level) => 30 * (level - 1) ** 2;

export function levelInfo(xp = 0) {
  const safe = Math.max(0, Number(xp) || 0);
  const level = Math.floor(Math.sqrt(safe / 30)) + 1;
  const from = xpFor(level);
  const to = xpFor(level + 1);
  return { level, missing: to - safe, pct: Math.round(((safe - from) / (to - from)) * 100) };
}
