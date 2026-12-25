// Brazo con manopla en una sola silueta: hombro, codo, mano y pulgar salen de la misma línea de puntos.
// De esa silueta se sacan también el recorte de la ropa y las sombras, así nada queda corrido ni con doble borde.
import { clamp, mix, mix2 } from './rig.js';
import { pt } from './svg.js';

const RAD = Math.PI / 180;
const ramp = (v, a, b) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

const n2 = (v) => Math.round(v * 100) / 100;
const p2 = (p) => `${n2(p[0])} ${n2(p[1])}`;
// Curva suave que pasa por todos los puntos. Entre cada par traza un arco casi de círculo, así no se notan los tramos.
export const curve = (P, closed = true) => {
  const n = P.length;
  const at = (i) => (closed ? P[(i + n) % n] : P[clamp(i, 0, n - 1)]);
  const lean = P.map((b, i) => {
    const [a, c] = [at(i - 1), at(i + 1)];
    const [l1, l2] = [dist(a, b), dist(b, c)];
    const [k1, k2] = [l1 ? l2 / l1 : 0, l2 ? l1 / l2 : 0];
    const t = l1 && l2 ? [(b[0] - a[0]) * k1 + (c[0] - b[0]) * k2, (b[1] - a[1]) * k1 + (c[1] - b[1]) * k2] : [c[0] - a[0], c[1] - a[1]];
    const m = Math.hypot(...t) || 1;
    return [t[0] / m, t[1] / m];
  });
  let d = `M${p2(P[0])}`;
  for (let i = 0; i < (closed ? n : n - 1); i += 1) {
    const [b, c, u, v] = [P[i], at(i + 1), lean[i], lean[(i + 1) % n]];
    const turned = Math.acos(clamp(u[0] * v[0] + u[1] * v[1], -1, 1));
    const h = dist(b, c) / (3 * Math.cos(Math.min(turned, 2) / 4) ** 2);
    d += `C${p2([b[0] + u[0] * h, b[1] + u[1] * h])} ${p2([c[0] - v[0] * h, c[1] - v[1] * h])} ${p2(c)}`;
  }
  return closed ? `${d}Z` : d;
};

// Línea central: una sola curva del hombro a la mano que pasa cerca del codo. Al no tener tramos, el contorno sale liso.
const STEPS = 18;
export function centerline({ start: s, mid: m, end: e, aim }, wrist = 0, least = 0) {
  const c = [(s[0] + e[0]) / 2, (s[1] + e[1]) / 2];
  const k = mix2(c, m, 1.06); // un pelito más allá del codo, porque la curva no llega a tocarlo
  // aim: hacia dónde apunta el antebrazo según el motor, que no lo deja voltearse de golpe
  const own = Math.atan2(e[1] - k[1], e[0] - k[0]);
  const off = aim == null ? 0 : Math.atan2(Math.sin(own - aim * RAD), Math.cos(own - aim * RAD));
  const f = (aim == null ? own : aim * RAD + clamp(off, -0.5, 0.5) * ramp(dist(k, e), 6, 40) * ramp(Math.PI - Math.abs(off), 0.3, 1.6)) + wrist * RAD;
  const l = Math.max(dist(k, e) * 0.8, least); // least: aunque el codo pase junto a la mano, la mano sigue apuntando a su lado
  const a = mix2(s, k, 0.8);
  const b = [e[0] - Math.cos(f) * l, e[1] - Math.sin(f) * l];
  const N = 48;
  const raw = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; const v = 1 - u; return [0, 1].map((x) => v * v * v * s[x] + 3 * v * v * u * a[x] + 3 * v * u * u * b[x] + u * u * u * e[x]); });
  const run = [0];
  for (let i = 1; i <= N; i += 1) run.push(run[i - 1] + dist(raw[i - 1], raw[i]));
  let j = 1; // puntos parejos
  return Array.from({ length: STEPS + 1 }, (_, i) => { const d = (run[N] * i) / STEPS; while (j < N && run[j] < d) j += 1; return mix2(raw[j - 1], raw[j], clamp((d - run[j - 1]) / (run[j] - run[j - 1] || 1), 0, 1)); });
}

