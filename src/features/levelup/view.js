// Qué trozo del dibujo se ve según la pantalla. Empieza mostrando la toma entera y al final la cámara
// se acomoda para dejarle sitio al premio y al botón.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const TALL = 1080 / 1920;
const LIFT = [6, 6.8]; // segundos en que se acomoda

export function framing(width, height, panel, aside) {
  const shape = width / height;
  const w = shape < TALL ? clamp(2160 * shape, 960, 1080) : (1920 - 220 * clamp((shape - 0.6) / 0.6, 0, 1)) * shape;
  const h = w / shape;
  const from = { x: 540 - w / 2, y: (1920 - h) * (shape < TALL ? 0.45 : 0.5) };
  const room = 1450 + (panel * h) / height - h; // el número termina en 1420: el panel va justo debajo
  const to = aside ? { x: 540 - w / 4, y: 60 } : { x: from.x, y: clamp(room, from.y, 360) };
  return { w, h, from, to, off: Math.max(0, (w - 1080) / 2) };
}
export function lens({ w, h, from, to, off }, t, lite) {
  const k = clamp((t - LIFT[0]) / (LIFT[1] - LIFT[0]), 0, 1);
  const e = k * k * (3 - 2 * k);
  return { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w, h, off, lite };
}
