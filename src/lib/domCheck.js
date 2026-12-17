// Revisa un reto de HTML y CSS sobre la vista previa.
// dom: [{ sel, n?, text?, attr?: [nombre, valor], css?: [propiedad, valor], label }]
const squash = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();

export function checkDom(item, _code, doc) {
  if (!doc?.body) return { ok: false, checks: [], hint: 'La vista previa aún está cargando. Inténtalo otra vez.' };
  const win = doc.defaultView;
  // Los colores se comparan ya calculados: «red» y «#ff0000» valen lo mismo.
  const norm = (prop, value) => { const el = doc.createElement('i'); el.style.setProperty(prop, value); el.style.display = prop === 'display' ? value : 'block'; doc.body.appendChild(el); const v = win.getComputedStyle(el).getPropertyValue(prop); el.remove(); return v; };
  const checks = item.dom.map((c) => {
    const found = [...doc.querySelectorAll(c.sel)];
    const el = found[0];
    let ok = c.n ? found.length >= c.n : Boolean(el);
    if (ok && c.text) ok = c.text === '*' ? Boolean(squash(el.textContent)) : squash(el.textContent).includes(squash(c.text));
    if (ok && c.attr) { const v = el.getAttribute(c.attr[0]); ok = c.attr[1] === '*' ? Boolean(v?.trim()) : squash(v) === squash(c.attr[1]); }
    if (ok && c.css) ok = win.getComputedStyle(el).getPropertyValue(c.css[0]) === norm(...c.css);
    if (ok && c.notCss) ok = win.getComputedStyle(el).getPropertyValue(c.notCss[0]) !== c.notCss[1];
    return { label: c.label, ok };
  });
  return { ok: checks.every((c) => c.ok), checks };
}
