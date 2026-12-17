// Decide si el código cumple el reto. `exec` ejecuta de verdad (worker en la app, Node en las pruebas).
const clean = (v) => String(v ?? '').replace(/\r/g, '').split('\n').map((l) => l.trimEnd()).join('\n').trim();
const grid = (t) => JSON.stringify((t || []).map((x) => x.values));

export async function judge(item, code, exec) {
  for (const [source, hint] of item.must || []) {
    if (!new RegExp(source, 'i').test(code)) return { ok: false, out: '', checks: [], error: null, hint };
  }
  const r = await exec(code, (item.tests || []).map(([call]) => call));
  if (r.error) return { ok: false, ...r, checks: [] };
  if (item.lang === 'sql') {
    const want = await exec(item.sol, []);
    const sorted = /order\s+by/i.test(item.sol);
    const key = (t) => (sorted ? grid(t) : JSON.stringify((t || []).map((x) => x.values.map((v) => JSON.stringify(v)).sort())));
    const ok = key(r.tables) === key(want.tables);
    return { ok, ...r, checks: [], hint: ok ? null : !r.tables?.length ? 'Tu consulta no devolvió ninguna fila.' : sorted ? 'El resultado no coincide. Revisa las columnas, las filas y el orden.' : 'El resultado no coincide. Revisa las columnas y la condición.' };
  }
  const checks = (item.tests || []).map(([call, want], i) => ({ call, want: String(want), got: clean(r.results?.[i]), ok: clean(r.results?.[i]) === clean(want) }));
  if (item.out != null) checks.push({ call: null, want: item.out, got: clean(r.out), ok: clean(r.out) === clean(item.out) });
  return { ok: checks.every((c) => c.ok), ...r, checks };
}
