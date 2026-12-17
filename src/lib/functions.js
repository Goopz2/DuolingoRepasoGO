// Funciones para las gráficas. Van por nombre para que la materia siga siendo solo datos.
export const FUNCTIONS = {
  parabola: (x) => x * x / 2 - 2,
  valle: (x) => (x - 1) ** 2 - 3,
  cerro: (x) => 3 - (x - 2) ** 2 / 2,
  cubica: (x) => x ** 3 / 3 - x,
  recta: (x) => 2 * x - 1,
  seno: (x) => 2 * Math.sin(x),
  exp: (x) => 2 ** x - 2,
  hueco: (x) => x + 1,
  linea: (x) => x
};
export const slopeAt = (f, x) => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4;
export const areaUnder = (f, a, b) => { const n = 400; const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i += 1) s += f(a + (i + 0.5) * h) * h; return s; };
