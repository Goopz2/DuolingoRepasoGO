// Dónde está el dedo o el ratón, para que Punch lo siga con la mirada.
// Una sola escucha para todas las mascotas de la página.
export const pointer = { x: 0, y: 0, at: -1e9, touch: false, turn: 0 };
let active = 0;
const now = () => performance.now();

function move(e) {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.at = now();
  pointer.touch = e.pointerType !== 'mouse';
  pointer.turn += 1;
}
const scroll = () => { pointer.turn += 1; };

export function follow() {
  if (!active) {
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', move, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true, capture: true });
  }
  active += 1;
  return () => {
    active -= 1;
    if (active) return;
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerdown', move);
    window.removeEventListener('scroll', scroll, { capture: true });
  };
}
// La mirada se cansa: tras un rato sin moverse el dedo, vuelve a lo suyo
export const watching = () => now() - pointer.at < (pointer.touch ? 1700 : 2600);
