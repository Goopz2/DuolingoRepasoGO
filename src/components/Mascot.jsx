import { useEffect, useId, useRef } from 'react';
import { Player } from '../mascot/engine';
import { paint, markup } from '../mascot/draw';
import { CLIPS } from '../mascot/clips';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Un solo reloj mueve todas las mascotas que están a la vista.
const live = new Set();
let frame = 0;
let last = 0;
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  live.forEach((step) => step(dt));
  frame = live.size ? requestAnimationFrame(loop) : 0;
}
function start(step) {
  live.add(step);
  if (!frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
  return () => live.delete(step);
}

// Dibuja la plantilla una vez y después solo toca los atributos que cambian.
class Stage {
  constructor(svg, clip, uid) {
    this.svg = svg;
    this.uid = uid;
    this.player = new Player(clip);
    this.build(clip);
  }

  build(clip) {
    const { cast = 'both', extra = '', still: at } = CLIPS[clip];
    this.cast = cast;
    this.extra = extra;
    if (still()) this.player.seek(this.player.clock + (at || 0));
    const view = paint(this.player.skeleton, cast);
    this.svg.innerHTML = markup(view, this.uid, extra);
    this.nodes = new Map();
    this.svg.querySelectorAll('[data-k]').forEach((n) => {
      const list = this.nodes.get(n.dataset.k) || [];
      list.push(n);
      this.nodes.set(n.dataset.k, list);
    });
    this.values = {};
    this.order = `${view.order}|${view.toyOrder}`;
  }

  play(clip) {
    const { cast = 'both', extra = '' } = CLIPS[clip];
    this.player.set(clip);
    if (still() || cast !== this.cast || extra !== this.extra) this.build(clip);
  }

  step(dt) {
    const { out, order, toyOrder } = paint(this.player.tick(dt), this.cast);
    for (const key in out) {
      const nodes = this.nodes.get(key);
      if (!nodes) continue;
      const old = this.values[key] || (this.values[key] = {});
      const next = out[key];
      for (const a in next) if (old[a] !== next[a]) { old[a] = next[a]; nodes.forEach((n) => n.setAttribute(a, next[a])); }
    }
    const now = `${order}|${toyOrder}`;
    if (now !== this.order) {
      this.order = now;
      const put = (parent, keys) => keys.forEach((k) => parent.appendChild(this.nodes.get(k)[0]));
      if (toyOrder.length) put(this.nodes.get('t.root')[0], toyOrder);
      put(this.nodes.get('cast')[0], order);
    }
  }
}

// Punch y su peluche articulados. `clip` es el nombre de una actuación de mascot/clips.js;
// al cambiarlo, el personaje pasa de una pose a la otra sin cortes.
export default function Mascot({ clip, className = '', box, title }) {
  const svg = useRef(null);
  const stage = useRef(null);
  const playing = useRef(clip);
  const uid = `m${useId().replace(/\W/g, '')}`;
  const view = box || CLIPS[clip].box;

  useEffect(() => {
    const s = new Stage(svg.current, playing.current, uid);
    stage.current = s;
    if (still()) return () => { stage.current = null; };
    let stop = null;
    const watch = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stop) stop = start((dt) => s.step(dt));
      else if (!e.isIntersecting && stop) { stop(); stop = null; }
    }, { rootMargin: '80px' });
    watch.observe(svg.current);
    return () => { watch.disconnect(); stop?.(); stage.current = null; };
  }, [uid]);

  useEffect(() => {
    if (playing.current === clip) return;
    playing.current = clip;
    stage.current?.play(clip);
  }, [clip]);

  return <svg ref={svg} className={`mascot ${className}`} viewBox={view.join(' ')} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} />;
}
