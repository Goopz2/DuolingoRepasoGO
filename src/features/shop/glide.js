// Deslizamiento del podio de niveles, con cámara. Un solo número (pos, el escalón que está en el centro) decide el lado, el ancho
// y el color de cada escalón. Los escalones están fijos en su altura, como una escalera de verdad, y la cámara es la que sube o
// baja a buscarlos con un resorte: por eso llega un poquito tarde y todo se siente con peso.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Resortes: { w: rapidez, z: freno (1 = sin rebote) }
const CAMERA = { w: 11.1, z: 0.8 };
const SETTLE = { w: 12.4, z: 0.74 }; // se acomoda al soltar, con un rebote que casi no se nota
const STEP = { w: 8.6, z: 0.88 }; // flechitas y toques
const JUMP = { w: 5.2, z: 1 }; // saltos largos
const WHEEL = { w: 13, z: 1 };
export const INTRO = { w: 2.6, z: 1 };
const LEAN = { w: 10, z: 0.5 }; // los premios se ladean con el impulso
const GLIDE = 0.23; // segundos de impulso que conserva un lanzamiento
const SMALL = 0.79; // ancho de los escalones que no están en el centro

const spring = (s, goal, { w, z }, dt) => { s.v += (w * w * (goal - s.x) - 2 * z * w * s.v) * dt; s.x += s.v * dt; };
const rest = (s, goal, near, slow) => Math.abs(s.x - goal) < near && Math.abs(s.v) < slow;

export class Glide {
  // rises: cuánto sube cada escalón sobre el anterior, en pixeles
  constructor(box, rises, start, still) {
    this.box = box;
    this.still = still;
    this.items = [...box.querySelectorAll('li')].map((li) => ({ li, top: li.querySelector('.podium-top'), glow: li.querySelector('.podium-glow'), num: li.querySelector('.podium-num'), tag: li.querySelector('em') }));
    this.far = box.parentNode.querySelector('.podium-clouds');
    this.hills = box.parentNode.querySelector('.podium-hills');
    this.last = this.items.length - 1;
    this.rises = rises;
    this.high = rises;
    this.side = { x: clamp(start, 0, this.last), v: 0 };
    this.cam = { x: 0, v: 0 };
    this.lean = { x: 0, v: 0 };
    this.goal = this.side.x;
    this.pull = SETTLE;
    this.frame = 0;
    this.turn = 1;
    this.trail = [];
    this.tick = this.tick.bind(this);
    this.measure();
    this.watch = new ResizeObserver(() => this.measure());
    this.watch.observe(box);
  }

  get pos() { return this.side.x; }

  heightAt(p) {
    const q = clamp(p, 0, this.last);
    const k = Math.min(Math.floor(q), this.last - 1);
    // Más allá de las puntas la cámara no sigue subiendo
    return this.high[k] + (this.high[k + 1] - this.high[k]) * (q - k);
  }

  measure() {
    const room = this.box.clientWidth;
    this.wide = Math.round(clamp(room * 0.295, 104, 128));
    this.gap = this.wide * 0.1;
    this.pitch = (this.wide * (1 + SMALL)) / 2 + this.gap; // de un escalón al siguiente, junto al centro
    this.edge = room / 2 + this.wide;
    // Si se ven muchos escalones a la vez, la escalera sube más suave para que los de lejos no se salgan del cielo
    const soft = clamp(1 - (room - 460) / 560, 0.6, 1);
    const off = this.cam.x - this.heightAt(this.side.x);
    let h = 0;
    this.high = this.rises.map((r) => (h += r * soft));
    this.cam.x = this.heightAt(this.side.x) + (this.frame ? off : 0);
    this.box.style.setProperty('--w', `${this.wide}px`);
    this.draw();
  }

  draw() {
    const p = this.side.x;
    const near = (i) => { const d = Math.abs(p - i); return d < 1 ? (1 + Math.cos(Math.PI * d)) / 2 : 0; };
    const size = (i) => SMALL + (1 - SMALL) * near(i);
    const step = (i) => ((size(i) + size(i + 1)) * this.wide) / 2 + this.gap;
    // Se parte del escalón del centro y se van poniendo los demás hacia cada lado, con el mismo espacio entre todos
    const k = clamp(Math.round(p), 0, this.last);
    const x = (k - p) * this.pitch;
    this.place(k, x, size(k), near(k));
    for (let i = k + 1, at = x; i <= this.last; i++) { at += step(i - 1); if (!this.place(i, at, size(i), near(i))) break; }
    for (let i = k - 1, at = x; i >= 0; i--) { at -= step(i); if (!this.place(i, at, size(i), near(i))) break; }
    this.items.forEach((it, i) => { const on = it.seen === this.turn; if (on !== it.on) { it.on = on; it.li.style.opacity = on ? '' : '0'; it.li.style.pointerEvents = on ? '' : 'none'; if (!on) it.li.style.transform = `translate3d(${i < p ? -this.edge : this.edge}px, 0, 0)`; } });
    this.turn++;
    // El paisaje se mueve menos que los escalones: está más lejos
    const drop = this.still ? 0 : this.cam.x - this.heightAt(p);
    const along = -p * this.pitch;
    this.hills.style.transform = `translate3d(${((along * 0.16) % 480).toFixed(2)}px, ${(drop * 0.3 + (p / this.last) * 26).toFixed(2)}px, 0)`;
    this.far.style.transform = `translate3d(${((along * 0.07) % 480).toFixed(2)}px, ${(drop * 0.12).toFixed(2)}px, 0)`;
  }

