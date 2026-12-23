// Chispas que saltan al tocar a la mascota (corazones, estrellas, notas) y la nubecita que tapa un cambio de objeto.
const NS = 'http://www.w3.org/2000/svg';
const COLORS = ['#FFC800', '#1CB0F6', '#FF4B4B', '#58CC02', '#CE82FF'];
const SHAPES = {
  heart: (c) => `<path d="M0 -8C-6 -21 -25 -16 -22 0C-20 11 -8 16 0 25C8 16 20 11 22 0C25 -16 6 -21 0 -8Z" fill="${c}"/>`,
  star: (c) => `<path d="M0 -22L6.5 -8L22 -6.5L10.500 4L13.500 19L0 11.500L-13.500 19L-10.500 4L-22 -6.500L-6.500 -8Z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`,
  spark: (c) => `<path d="M0 -22Q3 -3 22 0Q3 3 0 22Q-3 3 -22 0Q-3 -3 0 -22Z" fill="${c}"/>`,
  note: (c) => `<g fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 14V-20L18 -13"/></g><ellipse cx="-5" cy="15" rx="9" ry="7" fill="${c}"/>`,
  puff: () => '<circle r="30" fill="#fff"/><circle r="30" fill="#E8F4FB" opacity=".55"/>'
};
const TINT = { heart: ['#FF4B4B', '#FF8FA3'], star: ['#FFC800', '#1CB0F6'], spark: COLORS, note: ['#1CB0F6', '#58CC02', '#CE82FF'], puff: ['#fff'] };
const between = (a, b) => a + Math.random() * (b - a);

export class Sparks {
  constructor(svg) {
    this.svg = svg;
    this.layer = document.createElementNS(NS, 'g');
    this.layer.setAttribute('pointer-events', 'none');
    this.list = [];
    this.attach();
  }

  // La plantilla se vuelve a dibujar a veces: la capa de chispas se coloca de nuevo encima
  attach() { this.svg.appendChild(this.layer); }

  add(kind, x, y, vx, vy, size, life, pull) {
    if (this.list.length > 40) return;
    const node = document.createElementNS(NS, 'g');
    const tint = TINT[kind];
    node.innerHTML = SHAPES[kind](tint[Math.floor(Math.random() * tint.length)]);
    this.layer.appendChild(node);
    this.list.push({ node, kind, x, y, vx, vy, size, life, pull, t: 0, turn: kind === 'puff' ? 0 : between(-25, 25), spin: kind === 'star' ? between(-160, 160) : between(-30, 30) });
    this.draw(this.list[this.list.length - 1]);
  }

  // k: tamaño del personaje, para que en el peluche salgan más chicas
  burst(kind, [x, y], count = 6) {
    const k = this.svg.viewBox.baseVal.width < 300 ? 0.5 : 1;
    for (let i = 0; i < count; i += 1) {
      const a = ((i + between(0.1, 0.9)) / count) * Math.PI * 2;
      const v = between(150, 270) * k;
      this.add(kind, x, y, Math.cos(a) * v, Math.sin(a) * v - 110 * k, between(0.7, 1.15) * k, between(0.65, 1), (kind === 'heart' || kind === 'note' ? -60 : 420) * k);
    }
  }

  puff({ punch, toy }, cast) {
    const small = cast === 'toy';
    const k = small ? 0.5 : 1;
    const b = small ? toy : punch;
    const [x, y] = [(b.headW[0] + b.root.x) / 2, (b.headW[1] + b.root.y) / 2];
    for (let i = 0; i < 9; i += 1) {
      const a = (i / 9) * Math.PI * 2;
      this.add('puff', x + Math.cos(a) * 56 * k, y + Math.sin(a) * 60 * k, Math.cos(a) * 120 * k, Math.sin(a) * 100 * k - 20 * k, between(0.95, 1.5) * k, between(0.38, 0.55), 0);
    }
  }

  step(dt) {
    if (!this.list.length) return;
    this.list = this.list.filter((p) => {
      p.t += dt;
      if (p.t >= p.life) { p.node.remove(); return false; }
      const drag = 1 - Math.min(1, dt * 3);
      p.vx *= drag;
      p.vy = p.vy * drag + p.pull * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.turn += p.spin * dt;
      this.draw(p);
      return true;
    });
  }

  draw(p) {
    const k = p.t / p.life;
    const grow = Math.min(1, 0.4 + k * 6) * (p.kind === 'puff' ? 1 + k * 0.3 : 1);
    p.node.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.turn.toFixed(1)}) scale(${(p.size * grow).toFixed(3)})`);
    p.node.setAttribute('opacity', Math.min(1, (1 - k) * 2.2).toFixed(2));
  }
}
