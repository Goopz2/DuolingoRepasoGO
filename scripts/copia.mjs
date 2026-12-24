// Copia de seguridad de la base de datos de Repaso GO en esta computadora.
//   npm run copia                          guarda todo en copias/AAAA-MM-DD_HHMM.json
//   npm run copia -- --devolver <archivo>  repone SOLO lo que falte (nunca pisa ni borra lo que ya está)
// Necesita SUPABASE_SECRET_KEY en .env.local (Supabase > Project Settings > API Keys > Secret keys).
// Esa clave abre toda la base: no se sube a GitHub, no se comparte y no lleva el prefijo VITE_.
// Las copias tienen datos personales: guárdalas en un lugar privado.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Tabla y columnas de su clave. El orden importa al devolver: primero lo que otras tablas necesitan.
export const TABLES = [
  ['profiles', 'id'], ['progress', 'user_id,course_id'], ['custom_courses', 'user_id,id'],
  ['classes', 'id'], ['class_members', 'class_id,student_id'], ['class_answers', 'id'],
  ['exams', 'id'], ['exam_submissions', 'id'], ['aportes', 'id'], ['aporte_submissions', 'id']
];
const PAGE = 500;

export function client(url, key, http = fetch) {
  const headers = { apikey: key, 'Content-Type': 'application/json', ...(key.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}) };
  const call = async (path, options = {}) => {
    const r = await http(`${url}${path}`, { ...options, headers: { ...headers, ...options.headers } });
    if (!r.ok) throw new Error(`${path.split('?')[0]} respondió ${r.status}: ${(await r.text()).slice(0, 200)}`);
    return r;
  };
  return {
    async rows(table, order) {
      const out = [];
      for (;;) {
        const r = await call(`/rest/v1/${table}?select=*&order=${order}&limit=${PAGE}&offset=${out.length}`, { headers: { Prefer: 'count=exact' } });
        const list = await r.json();
        out.push(...list);
        const total = Number(r.headers.get('content-range')?.split('/')[1]);
        if (out.length >= total || !list.length) {
          if (out.length !== total) throw new Error(`${table}: se leyeron ${out.length} de ${total} filas. Vuelve a intentarlo.`);
          return out;
        }
      }
    },
    async users() {
      const out = [];
      for (let page = 1; ; page += 1) {
        const { users } = await (await call(`/auth/v1/admin/users?page=${page}&per_page=200`)).json();
        out.push(...users);
        if (users.length < 200) return out;
      }
    },
    addUser: (u) => call('/auth/v1/admin/users', { method: 'POST', body: JSON.stringify({ id: u.id, email: u.email, email_confirm: Boolean(u.email_confirmed_at), user_metadata: u.user_metadata }) }),
    async addMissing(table, order, rows) {
      let added = 0;
      for (let i = 0; i < rows.length; i += PAGE) {
        const r = await call(`/rest/v1/${table}?on_conflict=${order}`, { method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=representation' }, body: JSON.stringify(rows.slice(i, i + PAGE)) });
        added += (await r.json()).length;
      }
      return added;
    }
  };
}

export async function backup(db) {
  const copy = { app: 'repaso-go', version: 1, date: new Date().toISOString(), users: await db.users(), tables: {} };
  for (const [table, order] of TABLES) copy.tables[table] = await db.rows(table, order);
  return copy;
}

export async function restore(db, copy, log = () => {}) {
  if (copy.app !== 'repaso-go' || copy.version !== 1) throw new Error('Ese archivo no es una copia de Repaso GO.');
  const here = new Set((await db.users()).map((u) => u.id));
  const missing = copy.users.filter((u) => !here.has(u.id));
  for (const u of missing) await db.addUser(u);
  log(`Cuentas repuestas: ${missing.length}${missing.length ? ' (entran con Google o con «Olvidé mi contraseña»)' : ''}`);
  for (const [table, order] of TABLES) log(`${table}: ${await db.addMissing(table, order, copy.tables[table] || [])} filas repuestas`);
}

async function main() {
  const env = {};
  for (const file of ['.env', '.env.local']) try {
    for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) { const m = line.match(/^\s*([A-Z_]+)\s*=\s*"?([^"]*?)"?\s*$/); if (m) env[m[1]] = m[2]; }
  } catch { /* ese archivo no existe */ }
  const key = process.env.SUPABASE_SECRET_KEY || env.SUPABASE_SECRET_KEY;
  if (!key) throw new Error('Falta SUPABASE_SECRET_KEY en .env.local. Está en Supabase > Project Settings > API Keys.');
  const db = client(env.VITE_SUPABASE_URL || 'https://scoqtzzggwpbmdxpwens.supabase.co', key);
  const at = process.argv.indexOf('--devolver');
  if (at > 0) { await restore(db, JSON.parse(readFileSync(process.argv[at + 1], 'utf8')), console.log); return; }
  const copy = await backup(db);
  mkdirSync('copias', { recursive: true });
  const file = `copias/${new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16).replace('T', '_').replace(':', '')}.json`;
  writeFileSync(file, JSON.stringify(copy));
  JSON.parse(readFileSync(file, 'utf8')); // se puede volver a leer
  console.log(`Copia guardada en ${file}\n- cuentas: ${copy.users.length}\n${TABLES.map(([t]) => `- ${t}: ${copy.tables[t].length}`).join('\n')}`);
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) main().catch((e) => { console.error(e.message); process.exit(1); });