  // Devuelve si el escalón se alcanza a ver
  place(i, x, size, near) {
    const it = this.items[i];
    if (Math.abs(x) > this.edge) return false;
    it.seen = this.turn;
    const y = this.cam.x - this.high[i];
    it.li.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${size.toFixed(4)})`;
    it.top.style.transform = `rotate(${this.lean.x.toFixed(2)}deg)`;
    if (it.tag) it.tag.style.transform = `scale(${(1 / size).toFixed(4)})`;
    it.glow.style.opacity = near.toFixed(3);
    it.num.style.opacity = near.toFixed(3);
    return true;
  }

  run() {
    if (this.frame) return;
    this.time = performance.now();
    this.box.parentNode.classList.add('is-moving');
    this.frame = requestAnimationFrame(this.tick);
  }

  tick(now) {
    // Si el celular se atrasa, avanza como mucho dos cuadros: prefiere ir más lento a dar un brinco
    const dt = clamp((now - this.time) / 1000, 0.001, 0.034);
    this.time = now;
    const before = this.shownAt ?? this.side.x;
    const n = Math.ceil(dt * 240);
    const h = dt / n;
    for (let i = 1; i <= n; i++) {
      if (!this.held) spring(this.side, this.goal, this.pull, h);
      const p = this.held ? before + ((this.side.x - before) * i) / n : this.side.x;
      spring(this.cam, this.heightAt(p), CAMERA, h);
    }
    const speed = (this.side.x - before) / dt;
    this.shownAt = this.side.x;
    for (let i = 0; i < n; i++) spring(this.lean, clamp(speed * 1.1, -9, 9), LEAN, h);
    if (!this.held && rest(this.side, this.goal, 0.002, 0.02) && rest(this.cam, this.heightAt(this.goal), 0.15, 2) && rest(this.lean, 0, 0.1, 1)) { this.land(); return; }
    this.draw();
    this.frame = requestAnimationFrame(this.tick);
  }

  // Queda quieto justo en su sitio
  land() {
    this.side = { x: this.goal, v: 0 };
    this.cam = { x: this.heightAt(this.goal), v: 0 };
    this.lean = { x: 0, v: 0 };
    this.shownAt = this.goal;
    this.draw();
    this.stop();
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.box.parentNode.classList.remove('is-moving');
  }

  to(i, pull) {
    this.goal = clamp(Math.round(i), 0, this.last);
    this.pull = pull || (Math.abs(this.goal - this.side.x) > 2.5 ? JUMP : STEP);
    this.held = false;
    if (this.still) this.land(); else this.run();
  }

  // ---------- Arrastre ----------
  grab(x) {
    this.held = true;
    this.side.v = 0;
    this.from = { x, pos: this.side.x };
    this.trail = [{ x, t: performance.now() }];
    this.run();
  }

  drag(x) {
    let p = this.from.pos - (x - this.from.x) / this.pitch;
    // En las puntas cede como liga
    if (p < 0) p = -0.55 * (1 - Math.exp(p / 0.9));
    if (p > this.last) p = this.last + 0.55 * (1 - Math.exp((this.last - p) / 0.9));
    this.side.x = p;
    const t = performance.now();
    this.trail.push({ x, t });
    while (this.trail.length > 2 && t - this.trail[0].t > 90) this.trail.shift();
  }

  release() {
    const a = this.trail[0];
    const b = this.trail[this.trail.length - 1];
    const idle = performance.now() - b.t > 80;
    const v = idle || b.t - a.t < 8 ? 0 : clamp(-(b.x - a.x) / this.pitch / ((b.t - a.t) / 1000), -24, 24);
    const p = this.side.x;
    this.side.v = p < 0 || p > this.last ? 0 : v;
    // Un empujoncito basta para pasar al siguiente
    let goal = Math.round(p + v * GLIDE);
    if (goal === Math.round(this.from.pos) && Math.abs(v) > 1.2) goal += Math.sign(v);
    goal = clamp(goal, 0, this.last);
    // Un lanzamiento frena parejo desde la velocidad que traía, sin acelerar ni pasarse
    const d = goal - p;
    const flung = Math.abs(d) > 0.8 && v * d > 0;
    this.to(goal, flung ? { w: clamp(v / d, 4.2, SETTLE.w), z: 1 } : SETTLE);
  }

  // Trackpad o rueda de lado
  wheel(dx) {
    this.held = false;
    this.free = clamp((this.wheeling ? this.free : this.side.x) + dx / this.pitch, 0, this.last);
    this.wheeling = true;
    this.goal = this.free;
    this.pull = WHEEL;
    if (this.still) this.land(); else this.run();
    clearTimeout(this.rest);
    this.rest = setTimeout(() => { this.wheeling = false; this.to(this.goal, STEP); }, 130);
  }

  dispose() { this.stop(); clearTimeout(this.rest); this.watch.disconnect(); }
}
