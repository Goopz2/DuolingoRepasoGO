// Limpia y comprueba una pregunta escrita por el profesor. Devuelve { item } o { error }.
export function checkItem(list, raw) {
  const text = (v) => String(v ?? '').trim();
  const order = list === 'orders';
  const key = order ? 'items' : 'o';
  const kept = raw[key].map((v, i) => [text(v), i]).filter(([v]) => v);
  const item = { ...raw, q: text(raw.q), e: text(raw.e), [key]: kept.map(([v]) => v) };
  if (list === 'cases') item.scenario = text(raw.scenario);
  if (!item.q) return { error: 'Escribe la pregunta.' };
  if (list === 'cases' && !item.scenario) return { error: 'Escribe la situación del caso.' };
  if (kept.length < 2) return { error: order ? 'Escribe al menos 2 pasos.' : 'Escribe al menos 2 opciones.' };
  if (new Set(item[key].map((v) => v.toLowerCase())).size !== kept.length) return { error: 'Hay textos repetidos. Cada uno debe ser distinto.' };
  if (order) return { item };
  // Al quitar opciones vacías cambian las posiciones de las respuestas correctas.
  const moved = new Map(kept.map(([, old], i) => [old, i]));
  const right = [raw.a].flat().map((i) => moved.get(i));
  if (!right.length || right.includes(undefined)) return { error: 'Marca como correcta una opción que tenga texto.' };
  item.a = list === 'selects' ? right.sort((a, b) => a - b) : right[0];
  return { item };
}
