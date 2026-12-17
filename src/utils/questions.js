export function shuffle(a) {
  const out = [...(a || [])];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function isTrueFalse(item) {
  return item?.o?.length === 2 && item.o[0] === 'Verdadero' && item.o[1] === 'Falso';
}

const PINNED_LAST = /\b(todas|ninguna)\b.*\banteriores\b/i;

// Orden aleatorio para mostrar las opciones: devuelve los índices originales.
// «Verdadero / Falso» conserva su orden y «Todas las anteriores» se queda al final.
export function optionOrder(options) {
  const indexes = (options || []).map((_, i) => i);
  if (isTrueFalse({ o: options })) return indexes;
  const pinned = indexes.filter((i) => PINNED_LAST.test(options[i]));
  return [...shuffle(indexes.filter((i) => !pinned.includes(i))), ...pinned];
}

// Copia de la pregunta con las opciones mezcladas. Sirve solo para mostrarla:
// el ID estable (errores guardados) se calcula siempre con la pregunta original.
export function withShuffledOptions(item) {
  if (!Array.isArray(item?.o)) return item;
  const order = optionOrder(item.o);
  if (item.type && !['multi', 'case'].includes(item.type)) return item;
  const a = Array.isArray(item.a) ? item.a.map((x) => order.indexOf(x)).sort((x, y) => x - y) : order.indexOf(item.a);
  return { ...item, o: order.map((i) => item.o[i]), a };
}

export function allItems(data) {
  return [...(data.questions || []), ...(data.cases || []), ...(data.orders || []), ...(data.selects || [])];
}

function hashText(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

export function questionId(_data, q) {
  if (q?.id != null) return String(q.id);
  return `q_${hashText(`${q?.m || ''}|${q?.type || 'mcq'}|${q?.q || ''}|${q?.scenario || ''}|${JSON.stringify(q?.o || q?.items || [])}`)}`;
}

export function itemByQuestionId(data, id) {
  const items = allItems(data);
  // Compatibilidad con errores guardados por las versiones antiguas, que usaban índices numéricos.
  if (Number.isInteger(id)) return items[id] || null;
  return items.find((item) => questionId(data, item) === String(id)) || null;
}

export function moduleTitle(data, id) {
  return data.modules.find((m) => m.id === id)?.title || id;
}

export function lessonItems(data, moduleId, kind, count = 8) {
  const recall = (data.questions || []).filter((q) => q.m === moduleId);
  const cases = (data.cases || []).filter((q) => q.m === moduleId);
  const orders = (data.orders || []).filter((q) => q.m === moduleId);
  const multi = (data.selects || []).filter((q) => q.m === moduleId);
  // Materias interactivas: todo está en `questions`; el reto final mezcla la unidad completa.
  if (data.rich && kind === 'case') return shuffle(recall).slice(0, Math.min(count + 2, recall.length));
  let pool = kind === 'case' ? [...cases, ...recall.slice(0, 3)] : kind === 'practice' ? [...recall, ...orders, ...multi] : recall;
  if (pool.length < count) pool = [...pool, ...recall, ...cases, ...orders, ...multi];
  // Evita que el mismo objeto aparezca dos veces en una sesión por el relleno anterior.
  pool = [...new Set(pool)];
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}
