// Piezas para escribir una materia. Cada función devuelve un reto listo para QuizEngine.
// En `q`, `b` y `e` se puede usar **negrita**, `código` y $matemáticas$. Las palabras del glosario se enlazan solas.

// Explicación corta. extra: { code, lang, fen, plot, fig, steps, say }
export const T = (t, b, extra) => ({ type: 'teach', t, b, ...extra });
// Una correcta: se escribe SIEMPRE primero, al mostrarla se mezcla.
export const Q = (q, o, e, extra) => ({ q, o: o.map(String), a: 0, e, ...extra });
// ¿Qué muestra este código? El script de validación lo ejecuta y comprueba la respuesta.
export const R = (lang, code, o, e, q = '¿Qué muestra este código?') => ({ q, code, lang, o: o.map(String), a: 0, e, run: true });
// Varias correctas
export const M = (q, right, wrong, e) => ({ type: 'multi', q, o: [...right, ...wrong].map(String), a: right.map((_, i) => i), e });
// Ordenar
export const O = (q, items, e, extra) => ({ type: 'order', q, items, e, ...extra });
// Escribir la respuesta. La primera aceptada es la que se muestra.
export const W = (q, ans, e, extra) => ({ type: 'write', q, ans: [ans].flat().map(String), e, ...extra });
// Completar huecos (___) con fichas
export const G = (q, text, ans, extraTiles, e, extra) => ({ type: 'gap', q, text, ans: [ans].flat(), o: [...[ans].flat(), ...extraTiles], e, ...extra });
// Armar una frase con fichas
export const B = (q, ans, extraTiles, e, extra) => ({ type: 'build', q, ans: ans.split(' '), o: [...ans.split(' '), ...extraTiles], e, ...extra });
// Unir parejas
export const P = (pairs, q = 'Une cada pareja') => ({ type: 'match', q, pairs });
// Escribir código que se ejecuta. check: { out } | { tests: [[expresión, salida]] } | { sql: true } | { dom: [...] }
export const C = (lang, q, start, sol, check, e, extra) => ({ type: 'code', lang, q, start, sol, ...check, e, ...extra });
// Posición de ajedrez. moves: jugadas alternadas (tú, rival, tú…) en formato e2e4
export const X = (q, fen, moves, e, extra) => ({ type: 'chess', q, fen, moves: moves.split(' '), e, ...extra });
// Gráfica interactiva: mover el punto hasta cumplir el objetivo
export const V = (q, plot, e) => ({ type: 'plot', q, plot, e });
// Reto con números nuevos cada vez (ver generators.js)
export const N = (gen, n = 1) => Array.from({ length: n }, (_, i) => ({ type: 'gen', gen, n: i, q: `gen:${gen}:${i}` }));

const COLORS = ['#58cc02', '#1cb0f6', '#ce82ff', '#ff9600', '#ff4b4b', '#2b70c9', '#00cd9c'];

// units: [[id, título, descripción, [[concepto, explicación]…], [[lección, tipo, retos]…]]…]
export function build({ glossary, units, hints }) {
  const questions = [];
  const lesson_defs = {};
  const modules = units.map(([id, title, desc, notes, lessons], u) => {
    lesson_defs[id] = lessons.map(([name, kind, items], l) => {
      const list = items.flat();
      const seq = [];
      let last = null; // la explicación más reciente de esta lección
      list.forEach((raw, i) => {
        if (raw.type === 'teach') {
          last = raw;
          // Como en Coddy: si justo después viene un reto de código, la explicación va en la misma pantalla.
          if (list[i + 1]?.type !== 'code') seq.push(raw);
          return;
        }
        const item = { ...raw, id: `${id}.${l + 1}.${i}`, m: id };
        if (raw.type === 'code' && last) {
          if (list[i - 1] === last) item.lesson = last;
          else item.recall = last;
        }
        questions.push(item);
        seq.push(item.id);
      });
      return { id: `${id}-${l + 1}`, kind, name, seq };
    });
    // Tercera parada de cada unidad: mezcla de todo, sin ayudas.
    lesson_defs[id].push({ id: `${id}-reto`, kind: 'case', name: 'Reto' });
    return { id, unit: `UNIDAD ${u + 1}`, title, color: COLORS[u % COLORS.length], desc, notes };
  });
  const flashcards = Object.entries(glossary).map(([term, g]) => [term.split('|')[0], [g].flat()[0]]);
  return { rich: true, hints, glossary, modules, questions, cases: [], selects: [], orders: [], flashcards, lesson_defs };
}
