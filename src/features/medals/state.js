// won: reclamada. ready: ya alcanzó el nivel y falta reclamarla. progress: 0 a 1 hacia ese nivel.
export function medalState(badge, wallet, info) {
  const won = wallet.levels.includes(badge.level);
  const ready = !won && info.level >= badge.level;
  const progress = won || ready ? 1 : Math.min(0.97, (info.level - 1 + info.pct / 100) / (badge.level - 1));
  return { won, ready, progress };
}
