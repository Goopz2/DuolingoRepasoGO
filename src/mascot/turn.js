// Volumen: la cara y la barriga van pegadas a una bola. Al girar, cada pieza se corre según lo que sobresale
// (la nariz más que los ojos, los ojos más que la cara) y la que se aleja se angosta. De frente, todo queda igual.
const RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const LOOK = 24; // grados que gira la cabeza con tx = 1
export const wrap = (a) => ((((a + 180) % 360) + 360) % 360) - 180;
const angle = (x, r) => Math.asin(clamp(x / r, -1, 1)) / RAD;
export const slide = (x, r, a) => (a ? r * Math.sin(clamp(angle(x, r) + a, -90, 90) * RAD) : x);
// Pieza de centro x y medio ancho w sobre una bola de radio r girada `a` grados: dónde queda, cuánto se angosta y si se ve
export function onBall(x, w, r, a) {
  if (!a) return { x, k: 1, on: true };
  const [l, h] = [slide(x - w, r, a), slide(x + w, r, a)];
  return { x: (l + h) / 2, k: (h - l) / (2 * w), on: h - l > 0.24 * w };
}
export const headYaw = (q) => wrap(q.yw + q.tx * LOOK);
export const bodyYaw = (q) => wrap(q.yw + (q.yb || 0));