// Mano en su propio eje (y: hacia la punta) con el pulgar hacia +x. big: 0 escondido, 1 normal.
const ring = (cx, cy, r, list) => list.map((g) => [cx + Math.cos(g * RAD) * r, cy + Math.sin(g * RAD) * r]);
const PALM = ring(0, 0, 1, [170, 150, 130, 110, 90, 70, 50, 30, 12]);
// Pulgar gordito: un pliegue corto junto a la palma, la punta redonda y una bajada recta hasta el brazo
const THUMB = [[1, -0.02], [1.01, -0.09], [1.07, -0.13], ...ring(1.22, -0.5, 0.37, [88, 60, 32, 4, -24, -46]), [1.29, -0.96], [1.13, -1.16], [1.035, -1.36], [1, -1.6]];
const palm = (big) => [...PALM.map((q) => [...q, 2]), ...(big < 0.02 ? [] : THUMB.map(([x, y], i) => [mix(1, x, big), mix(-0.02 - i * 0.1275, y, Math.min(1, big * 2)), 1]))];

// Silueta completa. half y hand: medio ancho del brazo y de la mano; thumb: de -1 a 1, de qué lado y cuánto asoma
export function limb(line, { half, hand, thumb = 0, from = 0, cuff: sleeve = 1.42 }) {
  const side = thumb < 0 ? -1 : 1;
  const n = line.length;
  const run = [0];
  for (let i = 1; i < n; i += 1) run.push(run[i - 1] + dist(line[i - 1], line[i]));
  const total = run[n - 1];
  // Dirección en cada punto. En las puntas se prolonga la curva, para que la mano no se tuerza al unirse
  const seg = line.slice(1).map((q, i) => { const l = dist(line[i], q) || 1; return [(q[0] - line[i][0]) / l, (q[1] - line[i][1]) / l]; });
  const dir = (i) => { const v = i === 0 ? mix2(seg[0], seg[1], -0.5) : i === from ? seg[i] : i === n - 1 ? mix2(seg[n - 2], seg[n - 3], -0.5) : mix2(seg[i - 1], seg[i], 0.5); const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l]; };
  // El brazo se ensancha poco a poco hasta la medida de la mano: así la unión no se nota
  const wide = (i) => mix(half, hand, ramp(run[i], total - hand * 3.4, total - hand * 1.2));
  const out = (i, s) => { const t = dir(i); const w = wide(i); return [line[i][0] + t[1] * w * s, line[i][1] - t[0] * w * s]; };
  // Por dentro del codo la orilla se cruza consigo misma: esos puntos sobran
  const near = (p) => { let best = 1e9; for (let i = 1; i < n; i += 1) { const [a, b] = [line[i - 1], line[i]]; const l = dist(a, b) ** 2 || 1; best = Math.min(best, dist(p, mix2(a, b, clamp(((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l, 0, 1)))); } return best; };
  const edge = (s, stop) => line.map((_, i) => ({ p: out(i, s), u: run[i], i })).filter(({ p, i, u }) => i >= from && total - u > stop && near(p) > half - 0.5);
  const t = dir(n - 1);
  // Más atrás de la mano, el eje es el del propio brazo: el pulgar se dobla con él
  const world = ([x, y]) => {
    let [c, f, back] = [line[n - 1], t, y * hand];
    if (y < 0) { let i = n - 1; while (i > 1 && total - run[i - 1] < -y * hand) i -= 1; const k = clamp((total + y * hand - run[i - 1]) / (run[i] - run[i - 1] || 1), 0, 1); c = mix2(line[i - 1], line[i], k); f = mix2(dir(i - 1), dir(i), k); back = 0; }
    return [c[0] + f[1] * x * hand + f[0] * back, c[1] - f[0] * x * hand + f[1] * back];
  };
  const tip = palm(Math.abs(thumb)).map(([x, y, k]) => ({ p: world([x * side, y]), u: total + y * hand, thumb: k })).filter((q) => !from || q.thumb === 2 || q.u > run[from] + 2);
  const A = edge(-side, hand * 0.3); // orilla sin pulgar, del hombro a la mano
  const B = edge(side, Math.abs(thumb) < 0.02 ? hand * 0.3 : hand * 1.95).reverse();
  let pts = [...A, ...tip, ...B];
  { // punta redonda donde empieza
    const [c, q] = [line[from], dir(from)];
    pts = [...pts, ...[0.55, 1, 0.55].map((k, i) => { const x = [0.84, 0, -0.84][i] * side; return { p: [c[0] + (q[1] * x - q[0] * k) * half, c[1] + (-q[0] * x - q[1] * k) * half], u: run[from] }; })];
  }
  if (side < 0) pts.reverse(); // siempre en el mismo sentido
  // Solo la mano, con el puño de la manga recto: los mismos puntos de la silueta
  const cuff = hand * sleeve;
  const cut = (s) => { let i = n - 1; while (i > 1 && total - run[i - 1] < cuff) i -= 1; const k = clamp((total - cuff - run[i - 1]) / (run[i] - run[i - 1] || 1), 0, 1); return mix2(out(i - 1, s), out(i, s), k); };
  const inMitt = (q) => q.u > total - cuff + 2;
  const mitt = [{ p: cut(-side), u: total - cuff }, ...A.filter(inMitt), ...tip.filter((q) => q.thumb === 2 || inMitt(q)), ...B.filter(inMitt), { p: cut(side), u: total - cuff }];
  if (sleeve < 1.4) { // mano cerrada: el puño sale redondo, como una bolita
    const [c, k] = [mix2(cut(-side), cut(side), 0.5), hand * 1.1 * (1.42 - sleeve)];
    mitt.push({ p: [c[0] - t[0] * k, c[1] - t[1] * k], u: total - cuff });
  }
  if (side < 0) mitt.reverse();
  return { pts, mitt, total, start: run[from] };
}

// Hacia dónde mira cada punto de la orilla
const facing = (P, i) => { const n = P.length; const [a, b] = [P[(i - 1 + n) % n].p, P[(i + 1) % n].p]; const l = dist(a, b) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };

// Sombra que el brazo deja sobre lo que tiene detrás: nace en la axila y crece hasta la mano.
// lay: 1 si el antebrazo va acostado; entonces solo cae hacia abajo, nunca por arriba.
// Donde no hay sombra se mete un pelito debajo del brazo, para que no asome una rayita oscura por la orilla
export function castShadow(P, size, begin, full, lay = 1) {
  return curve(P.map(({ p, u, thumb }, i) => { const n = facing(P, i); const k = size * ramp(u, begin, full) * mix(1, thumb === 1 ? 0 : thumb ? ramp(n[1], -0.6, 0.05) : ramp(n[1], 0, 0.5), lay); const g = k - 1.4 * clamp(1 - k / 2.8, 0, 1); return [p[0] + n[0] * g, p[1] + n[1] * g]; }));
}

// Sombra propia: media luna por la panza del brazo cuando va acostado. Se recorta con la misma silueta.
export function underShade(P, size, begin, full, flat) {
  const th = P.map(({ u }, i) => size * flat * ramp(u, begin, full) * clamp((facing(P, i)[1] - 0.12) * 1.25, 0, 1));
  const n = P.length;
  let best = [0, 0];
  for (let i = 0; i < n; i += 1) {
    if (th[i] <= 0.15 || th[(i - 1 + n) % n] > 0.15) continue;
    let l = 0;
    while (l < n && th[(i + l) % n] > 0.15) l += 1;
    if (l > best[1]) best = [i, l];
  }
  if (best[1] < 3) return '';
  const run = Array.from({ length: best[1] + 2 }, (_, k) => (best[0] - 1 + k + n) % n);
  const move = (i, d) => { const f = facing(P, i); return [P[i].p[0] + f[0] * d, P[i].p[1] + f[1] * d]; };
  const outer = run.map((i) => pt(move(i, 3)));
  return `${curve(run.map((i) => move(i, -th[i])), false)}L${outer.reverse().join('L')}Z`;
}
