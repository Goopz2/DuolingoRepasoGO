// Retos con números al azar: se aprende el método, no la respuesta.
const int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a, b) => { let n = 0; while (!n) n = int(a, b); return n; };
const pick = (list) => list[int(0, list.length - 1)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (a, b) => { const g = gcd(a, b) * (b < 0 ? -1 : 1); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; };
const sg = (n) => (n < 0 ? `− ${-n}` : `+ ${n}`); // «+ 3», «− 3»
const co = (n, v = 'x') => (n === 1 ? v : n === -1 ? `−${v}` : `${n}${v}`.replace('-', '−')); // «3x», «−x»
const m = (n) => String(n).replace('-', '−');
const write = (q, ans, e, hint) => ({ type: 'write', q, ans: [String(ans)], e, hint: hint || 'Escribe un número', numeric: true });
const choice = (q, right, wrong, e) => ({ q, o: [right, ...[...new Set(wrong)].filter((x) => x !== right).slice(0, 3)], a: 0, e });

export const generators = {
  signos() {
    const a = nz(-12, 12); const b = nz(-12, 12);
    return Math.random() < 0.5
      ? write(`Calcula: $${m(a)} − (${m(b)})$`, a - b, `Restar ${m(b)} es sumar su opuesto: $${m(a)} ${sg(-b)} = ${m(a - b)}$.`)
      : write(`Calcula: $(${m(a)}) · (${m(b)})$`, a * b, `Signos ${a * b > 0 ? 'iguales dan positivo' : 'distintos dan negativo'}: $${m(a * b)}$.`);
  },
  jerarquia() {
    const [a, b, c] = [int(2, 15), int(2, 9), int(2, 9)];
    return write(`Calcula: $${a} + ${b} · ${c}$`, a + b * c, `Primero la multiplicación: $${b} · ${c} = ${b * c}$. Luego $${a} + ${b * c} = ${a + b * c}$.`);
  },
  fracciones() {
    const [b, d] = [int(2, 6), int(2, 6)]; const a = int(1, b - 1); const c = int(1, d - 1);
    return write(`Suma: $frac(${a})(${b}) + frac(${c})(${d})$`, frac(a * d + c * b, b * d), `Denominador común ${b * d}: $frac(${a * d})(${b * d}) + frac(${c * b})(${b * d}) = frac(${a * d + c * b})(${b * d})$, que es ${frac(a * d + c * b, b * d)}.`, 'Escribe la fracción así: 3/4');
  },
  porcentaje() {
    const p = pick([5, 10, 15, 20, 25, 30, 40, 50, 75]); const n = int(2, 20) * 20;
    return write(`¿Cuánto es el ${p}% de ${n}?`, (p * n) / 100, `$${n} · frac(${p})(100) = ${(p * n) / 100}$.`);
  },
  potencias() {
    const a = pick(['x', 'a', 'y']); const [n, k] = [int(2, 7), int(2, 5)];
    return Math.random() < 0.5
      ? choice(`Simplifica: $${a}^${n} · ${a}^${k}$`, `$${a}^{${n + k}}$`, [`$${a}^{${n * k}}$`, `$2${a}^{${n + k}}$`, `$${a}^{${Math.abs(n - k) + 1}}$`, `$${a}^{${n * k + 1}}$`], `Misma base multiplicando: los exponentes se suman, $${n} + ${k} = ${n + k}$.`)
      : choice(`Simplifica: $(${a}^${n})^${k}$`, `$${a}^{${n * k}}$`, [`$${a}^{${n + k}}$`, `$${k}${a}^{${n}}$`, `$${a}^{${n * k + k}}$`, `$${a}^{${n * k - 1}}$`], `Potencia de una potencia: los exponentes se multiplican, $${n} · ${k} = ${n * k}$.`);
  },
  lineal() {
    const x = nz(-9, 9); const a = int(2, 9); const b = nz(-15, 15);
    return write(`Resuelve: $${co(a)} ${sg(b)} = ${m(a * x + b)}$`, x, `Pasa el ${m(b)}: $${co(a)} = ${m(a * x)}$. Divide para ${a}: $x = ${m(x)}$.`, 'Escribe solo el valor de x');
  },
  lineal2() {
    const x = nz(-8, 8); const a = int(4, 9); const c = int(2, a - 1); const b = nz(-12, 12); const d = a * x + b - c * x;
    return write(`Resuelve: $${co(a)} ${sg(b)} = ${co(c)} ${sg(d || 0)}$`, x, `Junta las x a un lado: $${co(a - c)} = ${m(d - b)}$, entonces $x = ${m(x)}$.`, 'Escribe solo el valor de x');
  },
  raices() {
    const r = nz(-7, 7); let s = nz(-7, 7); if (s === -r) s += s > 0 ? 1 : -1; if (!s) s = r;
    const [b, c] = [-(r + s), r * s];
    return write(`Una solución de $x^2 ${sg(b).replace(/^([+−]) 1$/, '$1 ')}x ${sg(c)} = 0$ es $x = ${m(r)}$. ¿Cuál es la otra?`, s, `Factorizada queda $(x ${sg(-r)})(x ${sg(-s)}) = 0$. Comprueba: las soluciones multiplicadas dan ${m(c)}.`);
  },
  evaluar() {
    const x = nz(-4, 4); const [a, b, c] = [int(1, 3), nz(-5, 5), nz(-9, 9)];
    return write(`Si $f(x) = ${co(a, 'x^2')} ${sg(b).replace(/^([+−]) 1$/, '$1 ')}x ${sg(c)}$, ¿cuánto vale $f(${m(x)})$?`, a * x * x + b * x + c, `Cambia cada x por ${m(x)}: $${a * x * x} ${sg(b * x)} ${sg(c)} = ${m(a * x * x + b * x + c)}$.`);
  },
  pendiente() {
    const [x1, y1, k, w] = [int(-4, 4), int(-5, 5), nz(-4, 4), int(1, 4)];
    return write(`¿Cuál es la pendiente de la recta que pasa por $(${m(x1)}, ${m(y1)})$ y $(${m(x1 + w)}, ${m(y1 + k * w)})$?`, k, `Sube ${m(k * w)} mientras avanza ${w}: $frac(${m(k * w)})(${w}) = ${m(k)}$.`);
  },
  logaritmo() {
    const b = pick([2, 3, 5, 10]); const n = int(1, b === 2 ? 7 : b === 3 ? 4 : 3);
    return write(`Calcula: $log_{${b}}(${b ** n})$`, n, `¿A qué potencia elevas ${b} para obtener ${b ** n}? $${b}^{${n}} = ${b ** n}$.`);
  },
  limite() {
    const a = nz(-4, 5); const [b, c] = [nz(-6, 6), nz(-9, 9)];
    return write(`Calcula: $lím_{x→${m(a)}} (x^2 ${sg(b).replace(/^([+−]) 1$/, '$1 ')}x ${sg(c)})$`, a * a + b * a + c, `Un polinomio es continuo: reemplaza x por ${m(a)}. $${a * a} ${sg(b * a)} ${sg(c)} = ${m(a * a + b * a + c)}$.`);
  },
  limiteFactor() {
    const a = int(1, 9);
    return write(`Calcula: $lím_{x→${a}} frac(x^2 − ${a * a})(x − ${a})$`, 2 * a, `Factoriza: $frac((x − ${a})(x + ${a}))(x − ${a}) = x + ${a}$. Al acercarse a ${a} da ${2 * a}.`);
  },
  derivada() {
    const [a, n] = [int(2, 9), int(2, 6)];
    return choice(`Deriva: $f(x) = ${a}x^${n}$`, `$${a * n}x${n === 2 ? '' : `^${n - 1}`}$`, [`$${a * n}x^${n}$`, `$${a}x${n === 2 ? '' : `^${n - 1}`}$`, `$${a + n}x${n === 2 ? '' : `^${n - 1}`}$`, `$${a * n}x^${n + 1}$`], `Baja el exponente y réstale uno: $${a} · ${n} = ${a * n}$, y queda $x^{${n - 1}}$.`);
  },
  derivadaPunto() {
    const x = nz(-4, 4); const [a, b] = [int(1, 4), nz(-7, 7)];
    return write(`Si $f(x) = ${co(a, 'x^2')} ${sg(b).replace(/^([+−]) 1$/, '$1 ')}x$, ¿cuánto vale $f'(${m(x)})$?`, 2 * a * x + b, `$f'(x) = ${2 * a}x ${sg(b)}$. En ${m(x)}: $${m(2 * a * x)} ${sg(b)} = ${m(2 * a * x + b)}$.`);
  },
  cadena() {
    const [a, b, n] = [int(2, 6), nz(-8, 8), int(3, 6)];
    const inner = `(${a}x ${sg(b)})`;
    return choice(`Deriva: $${inner}^${n}$`, `$${a * n}${inner}^${n - 1}$`, [`$${n}${inner}^${n - 1}$`, `$${a * n}${inner}^${n}$`, `$${a}${inner}^${n - 1}$`, `$${a + n}${inner}^${n - 1}$`], `Por fuera: $${n}${inner}^${n - 1}$. Por dentro: ${a}. Multiplicados: $${a * n}${inner}^${n - 1}$.`);
  },
  optimizar() {
    const h = int(1, 9); const k = int(5, 30);
    return write(`La ganancia es $G(x) = −x^2 + ${2 * h}x + ${k}$. ¿Para qué $x$ es máxima?`, h, `$G'(x) = −2x + ${2 * h}$. Se hace cero cuando $x = ${h}$.`);
  },
  integral() {
    const n = int(1, 4); const a = (n + 1) * int(1, 4);
    return choice(`Integra: $∫ ${a}x${n === 1 ? '' : `^${n}`} dx$`, `$${a / (n + 1) === 1 ? '' : a / (n + 1)}x^${n + 1} + C$`, [`$${a * n}x${n === 2 ? '' : n === 1 ? '^0' : `^${n - 1}`} + C$`, `$${a}x^${n + 1} + C$`, `$${a * (n + 1)}x^${n + 1} + C$`], `Sube el exponente a ${n + 1} y divide para ${n + 1}. Si derivas el resultado, vuelves a $${a}x${n === 1 ? '' : `^${n}`}$.`);
  },
  integralDefinida() {
    const b = int(1, 5); const k = int(1, 4);
    return write(`Calcula: $∫_0^${b} ${2 * k}x dx$`, k * b * b, `La primitiva es $${k === 1 ? '' : k}x^2$. Entre 0 y ${b}: $${k * b * b} − 0 = ${k * b * b}$.`);
  }
};
// Convierte los retos «gen» en retos concretos justo antes de mostrarlos.
export function realize(item) {
  if (item?.type !== 'gen') return item;
  const { id, m: mod, gen, n } = item;
  return { ...generators[gen](), id, m: mod, gen, n };
}
// Ejercicios de cálculo mental para el juego contrarreloj. Se complican con cada nivel.
export function mental(level) {
  const top = 6 + level * 3;
  const kind = pick(level < 3 ? ['+', '−'] : level < 6 ? ['+', '−', '×'] : ['+', '−', '×', '÷']);
  const [a, b] = [int(2, top), int(2, top)];
  const [x, y] = [int(2, Math.min(12, 3 + level)), int(2, Math.min(12, 3 + level))];
  if (kind === '+') return { q: `${a} + ${b}`, a: a + b };
  if (kind === '−') return { q: `${Math.max(a, b)} − ${Math.min(a, b)}`, a: Math.abs(a - b) };
  if (kind === '×') return { q: `${x} × ${y}`, a: x * y };
  return { q: `${x * y} ÷ ${x}`, a: y };
}
