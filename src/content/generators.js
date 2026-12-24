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

// Triángulos rectángulos con lados enteros
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]];
const tidyNum = (n) => String(Math.round(n * 1000) / 1000); // 0.30000000000000004 → 0.3
const big = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' '); // 3482 → 3 482
const lcm = (a, b) => (a * b) / gcd(a, b);
const rightTriangle = (a, b, c) => ({ k: 'geo', w: 300, h: 190, p: [[[50, 150], [240, 150], [50, 30]]], r: [[50, 150]], t: [[145, 178, a], [26, 96, b], [165, 80, c]] });

export const generators = {
  // ---------- Aritmética ----------
  valor() {
    const d = Array.from({ length: 4 }, (_, i) => int(i ? 1 : 1, 9)); while (new Set(d).size < 4) d[int(0, 3)] = int(1, 9);
    const i = int(0, 3); const p = 10 ** (3 - i);
    return choice(`En el número ${big(Number(d.join('')))}, ¿cuánto vale el ${d[i]}?`, big(d[i] * p), [1, 10, 100, 1000].filter((x) => x !== p).map((x) => big(d[i] * x)), `Está en el lugar de ${['las unidades de mil', 'las centenas', 'las decenas', 'las unidades'][i]}: vale ${big(d[i] * p)}.`);
  },
  comparar() {
    const a = int(120, 899); const list = [a, a + 1, a + 10, a - 9]; const top = Math.max(...list);
    return choice('¿Cuál es el número mayor?', String(top), list.filter((x) => x !== top).map(String), 'Compara primero las centenas; si empatan, las decenas; si empatan, las unidades.');
  },
  redondear() {
    const n = int(11, 98) * 10 + pick([1, 2, 3, 4, 6, 7, 8, 9]); const p = pick([10, 100]); const r = Math.round(n / p) * p;
    const next = p === 10 ? n % 10 : Math.floor((n % 100) / 10);
    return write(`Redondea ${n} a la ${p === 10 ? 'decena' : 'centena'} más cercana.`, r, `La cifra que sigue es ${next}: ${next >= 5 ? 'es 5 o más, así que sube' : 'es menor que 5, así que se queda'}. Da ${r}.`);
  },
  suma() {
    const [a, b] = [int(14, 79), int(13, 79)]; const u = (a % 10) + (b % 10);
    return write(`Calcula: $${a} + ${b}$`, a + b, `Unidades: ${a % 10} + ${b % 10} = ${u}${u > 9 ? `, escribes ${u - 10} y llevas 1` : ''}. Luego las decenas. Total: ${a + b}.`);
  },
  sumaGrande() {
    const [a, b] = [int(125, 879), int(118, 899)];
    return write(`Calcula: $${a} + ${b}$`, a + b, `Suma por columnas de derecha a izquierda, llevando cuando pases de 9: ${a + b}.`);
  },
  resta() {
    const b = int(13, 68); const a = b + int(9, 30); const lend = a % 10 < b % 10;
    return write(`Calcula: $${a} − ${b}$`, a - b, `${lend ? `A ${a % 10} no le puedes quitar ${b % 10}: pide una decena prestada.` : 'Resta unidades con unidades y decenas con decenas.'} Comprueba: ${a - b} + ${b} = ${a}.`);
  },
  tabla() {
    const [a, b] = [int(2, 10), int(2, 10)];
    return write(`Calcula: $${a} × ${b}$`, a * b, `Son ${a} grupos de ${b}: ${a * b}.`);
  },
  multiplicar() {
    const [a, b] = [int(12, 49), int(3, 9)]; const t = Math.floor(a / 10) * 10; const u = a % 10;
    return write(`Calcula: $${a} × ${b}$`, a * b, `Separa el ${a}: $${t} × ${b} = ${t * b}$${u ? ` y $${u} × ${b} = ${u * b}$. Juntos: ${a * b}` : ''}.`);
  },
  dividir() {
    const [b, c] = [int(2, 9), int(2, 12)];
    return write(`Calcula: $${b * c} ÷ ${b}$`, c, `¿Cuántas veces cabe ${b} en ${b * c}? Como $${b} × ${c} = ${b * c}$, cabe ${c} veces.`);
  },
  resto() {
    const [b, c] = [int(3, 9), int(3, 12)]; const r = int(1, b - 1); const n = b * c + r;
    return write(`Repartes ${n} caramelos entre ${b} amigos, todos iguales. ¿Cuántos sobran?`, r, `$${b} × ${c} = ${b * c}$. De ${n} sobran $${n} − ${b * c} = ${r}$.`);
  },
  divisible() {
    const d = pick([2, 3, 5, 9]); const good = d * int(11, 40); const bad = new Set(); while (bad.size < 3) { const x = int(31, 299); if (x % d) bad.add(String(x)); }
    return choice(`¿Qué número se puede dividir para ${d} sin que sobre nada?`, String(good), [...bad], { 2: 'Termina en cifra par.', 5: 'Termina en 0 o en 5.', 3: 'Sus cifras suman un múltiplo de 3.', 9: 'Sus cifras suman un múltiplo de 9.' }[d]);
  },
  primo() {
    const p = pick([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]); const no = [[21, 3], [27, 3], [33, 3], [35, 5], [39, 3], [49, 7], [51, 3], [57, 3], [25, 5], [15, 3]].sort(() => Math.random() - 0.5).slice(0, 3);
    return choice('¿Cuál es un número primo?', String(p), no.map((x) => String(x[0])), `${p} solo se divide para 1 y para sí mismo. En cambio ${no[0][0]} se divide para ${no[0][1]}.`);
  },
  mcd() {
    const g = int(2, 9); let [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 3], [5, 6]]); a *= g; b *= g;
    return write(`¿Cuál es el máximo común divisor de ${a} y ${b}?`, gcd(a, b), `Es el número más grande que divide a los dos: ${a} = ${gcd(a, b)} × ${a / gcd(a, b)} y ${b} = ${gcd(a, b)} × ${b / gcd(a, b)}.`);
  },
  mcm() {
    const a = int(2, 9); let b = int(2, 10); while (b === a) b = int(2, 10); const l = lcm(a, b);
    return write(`¿Cuál es el mínimo común múltiplo de ${a} y ${b}?`, l, `Es el primer número que aparece en la tabla del ${a} y en la del ${b}: ${l}.`);
  },
  cuadrado() {
    const n = int(3, 12);
    return Math.random() < 0.5 ? write(`Calcula: $${n}^2$`, n * n, `$${n} × ${n} = ${n * n}$.`) : write(`Calcula: $sqrt(${n * n})$`, n, `¿Qué número por sí mismo da ${n * n}? $${n} × ${n} = ${n * n}$.`);
  },
  negativos() {
    const [a, b] = [nz(-9, 9), nz(-9, 9)]; const lo = Math.min(a, 0, a + b); const hi = Math.max(a, 0, a + b); const step = hi - lo > 12 ? 2 : 1;
    const from = Math.floor(lo / 2) * 2 - step; const to = Math.ceil(hi / 2) * 2 + step;
    return { ...write(`Calcula: $${m(a)} ${sg(b)}$`, a + b, `Empieza en ${m(a)} y muévete ${Math.abs(b)} a la ${b > 0 ? 'derecha' : 'izquierda'}: llegas a ${m(a + b)}.`), fig: { k: 'line', from, to, step, mark: a } };
  },
  // ---------- Fracciones, decimales y porcentajes ----------
  leerFraccion() {
    const d = int(3, 8); const a = int(1, d - 1);
    return { ...write('¿Qué fracción está pintada?', `${a}/${d}`, `Hay ${d} partes iguales y ${a} ${a === 1 ? 'está pintada' : 'están pintadas'}: $frac(${a})(${d})$.`, 'Escribe la fracción así: 3/4'), fig: Math.random() < 0.5 ? { k: 'pie', list: [[a, d]] } : { k: 'bars', list: [[a, d]] } };
  },
  equivalente() {
    const [a, b] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [1, 4]]); const k = int(2, 6);
    return write(`Completa para que sean iguales: $frac(${a})(${b}) = frac(?)(${b * k})$`, a * k, `${b} se multiplicó por ${k} para dar ${b * k}. Haz lo mismo arriba: $${a} × ${k} = ${a * k}$.`);
  },
  simplificar() {
    const [a, b] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8]]); const k = int(2, 6);
    return choice(`Simplifica al máximo: $frac(${a * k})(${b * k})$`, `$frac(${a})(${b})$`, [`$frac(${b})(${a})$`, `$frac(${a + 1})(${b + 1})$`, `$frac(${a})(${b + 1})$`], `Divide arriba y abajo para ${k}: $frac(${a})(${b})$.`);
  },
  restaFracciones() {
    let [b, d] = [int(2, 6), int(2, 6)]; let a = int(1, b - 1); let c = int(1, d - 1); while (a * d === c * b) { b = int(2, 6); d = int(2, 6); a = int(1, b - 1); c = int(1, d - 1); }
    if (a * d < c * b) [a, b, c, d] = [c, d, a, b];
    return write(`Resta: $frac(${a})(${b}) − frac(${c})(${d})$`, frac(a * d - c * b, b * d), `Con denominador ${b * d}: $frac(${a * d})(${b * d}) − frac(${c * b})(${b * d}) = frac(${a * d - c * b})(${b * d})$, que es ${frac(a * d - c * b, b * d)}.`, 'Escribe la fracción así: 3/4');
  },
  porFracciones() {
    const [a, b, c, d] = [int(1, 5), int(2, 7), int(1, 5), int(2, 7)];
    return write(`Multiplica: $frac(${a})(${b}) × frac(${c})(${d})$`, frac(a * c, b * d), `Arriba por arriba y abajo por abajo: $frac(${a * c})(${b * d})$, que es ${frac(a * c, b * d)}.`, 'Escribe la fracción así: 3/4');
  },
  entreFracciones() {
    const [a, b, c, d] = [int(1, 5), int(2, 6), int(1, 5), int(2, 6)];
    return write(`Divide: $frac(${a})(${b}) ÷ frac(${c})(${d})$`, frac(a * d, b * c), `Voltea la segunda y multiplica: $frac(${a})(${b}) × frac(${d})(${c}) = frac(${a * d})(${b * c})$, que es ${frac(a * d, b * c)}.`, 'Escribe la fracción así: 3/4');
  },
  parteDe() {
    const [a, b] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [1, 4]]); const n = b * int(3, 12);
    return write(`¿Cuánto es $frac(${a})(${b})$ de ${n}?`, (n / b) * a, `Divide ${n} en ${b} partes: ${n / b}. Toma ${a}: ${(n / b) * a}.`);
  },
  sumaDecimales() {
    const [a, b] = [int(11, 95) / 10, int(105, 895) / 100];
    return write(`Calcula: $${a} + ${b}$`, tidyNum(a + b), `Pon los puntos uno debajo de otro y suma. Da ${tidyNum(a + b)}.`);
  },
  porDiez() {
    const n = int(12, 989) / 100; const p = pick([10, 100]);
    return Math.random() < 0.5 ? write(`Calcula: $${n} × ${p}$`, tidyNum(n * p), `Al multiplicar por ${p}, el punto corre ${p === 10 ? 'un lugar' : 'dos lugares'} a la derecha.`) : write(`Calcula: $${tidyNum(n * p)} ÷ ${p}$`, n, `Al dividir para ${p}, el punto corre ${p === 10 ? 'un lugar' : 'dos lugares'} a la izquierda.`);
  },
  porDecimales() {
    const [a, b] = [int(2, 9), int(12, 49) / 10];
    return write(`Calcula: $${a} × ${b}$`, tidyNum(a * b), `Sin el punto: $${a} × ${Math.round(b * 10)} = ${a * Math.round(b * 10)}$. Devuelve un decimal: ${tidyNum(a * b)}.`);
  },
  descuento() {
    const p = pick([10, 20, 25, 50]); const n = int(2, 12) * 20; const off = (n * p) / 100;
    return write(`Algo cuesta ${n} dólares y tiene ${p}% de descuento. ¿Cuánto pagas?`, n - off, `El ${p}% de ${n} es ${off}. Pagas $${n} − ${off} = ${n - off}$.`);
  },
  reglaDeTres() {
    const [k, a, c] = [int(2, 9), int(2, 6), int(7, 12)]; const x = pick(['cuadernos', 'panes', 'boletos']);
    return write(`Si ${a} ${x} cuestan ${a * k} dólares, ¿cuánto cuestan ${c}?`, c * k, `Uno cuesta $${a * k} ÷ ${a} = ${k}$. Entonces ${c} cuestan $${c} × ${k} = ${c * k}$.`);
  },
  // ---------- Geometría ----------
  anguloFalta() {
    const kind = pick([90, 180]); const a = int(2, kind / 10 - 2) * 10 + pick([0, 5]); const t = (a * Math.PI) / 180;
    return { ...write(`¿Cuánto mide el ángulo que falta? Los dos juntos forman ${kind === 90 ? 'un ángulo recto (90°)' : 'una línea recta (180°)'}.`, kind - a, `$${kind} − ${a} = ${kind - a}$ grados.`), fig: { k: 'geo', w: 300, h: 170, s: [[150, 140, 280, 140], kind === 180 ? [150, 140, 20, 140] : [150, 140, 150, 10], [150, 140, 150 + 125 * Math.cos(t), 140 - 125 * Math.sin(t)]], a: [[150, 140, 40, 0, a], [150, 140, 30, a, kind]], t: [[150 + 70 * Math.cos(t / 2), 146 - 70 * Math.sin(t / 2), `${a}°`], [150 + 62 * Math.cos((t + (kind * Math.PI) / 180) / 2), 146 - 62 * Math.sin((t + (kind * Math.PI) / 180) / 2), '?']] } };
  },
  anguloTriangulo() {
    const [a, b] = [int(4, 8) * 10, int(4, 8) * 10]; const c = 180 - a - b;
    const [ta, tb] = [a, b].map((x) => Math.tan((x * Math.PI) / 180)); const x = (230 * tb) / (ta + tb); const y = Math.min(140, x * ta); const k = y / (x * ta); // si es muy alto, se achica entero
    return { ...write('¿Cuánto mide el ángulo que falta?', c, `Los tres suman 180: $180 − ${a} − ${b} = ${c}$ grados.`), fig: { k: 'geo', w: 300, h: 190, p: [[[35, 170], [35 + 230 * k, 170], [35 + x * k, 170 - y]]], t: [[35 + 38 * Math.max(k, 0.8), 162, `${a}°`], [35 + 230 * k - 38 * Math.max(k, 0.8), 162, `${b}°`], [35 + x * k, 170 - y + 36, '?']] } };
  },
  rectangulo() {
    const [a, b] = [int(5, 14), int(2, 9)]; const per = Math.random() < 0.5; const w = 230; const h = Math.max(50, Math.min(130, (w * b) / a));
    return { ...write(per ? '¿Cuál es el perímetro, en centímetros?' : '¿Cuál es el área, en centímetros cuadrados?', per ? 2 * (a + b) : a * b, per ? `Suma los cuatro lados: $${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}$.` : `Base por altura: $${a} × ${b} = ${a * b}$.`), fig: { k: 'geo', w: 300, h: h + 46, p: [[[50, 6], [50 + w, 6], [50 + w, 6 + h], [50, 6 + h]]], r: [[50, 6 + h]], t: [[50 + w / 2, h + 34, `${a} cm`], [24, 12 + h / 2, `${b} cm`]] } };
  },
  areaTriangulo() {
    const [a, b] = [int(3, 10) * 2, int(3, 12)];
    return { ...write('¿Cuál es el área del triángulo?', (a * b) / 2, `Base por altura, dividido para 2: $frac(${a} × ${b})(2) = ${(a * b) / 2}$.`), fig: { k: 'geo', w: 300, h: 190, p: [[[30, 150], [270, 150], [180, 25]]], s: [[180, 25, 180, 150, 1]], r: [[180, 150]], t: [[150, 178, a], [164, 105, b]] } };
  },
  circulo() {
    const r = int(2, 10); const area = Math.random() < 0.5;
    return { ...write(area ? '¿Cuál es el área del círculo? Usa π = 3.14' : '¿Cuánto mide la vuelta completa (circunferencia)? Usa π = 3.14', tidyNum(area ? 3.14 * r * r : 6.28 * r), area ? `$π r^2 = 3.14 × ${r * r} = ${tidyNum(3.14 * r * r)}$.` : `$2 π r = 2 × 3.14 × ${r} = ${tidyNum(6.28 * r)}$.`), fig: { k: 'geo', w: 200, h: 180, o: [[100, 90, 80]], s: [[100, 90, 180, 90]], d: [[100, 90]], t: [[140, 80, r]] } };
  },
  pitagoras() {
    const [a, b, c] = pick(TRIPLES);
    return Math.random() < 0.6 ? { ...write('¿Cuánto mide la hipotenusa?', c, `$${a}^2 + ${b}^2 = ${a * a + b * b}$ y $sqrt(${c * c}) = ${c}$.`), fig: rightTriangle(b, a, '?') } : { ...write('¿Cuánto mide el cateto que falta?', a, `$${c}^2 − ${b}^2 = ${a * a}$ y $sqrt(${a * a}) = ${a}$.`), fig: rightTriangle(b, '?', c) };
  },
  semejantes() {
    const [a, b, k] = [int(2, 6), int(3, 8), int(2, 5)];
    return write(`Dos figuras son semejantes. En la pequeña los lados miden ${a} y ${b}. En la grande, el lado de ${a} mide ${a * k}. ¿Cuánto mide el otro?`, b * k, `Se agrandó $${a * k} ÷ ${a} = ${k}$ veces. Entonces $${b} × ${k} = ${b * k}$.`);
  },
  volumen() {
    const [a, b, c] = [int(3, 9), int(2, 6), int(2, 8)];
    return { ...write('¿Cuál es el volumen de la caja?', a * b * c, `Largo por ancho por alto: $${a} × ${b} × ${c} = ${a * b * c}$ cubitos.`), fig: { k: 'box', a, b, c } };
  },
  coordenada() {
    const [x, y] = [nz(-4, 4), nz(-4, 4)]; const f = (a, b) => `(${m(a)}, ${m(b)})`;
    const wrong = [f(y, x), f(-x, y), f(x, -y), f(-x, -y), f(x + 1, y)].filter((s) => s !== f(x, y));
    return { ...choice('¿Cuáles son las coordenadas del punto?', f(x, y), wrong, `Primero lo horizontal (${m(x)}) y después lo vertical (${m(y)}).`), fig: { k: 'plane', pts: [[x, y]] } };
  },
  // ---------- Trigonometría ----------
  razon() {
    const [a, b, c] = pick(TRIPLES); const [name, up, down, why] = pick([['sen', b, c, 'opuesto entre hipotenusa'], ['cos', a, c, 'adyacente entre hipotenusa'], ['tan', b, a, 'opuesto entre adyacente']]);
    return { ...choice(`¿Cuánto vale $${name}(θ)$?`, `$frac(${up})(${down})$`, [[b, c], [a, c], [b, a], [c, b], [c, a], [a, b]].filter(([x, y]) => x !== up || y !== down).sort(() => Math.random() - 0.5).map(([x, y]) => `$frac(${x})(${y})$`), `Es ${why}: $frac(${up})(${down})$.`), fig: { k: 'geo', w: 300, h: 190, p: [[[40, 150], [240, 150], [240, 30]]], r: [[240, 150, -90]], a: [[40, 150, 44, 0, 31]], t: [[104, 142, 'θ'], [140, 178, a], [264, 96, b], [126, 80, c]] } };
  },
  notable() {
    const [q, r, e] = pick([['sen(30°)', 0.5, 'Es la mitad de la hipotenusa.'], ['cos(60°)', 0.5, 'Es igual al seno de 30°.'], ['tan(45°)', 1, 'Los dos catetos miden lo mismo.'], ['sen(90°)', 1, 'El punto está en lo más alto del círculo.'], ['cos(0°)', 1, 'El punto está a la derecha del todo.'], ['sen(0°)', 0, 'No hay altura.'], ['cos(90°)', 0, 'No hay ancho.'], ['cos(180°)', -1, 'El punto está a la izquierda del todo.'], ['sen(270°)', -1, 'El punto está en lo más bajo.']]);
    return write(`¿Cuánto vale $${q}$?`, r, e);
  },
  radianes() {
    const [d, r] = pick([[180, 'π'], [90, 'frac(π)(2)'], [60, 'frac(π)(3)'], [45, 'frac(π)(4)'], [30, 'frac(π)(6)'], [360, '2π'], [270, 'frac(3π)(2)'], [120, 'frac(2π)(3)']]);
    const all = ['π', 'frac(π)(2)', 'frac(π)(3)', 'frac(π)(4)', 'frac(π)(6)', '2π'].filter((x) => x !== r).sort(() => Math.random() - 0.5);
    return Math.random() < 0.5 ? write(`¿Cuántos grados son $${r}$ radianes?`, d, `Cambia π por 180 y calcula: ${d}°.`) : choice(`¿Cuántos radianes son ${d}°?`, `$${r}$`, all.map((x) => `$${x}$`), `180° son π. Entonces ${d}° son $${r}$.`);
  },
  ladoSeno() {
    const h = int(3, 15) * 2; const sen = Math.random() < 0.5;
    return { ...write(sen ? '¿Cuánto mide el lado que falta? Recuerda: $sen(30°) = 0.5$' : '¿Cuánto mide el lado que falta? Recuerda: $cos(60°) = 0.5$', h / 2, sen ? `Es el opuesto: $${h} × 0.5 = ${h / 2}$.` : `Es el adyacente: $${h} × 0.5 = ${h / 2}$.`), fig: sen ? { k: 'geo', w: 300, h: 180, p: [[[30, 145], [250, 145], [250, 18]]], r: [[250, 145, -90]], a: [[30, 145, 46, 0, 30]], t: [[100, 138, '30°'], [272, 88, '?'], [126, 72, h]] } : { k: 'geo', w: 220, h: 220, p: [[[50, 185], [150, 185], [150, 12]]], r: [[150, 185, -90]], a: [[50, 185, 34, 0, 60]], t: [[100, 172, '60°'], [100, 212, '?'], [80, 90, h]] } };
  },
  // ---------- Estadística y probabilidad ----------
  media() {
    const n = pick([4, 5]); const avg = int(5, 14); const d = Array.from({ length: n - 1 }, () => int(-4, 4)); const last = -d.reduce((a, b) => a + b, 0); if (Math.abs(last) > 4) return generators.media();
    const list = [...d, last].map((x) => avg + x); const s = avg * n;
    return write(`¿Cuál es la media (promedio) de estos datos? ${list.join(', ')}`, avg, `Suman ${s} y son ${n}: $${s} ÷ ${n} = ${avg}$.`);
  },
  mediana() {
    const list = Array.from({ length: 5 }, () => int(1, 20)); const sorted = [...list].sort((a, b) => a - b);
    return write(`¿Cuál es la mediana? ${list.join(', ')}`, sorted[2], `Primero ordena: ${sorted.join(', ')}. El del medio es ${sorted[2]}.`);
  },
  moda() {
    const mode = int(2, 9); const rest = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== mode).sort(() => Math.random() - 0.5).slice(0, 4); const list = [mode, mode, mode, ...rest].sort(() => Math.random() - 0.5);
    return write(`¿Cuál es la moda? ${list.join(', ')}`, mode, `El ${mode} aparece 3 veces, más que ningún otro.`);
  },
  rango() {
    const list = Array.from({ length: 5 }, () => int(3, 40)); const [a, b] = [Math.min(...list), Math.max(...list)];
    return write(`¿Cuál es el rango? ${list.join(', ')}`, b - a, `El mayor menos el menor: $${b} − ${a} = ${b - a}$.`);
  },
  bolsa() {
    const [r, b] = [int(1, 6), int(1, 6)]; const g = int(1, 4); const t = r + b + g;
    return write(`En una bolsa hay ${r} ${r === 1 ? 'bola roja' : 'bolas rojas'}, ${b} ${b === 1 ? 'azul' : 'azules'} y ${g} ${g === 1 ? 'verde' : 'verdes'}. Sacas una sin mirar. ¿Qué probabilidad hay de que sea roja?`, frac(r, t), `${r} de ${t} son rojas: $frac(${r})(${t})$${gcd(r, t) > 1 ? `, que es ${frac(r, t)}` : ''}.`, 'Escribe la fracción así: 3/4');
  },
  opciones() {
    const [a, b, c] = [int(2, 6), int(2, 5), int(2, 4)];
    return write(`Tienes ${a} camisetas, ${b} pantalones y ${c} pares de zapatos. ¿Cuántos conjuntos distintos puedes armar?`, a * b * c, `Multiplica las opciones: $${a} × ${b} × ${c} = ${a * b * c}$.`);
  },
  combinar() {
    const n = int(4, 8); const k = pick([2, 3]); const f = (x) => (x < 2 ? 1 : x * f(x - 1)); const r = f(n) / f(k) / f(n - k);
    return write(`De ${n} personas eliges ${k} para un equipo (el orden no importa). ¿De cuántas formas?`, r, k === 2 ? `$frac(${n} × ${n - 1})(2) = ${r}$: cada pareja se contaría dos veces.` : `$frac(${n} × ${n - 1} × ${n - 2})(6) = ${r}$: cada trío se contaría 6 veces.`);
  },
  // ---------- Álgebra: lo que faltaba ----------
  semejantesAlgebra() {
    const [a, b] = [int(2, 9), nz(-6, 9)]; const c = nz(-9, 9); const d = nz(-9, 9); const x = a + b || 1; const b2 = x - a; const k = c + d;
    const show = (p, q) => `$${co(p)}${q ? ` ${sg(q)}` : ''}$`;
    return choice(`Reduce: $${co(a)} ${sg(c)} ${sg(b2).replace(/^([+−]) 1$/, '$1 ')}x ${sg(d)}$`, show(x, k), [show(x, k + 2), show(x + 1, k), show(x + k || 5, 0), show(a - b2 || 7, c - d || 3), show(x + 3, k + 1)], `Las x con las x: ${m(x)}. Los números con los números: ${m(k)}.`);
  },
  inecuacion() {
    const [a, x, b] = [int(2, 6), nz(-6, 8), nz(-9, 9)];
    return choice(`Resuelve: $${co(a)} ${sg(b)} > ${m(a * x + b)}$`, `$x > ${m(x)}$`, [`$x < ${m(x)}$`, `$x > ${m(x + a)}$`, `$x > ${m(-x)}$`, `$x < ${m(x + 1)}$`], `Pasa el ${m(b)}: $${co(a)} > ${m(a * x)}$. Divide para ${a}, que es positivo: la señal no cambia.`);
  },
  sistema() {
    const [x, y] = [int(2, 9), int(1, 8)];
    return write(`Si $x + y = ${x + y}$ y $x − y = ${m(x - y)}$, ¿cuánto vale $x$?`, x, `Suma las dos ecuaciones: la y desaparece y queda $2x = ${2 * x}$, entonces $x = ${x}$.`, 'Escribe solo el valor de x');
  },
  producto() {
    const [a, b] = [nz(-7, 7), nz(-7, 7)]; if (a === -b || a === b) return generators.producto(); const f = (s, p) => `$x^2 ${sg(s).replace(/^([+−]) 1$/, '$1 ')}x ${sg(p)}$`;
    return choice(`Multiplica: $(x ${sg(a)})(x ${sg(b)})$`, f(a + b, a * b), [f(a * b, a + b), f(a + b, -a * b), f(-a - b, a * b), f(a + b, a + b)], `La suma ${m(a + b)} acompaña a la x; el producto ${m(a * b)} va solo.`);
  },
  sucesion() {
    const [a, d] = [int(1, 12), pick([2, 3, 4, 5, 6, 7, 10])]; const n = int(8, 20);
    return write(`La sucesión empieza ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}… ¿Cuál es el término número ${n}?`, a + (n - 1) * d, `Sube de ${d} en ${d}. Al término ${n} llegas con ${n - 1} saltos: $${a} + ${n - 1} · ${d} = ${a + (n - 1) * d}$.`);
  },
  geometrica() {
    const [a, r] = [int(1, 5), pick([2, 3])]; const n = r === 2 ? 6 : 5;
    return write(`La sucesión empieza ${a}, ${a * r}, ${a * r * r}… ¿Cuál es el término número ${n}?`, a * r ** (n - 1), `Cada término se multiplica por ${r}: $${a} · ${r}^${n - 1} = ${a * r ** (n - 1)}$.`);
  },
  // ---------- Cálculo: lo que faltaba ----------
  segunda() {
    const [a, b] = [int(1, 5), nz(-6, 6)];
    return choice(`¿Cuál es la **segunda** derivada de $f(x) = ${co(a, 'x^3')} ${sg(b).replace(/^([+−]) 1$/, '$1 ')}x$?`, `$${6 * a}x$`, [`$${3 * a}x^2$`, `$${6 * a}$`, `$${3 * a}x$`, `$${6 * a}x^2$`], `Primera: $${3 * a}x^2 ${sg(b)}$. Se deriva otra vez: $${6 * a}x$.`);
  },
  areaEntre() {
    const k = pick([1, 2, 3, 6]);
    return write(`¿Cuál es el área entre $y = ${co(k)}$ y $y = ${co(k, 'x^2')}$, desde 0 hasta 1?`, frac(k, 6), `Arriba menos abajo: $∫_0^1 (${co(k)} − ${co(k, 'x^2')}) dx = frac(${k})(2) − frac(${k})(3) = ${frac(k, 6)}$.`, 'Si no es entero, escribe la fracción así: 1/6');
  },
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
