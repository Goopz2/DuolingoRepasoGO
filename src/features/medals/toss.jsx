import { createRoot } from 'react-dom/client';
import { Medal, MedalBack } from './Medal';

export const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// La medalla sale lanzada, da vueltas como una moneda y se pega en el avatar.
// target: función que devuelve el avatar de destino (puede no estar en pantalla).
export function tossMedal({ id, from, target, onLand }) {
  const goal = target?.();
  if (!goal || calm()) { onLand(); return; }
  goal.scrollIntoView({ block: 'center', behavior: 'smooth' });
  const zoom = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  const size = from.width / zoom;
  const fly = document.createElement('div');
  fly.className = 'medal-fly'; fly.style.width = fly.style.height = `${size}px`;
  document.body.append(fly);
  const root = createRoot(fly);
  root.render(<div className="medal-coin"><div><Medal id={id} size="100%" still /></div><div className="is-flip"><MedalBack id={id} size="100%" /></div></div>);
  const x0 = (from.left + from.width / 2) / zoom; const y0 = (from.top + from.height / 2) / zoom;
  const start = performance.now(); const TIME = 1050;
  const step = (now) => {
    const t = Math.min(1, (now - start) / TIME);
    const r = goal.getBoundingClientRect(); // se mide en cada cuadro por si la página se mueve
    const x1 = (r.right - r.width * 0.16) / zoom; const y1 = (r.top + r.height * 0.18) / zoom;
    const end = (r.width * 0.46) / zoom / size;
    const go = t * t * (3 - 2 * t);
    const peak = Math.max(size * 0.5, Math.min(y0, y1) - 110); // sube sin salirse de la pantalla
    const lift = 2 * peak - (y0 + y1) / 2;
    const y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * lift + t * t * y1;
    const scale = t < 0.2 ? 1 + t * 0.6 : 1.12 + (end - 1.12) * ((t - 0.2) / 0.8) ** 1.35;
    fly.style.transform = `translate3d(${x0 + (x1 - x0) * go - size / 2}px, ${y - size / 2}px, 0) scale(${scale})`;
    fly.firstChild?.style.setProperty('transform', `perspective(900px) rotateZ(${Math.sin(t * Math.PI) * 18}deg) rotateY(${(1 - (1 - t) ** 1.7) * 1080}deg)`);
    if (t < 1) { requestAnimationFrame(step); return; }
    onLand();
    const ring = document.createElement('div'); ring.className = 'medal-ring'; ring.style.left = `${x1}px`; ring.style.top = `${y1}px`; document.body.append(ring);
    goal.animate([{ transform: 'none' }, { transform: 'scale(1.14, .84) rotate(-3deg)', offset: 0.18 }, { transform: 'scale(.92, 1.1) rotate(2deg)', offset: 0.42 }, { transform: 'scale(1.04, .97)', offset: 0.68 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' });
    setTimeout(() => { root.unmount(); fly.remove(); }, 60);
    setTimeout(() => ring.remove(), 800);
  };
  requestAnimationFrame(step);
}
