// Cuentas de movimiento que comparten la portada y la historia.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const part = (t, a, b) => clamp((t - a) / (b - a));
export const glide = (u) => u * u * u * (10 - 15 * u + 6 * u * u);
export const back = (u) => { const v = u - 1; return 1 + 2.4 * v * v * v + 1.4 * v * v; };
export const mix = (a, b, u) => a + (b - a) * u;
export const go = (t, a, b) => glide(part(t, a, b));
