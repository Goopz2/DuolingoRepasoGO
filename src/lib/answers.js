// Reglas para calificar cada tipo de reto. Sin React, para poder probarlas con Node.
export const SELF_GRADED = ['code', 'chess', 'match']; // se califican solos al completarse
export const INTERACTIVE = ['write', 'gap', 'build', 'match', 'code', 'chess', 'plot', 'gen'];
export const isInteractive = (item) => INTERACTIVE.includes(item?.type);

// Ignora mayúsculas, espacios repetidos, comas decimales y signos finales.
export const tidy = (v) => String(v ?? '').trim().toLowerCase().replace(/[’`]/g, "'").replace(/[−–]/g, '-').replace(/\s+/g, ' ').replace(/[.!?¡¿]+$/g, '').replace(/^[¡¿]+/, '').replace(/(\d),(\d)/g, '$1.$2');
const bare = (v) => tidy(v).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s*([=+\-*/^(),;:<>])\s*/g, '$1');
export function number(v) {
  const t = tidy(v).replace(/\s/g, '');
  const f = t.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (f) return Number(f[2]) ? Number(f[1]) / Number(f[2]) : null;
  return /^-?\d*\.?\d+$/.test(t) ? Number(t) : null;
}
export function sameAnswer(given, accepted) {
  return accepted.some((x) => {
    const [a, b] = [number(given), number(x)];
    if (a != null && b != null) return Math.abs(a - b) < 0.011 && (Math.abs(a - b) < 1e-9 || !Number.isInteger(b));
    return bare(given) === bare(x);
  });
}

export function isReady(item, v) {
  if (!item || v == null) return false;
  if (item.type === 'order') return v.length === item.items.length;
  if (item.type === 'multi') return v.length > 0;
  if (item.type === 'gap') return v.length === item.ans.length;
  if (item.type === 'build') return v.length > 0;
  if (item.type === 'write') return String(v).trim() !== '';
  return true;
}
// Fichas: `v` guarda posiciones; se comparan los textos porque puede haber fichas repetidas.
export function grade(item, v) {
  if (!isReady(item, v)) return false;
  switch (item.type) {
    case 'order': return item.items.every((x, i) => item.items[v[i]] === x);
    case 'multi': return [...v].sort((a, b) => a - b).join() === [...item.a].sort((a, b) => a - b).join();
    case 'gap':
      if (item.either) return [...item.ans].sort().join() === v.map((i) => item.o[i]).sort().join(); // da igual el orden
      return item.ans.every((x, i) => item.o[v[i]] === x);
    case 'build': return [item.ans.join(' '), ...(item.alt || [])].some((x) => tidy(x) === tidy(v.map((i) => item.o[i]).join(' ')));
    case 'write': return sameAnswer(v, item.ans);
    case 'plot': return Math.abs(v - item.plot.goal) <= (item.plot.tol ?? 0.11);
    default: return v === item.a;
  }
}

export function answerText(item) {
  if (item.items) return item.items.join(' → ');
  switch (item.type) {
    case 'write': return item.ans[0];
    case 'gap': return item.ans.join(', ');
    case 'build': return item.ans.join(' ');
    case 'match': return item.pairs.map(([a, b]) => `${a} = ${b}`).join(' · ');
    case 'code': return item.sol;
    case 'chess': return item.san || item.moves.filter((_, i) => i % 2 === 0).join(', ');
    case 'plot': return `${item.plot.label || 'x'} = ${item.plot.goal}`;
    case 'gen': return 'Cambia en cada intento';
    default: return Array.isArray(item.a) ? item.a.map((i) => item.o[i]).join(' · ') : item.o?.[item.a] ?? '';
  }
}
