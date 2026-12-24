// Guarda en .env.local la clave secreta de Supabase que acabas de copiar (portapapeles de Windows), sin mostrarla, y hace una copia.
//   npm run copia:clave
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const ps = (command) => execFileSync('powershell.exe', ['-NoProfile', '-Command', command], { encoding: 'utf8' });
// Se busca dentro de lo copiado: al seleccionar a mano suele venir texto de más. Una clave tapada con puntos sale corta y no pasa.
const key = ps('Get-Clipboard -Raw').match(/sb_secret_[\w-]{25,}/)?.[0];
if (!key) {
  console.error('Lo que está copiado no trae la clave completa (empieza con sb_secret_). Toca el ojito, selecciónala entera, cópiala y repite.');
  process.exit(1);
}
const old = existsSync('.env.local') ? readFileSync('.env.local', 'utf8') : '';
const rest = old.split(/\r?\n/).filter((line) => line && !/^\s*SUPABASE_SECRET_KEY\s*=/.test(line));
writeFileSync('.env.local', `${[...rest, `SUPABASE_SECRET_KEY=${key}`].join('\n')}\n`);
ps('Set-Clipboard -Value " "');
console.log('Clave guardada en .env.local. También la quité del portapapeles.');
