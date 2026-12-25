// Pone un dibujo SVG (texto) en la página tocando solo lo que cambió desde el cuadro anterior.
const NS = 'http://www.w3.org/2000/svg';
const TAG = /<(\/?)(\w+)([^>]*?)(\/?)>([^<]*)/g;
const ATTR = /([\w:-]+)="([^"]*)"/g;

function read(svg) {
  const root = { kids: [] };
  const stack = [root];
  for (const [, close, tag, attrs, self, text] of svg.matchAll(TAG)) {
    if (close) { stack.pop(); continue; }
    const node = { tag, attrs, text, kids: [] };
    if (!attrs.includes('display="none"')) stack[stack.length - 1].kids.push(node); // lo escondido ni se crea
    if (!self) stack.push(node);
  }
  return root;
}
function dress(el, attrs, before = '') {
  if (attrs === before) return;
  const old = new Map([...before.matchAll(ATTR)].map((m) => [m[1], m[2]]));
  for (const [, name, value] of attrs.matchAll(ATTR)) {
    if (old.get(name) !== value) el.setAttribute(name, value);
    old.delete(name);
  }
  old.forEach((_, name) => el.removeAttribute(name));
}
function make(node) {
  const el = document.createElementNS(NS, node.tag);
  dress(el, node.attrs);
  if (node.tag === 'text') el.textContent = node.text;
  node.kids.forEach((kid) => el.appendChild(make(kid)));
  return el;
}
function update(el, before, now) {
  const olds = [...el.childNodes];
  now.kids.forEach((kid, i) => {
    const was = before.kids[i];
    if (!was) el.appendChild(make(kid));
    else if (was.tag !== kid.tag) el.replaceChild(make(kid), olds[i]);
    else {
      dress(olds[i], kid.attrs, was.attrs);
      if (kid.tag === 'text') { if (kid.text !== was.text) olds[i].textContent = kid.text; } else update(olds[i], was, kid);
    }
  });
  for (let i = now.kids.length; i < olds.length; i += 1) el.removeChild(olds[i]);
}
export function canvas(el) {
  let last = { kids: [] };
  el.replaceChildren();
  return (svg) => { const now = read(svg); update(el, last, now); last = now; };
}
