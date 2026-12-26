import { useContext, useEffect, useId, useRef } from 'react';
import { Player, canPause, seenAt } from '../mascot/engine';
import { paint, markup } from '../mascot/draw';
import { CLIPS } from '../mascot/clips';
import { dress } from '../mascot/wear';
import { Look } from '../mascot/cast';
import { Sparks } from '../mascot/sparks';
import { partAt } from '../mascot/play';
import { follow as followPointer, pointer, watching } from '../mascot/pointer';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Un solo reloj mueve todas las mascotas que están a la vista.
const live = new Set();
let frame = 0;
let last = 0;
// En equipos lentos cada mascota se dibuja la mitad de las veces (unas 30 por segundo), por turnos.
// El movimiento va por el reloj, así que dura lo mismo; lo que se gana queda para la app.
let calm = false;
let slow = 0; // cuadros lentos menos cuadros a tiempo, de los últimos segundos
const HALF = 0.03;
function loop(now) {
  const gap = (now - last) / 1000;
  const dt = Math.min(0.1, gap);
  last = now;
  if (!calm && gap < 0.25) { slow = Math.max(0, slow + (gap > 0.021 ? 1 : -1)); calm = slow > 60; }
  live.forEach((it) => {
    it.wait += dt;
    if (calm && it.wait < HALF) return;
    // Lo que queda tapado por una lección u otra pantalla descansa
    it.look -= it.wait;
    if (it.look <= 0) { it.look = 0.3; it.hidden = !it.inLayer && !!document.querySelector('.layer'); }
    if (!it.hidden) it.step(it.wait);
    it.wait = 0;
  });
  frame = live.size ? requestAnimationFrame(loop) : 0;
}
function start(step, svg) {
  const it = { step, wait: (live.size % 2) * 0.016, look: 0, hidden: false, inLayer: !!svg.closest('.layer') };
  live.add(it);
  if (!frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
  return () => live.delete(it);
}

// Dibuja la plantilla una vez y después solo toca los atributos que cambian.
class Stage {
  constructor(svg, clip, uid, outfit, alive, pace) {
    this.svg = svg;
    this.outfit = outfit;
    this.uid = uid;
    this.home = clip;
    this.player = new Player(clip, { live: alive });
    this.alive = alive;
    this.pace = pace;
    this.player.breath = pace === 'breathe';
    this.reacting = null;
    this.build(clip);
    if (alive) this.sparks = new Sparks(svg);
    if (alive || pace) {
      this.player.onEnd = (name) => {
        if (this.reacting?.hold) return null;
        const back = !!this.reacting;
        this.reacting = null;
        const to = this.after(name, back);
        return to === name ? null : to;
      };
    }
  }

  // Qué sigue al terminar una vuelta. pace: 'once' actúa una vez y descansa; 'breathe' actúa, descansa unos segundos y repite.
  after(name, back) {
    const { home, pace } = this;
    if (!pace) return home;
    const idle = home === 'levelup' ? 'proud' : (CLIPS[home].cast || 'both') === 'toy' ? 'toyRest' : 'rest';
    if (pace === 'once') { if (!back) this.done = true; return this.done ? idle : home; }
    if (canPause(home) || CLIPS[home].wear || CLIPS[home].base?.[2]?.prop) return home;
    return name === home && !back ? idle : home;
  }

  build(clip) {
    const { cast = 'both', extra = '', still: at, wear: needs } = CLIPS[clip];
    const wear = dress(this.outfit, needs);
    this.now = clip;
    this.wear = wear;
    this.worn = JSON.stringify(wear);
    this.cast = cast;
    this.extra = extra;
    if (still()) this.player.seek(this.player.clock + seenAt(clip, at || 0));
    const view = paint(this.player.skeleton, cast, wear, extra);
    this.svg.innerHTML = markup(view, this.uid, extra, wear);
    this.nodes = new Map();
    this.svg.querySelectorAll('[data-k]').forEach((n) => {
      const list = this.nodes.get(n.dataset.k) || [];
      list.push(n);
      this.nodes.set(n.dataset.k, list);
    });
    this.values = {};
    this.order = `${view.order}|${view.toyOrder}|${view.overOrder}`;
    this.sparks?.attach();
  }

  // Vuelve a dibujar la plantilla solo si la actuación nueva usa otra ropa, otro personaje u otros efectos.
  adapt(clip) {
    const { cast = 'both', extra = '', wear } = CLIPS[clip];
    this.now = clip;
    if (still() || cast !== this.cast || extra !== this.extra || JSON.stringify(dress(this.outfit, wear)) !== this.worn) this.build(clip);
  }

  play(clip, outfit) {
    this.outfit = outfit;
    this.home = clip;
    this.done = false;
    this.reacting = null;
    this.player.set(clip);
    this.adapt(clip);
  }

  // Reacción a un toque. Con hold se queda haciéndola hasta release().
  react(clip, hold = false) {
    this.reacting = { hold };
    this.player.set(clip, 0.16);
    this.adapt(clip);
    if (!still()) return;
    clearTimeout(this.back);
    this.back = setTimeout(() => { this.reacting = null; this.player.set(this.home); this.build(this.home); }, 2200);
  }

  release() { if (this.reacting) this.reacting.hold = false; }

  // De la pantalla al dibujo
  point(x, y) {
    const m = this.svg.getScreenCTM();
    if (!m) return [0, 0];
    const p = new DOMPoint(x, y).matrixTransform(m.inverse());
    return [p.x, p.y];
  }

  partAt(x, y) { return partAt(this.player.skeleton, this.cast, this.point(x, y)); }

  // Altura de la coronilla en la pantalla, para poner el globo encima
  headTop() {
    const toy = this.cast === 'toy';
    const [x, y] = (toy ? this.player.skeleton.toy : this.player.skeleton.punch).headW;
    const m = this.svg.getScreenCTM();
    return m ? new DOMPoint(x, y - (toy ? 104 : 205)).matrixTransform(m).y : 0;
  }

  burst(kind, at, count) { if (!still()) this.sparks?.burst(kind, at, count); }

  dispose() { clearTimeout(this.back); }

  // Mira al dedo o al ratón mientras se mueve
  watch() {
    if (!watching()) { this.player.look = null; return; }
    if (this.turn === pointer.turn && this.player.look) return;
    this.turn = pointer.turn;
    this.player.look = this.point(pointer.x, pointer.y);
  }

  step(dt) {
    if (this.alive) this.watch();
    const clock = this.player.clock;
    const skeleton = this.player.tick(dt);
    if (this.player.clock === clock && !this.sparks?.list.length) return; // en pantallas de 120 Hz, entre paso y paso no cambia nada
    if ((this.alive || this.pace) && this.player.name !== this.now) {
      const before = `${this.prop}|${JSON.stringify([this.wear.p?.hat, this.wear.t?.hat])}`;
      this.adapt(this.player.name);
      this.prop = this.player.pose['s.prop'];
      // Al sacar o guardar un objeto o un gorro, una nubecita tapa el cambio
      if (before !== `${this.prop}|${JSON.stringify([this.wear.p?.hat, this.wear.t?.hat])}`) this.sparks?.puff(skeleton, this.cast);
    } else this.prop = this.player.pose['s.prop'];
    this.sparks?.step(dt);
    const { out, order, toyOrder, overOrder } = paint(skeleton, this.cast, this.wear, this.extra);
    for (const key in out) {
      const nodes = this.nodes.get(key);
      if (!nodes) continue;
      const old = this.values[key] || (this.values[key] = {});
      const next = out[key];
      // Lo que no se ve solo se apaga: el resto se pone al día cuando vuelve a aparecer
      if (next.display === 'none') { if (old.display !== 'none') { old.display = 'none'; nodes.forEach((n) => n.setAttribute('display', 'none')); } continue; }
      for (const a in next) if (old[a] !== next[a]) { old[a] = next[a]; nodes.forEach((n) => n.setAttribute(a, next[a])); }
    }
    const now = `${order}|${toyOrder}|${overOrder}`;
    if (now !== this.order) {
      this.order = now;
      const put = (parent, keys) => keys.forEach((k) => parent.appendChild(this.nodes.get(k)[0]));
      if (toyOrder.length) { put(this.nodes.get('t.root')[0], toyOrder); put(this.nodes.get('t.over')[0], overOrder); }
      put(this.nodes.get('cast')[0], order);
    }
  }
}

// Punch y su peluche articulados. `clip` es el nombre de una actuación de mascot/clips.js;
// al cambiarlo, el personaje pasa de una pose a la otra sin cortes. `outfit` es un conjunto de mascot/wear.js;
// si no se indica, lleva el de la lección en curso.
// `pace` da el ritmo: 'once' actúa una sola vez y se queda tranquilo; 'breathe' alterna actuación y descanso.
// Con `alive` sigue el dedo, descansa entre vuelta y vuelta y reacciona al tocarlo; lo usa Punch.jsx.
export default function Mascot({ clip, outfit, className = '', box, title, alive = false, pace, button, stageRef, ...events }) {
  const look = useContext(Look);
  const worn = outfit === undefined ? look : outfit;
  const svg = useRef(null);
  const stage = useRef(null);
  const playing = useRef(null);
  const uid = `m${useId().replace(/\W/g, '')}`;
  const view = box || CLIPS[clip].box;

  useEffect(() => {
    const node = svg.current;
    const s = new Stage(node, clip, uid, worn, alive, pace);
    stage.current = s;
    if (stageRef) stageRef.current = s;
    if (import.meta.env.DEV) svg.current.stage = s; // para las pruebas
    playing.current = `${clip}|${worn}`;
    const unfollow = alive ? followPointer() : null;
    const end = () => { unfollow?.(); s.dispose(); stage.current = null; if (stageRef) stageRef.current = null; };
    if (still()) return end;
    let stop = null;
    const watch = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stop) stop = start((dt) => s.step(dt), node);
      else if (!e.isIntersecting && stop) { stop(); stop = null; }
    }, { rootMargin: '80px' });
    watch.observe(svg.current);
    return () => { watch.disconnect(); stop?.(); end(); };
    // La actuación inicial se toma al montar; los cambios los aplica el efecto de abajo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid, alive]);

  useEffect(() => {
    if (playing.current === `${clip}|${worn}`) return;
    playing.current = `${clip}|${worn}`;
    stage.current?.play(clip, worn);
  }, [clip, worn]);

  const role = button ? { role: 'button', tabIndex: 0, 'aria-label': button } : title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true };
  return <svg ref={svg} className={`mascot ${className}`} viewBox={view.join(' ')} {...role} {...events} />;
}
