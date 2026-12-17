// Repaso espaciado: cada reto vuelve justo antes de que se olvide.
// Se guarda en progress.seen._srs como { idReto: [caja, díaQueToca] }.
const STEPS = [1, 3, 7, 16, 35];
export const dayOf = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);

export function schedule(seen, id, ok, now = dayOf()) {
  const srs = seen?._srs || {};
  const [box, due] = srs[id] || [-1, 0];
  // Acertar otra vez el mismo día no adelanta la fecha: solo cuenta recordar después de un descanso.
  const next = !ok ? 0 : box < 0 ? 0 : due > now ? box : Math.min(box + 1, STEPS.length - 1);
  return { ...seen, _srs: { ...srs, [id]: [next, ok && box >= 0 && due > now ? due : now + STEPS[next]] } };
}
export const dueIds = (seen, now = dayOf()) => Object.entries(seen?._srs || {}).filter(([, [, due]]) => due <= now).sort((a, b) => a[1][1] - b[1][1]).map(([id]) => id);
