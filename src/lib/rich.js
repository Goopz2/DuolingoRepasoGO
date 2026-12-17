// Convierte texto en piezas: negrita, código, matemáticas y palabras del glosario.
export function parseRich(text) {
  const out = [];
  const re = /\*\*(.+?)\*\*|`([^`]+)`|\$([^$]+)\$/g;
  let at = 0;
  for (const m of String(text).matchAll(re)) {
    if (m.index > at) out.push({ k: 'text', v: text.slice(at, m.index) });
    out.push(m[1] ? { k: 'bold', v: m[1] } : m[2] ? { k: 'code', v: m[2] } : { k: 'math', v: m[3] });
    at = m.index + m[0].length;
  }
  if (at < String(text).length) out.push({ k: 'text', v: String(text).slice(at) });
  return out;
}

// Matemáticas: x^2, x^{n+1}, a_1, frac(a)(b), sqrt(x)
export function parseMath(src) {
  const out = [];
  let plain = '';
  const flush = () => { if (plain) out.push({ k: 'plain', v: plain }); plain = ''; };
  const group = (i, open, close) => {
    let depth = 0;
    for (let j = i; j < src.length; j += 1) {
      if (src[j] === open) depth += 1;
      else if (src[j] === close && (depth -= 1) === 0) return [src.slice(i + 1, j), j + 1];
    }
    return [src.slice(i + 1), src.length];
  };
  for (let i = 0; i < src.length;) {
    if (src.startsWith('frac(', i)) {
      flush();
      const [a, j] = group(i + 4, '(', ')');
      const [b, k] = group(j, '(', ')');
      out.push({ k: 'frac', a: parseMath(a), b: parseMath(b) });
      i = k;
    } else if (src.startsWith('sqrt(', i)) {
      flush();
      const [a, j] = group(i + 4, '(', ')');
      out.push({ k: 'sqrt', a: parseMath(a) });
      i = j;
    } else if (src[i] === '^' || src[i] === '_') {
      flush();
      const k = src[i] === '^' ? 'sup' : 'sub';
      if (src[i + 1] === '{') { const [a, j] = group(i + 1, '{', '}'); out.push({ k, a: parseMath(a) }); i = j; }
      else { const m = src.slice(i + 1).match(/^-?[\d.]+|^./); out.push({ k, a: [{ k: 'plain', v: m?.[0] || '' }] }); i += 1 + (m?.[0].length || 1); }
    } else { plain += src[i]; i += 1; }
  }
  flush();
  return out;
}

const isLetter = (c) => Boolean(c) && /[\p{L}\p{N}_]/u.test(c);
const cache = new WeakMap();
function index(glossary) {
  if (cache.has(glossary)) return cache.get(glossary);
  const map = new Map();
  for (const key of Object.keys(glossary)) for (const alias of key.split('|')) map.set(alias.toLowerCase(), key);
  const names = [...map.keys()].sort((a, b) => b.length - a.length).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const found = { map, re: names.length ? new RegExp(names.join('|'), 'giu') : null };
  cache.set(glossary, found);
  return found;
}
// Parte un texto en trozos [{ v }, { v, term }]. `used` evita enlazar dos veces la misma palabra.
export function linkTerms(text, glossary, used = new Set()) {
  const { map, re } = glossary ? index(glossary) : {};
  if (!re) return [{ v: text }];
  const out = [];
  let at = 0;
  for (const m of text.matchAll(re)) {
    const end = m.index + m[0].length;
    if (m.index < at || isLetter(text[m.index - 1]) || isLetter(text[end])) continue;
    const term = map.get(m[0].toLowerCase());
    if (!term || used.has(term)) continue;
    used.add(term);
    if (m.index > at) out.push({ v: text.slice(at, m.index) });
    out.push({ v: m[0], term });
    at = end;
  }
  if (at < text.length) out.push({ v: text.slice(at) });
  return out;
}

// Si la pregunta pide justo el significado, la palabra no se enlaza: sería regalar la respuesta.
export const asksMeaning = (q) => /(qué|cuál|cómo)\s+(es|son|significa|hace|hacen|se llama|se le dice)|para qué|definición|sirve/i.test(q || '');

// Coloreado mínimo de código
const KEYWORDS = new Set('def return if elif else for while in not and or import from as class try except finally with lambda True False None print let const var function new of typeof null undefined true false async await switch case break continue SELECT FROM WHERE ORDER BY GROUP HAVING JOIN LEFT INNER ON AS INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE AND OR NOT NULL LIKE IN BETWEEN LIMIT DESC ASC COUNT SUM AVG MIN MAX DISTINCT IS PRIMARY KEY INTEGER TEXT'.split(' '));
export function highlight(code, lang) {
  const re = lang === 'html'
    ? /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/)|("[^"]*")|(<\/?[\w-]+|\/?>|[\w-]+(?=\s*:))|(\b\d+(?:\.\d+)?(?:px|rem|em|%)?)/g
    : /(#[^\n]*|\/\/[^\n]*|--[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`[^`]*`)|([A-Za-z_]\w*)|(\b\d+(?:\.\d+)?)/g;
  const out = [];
  let at = 0;
  for (const m of code.matchAll(re)) {
    // En cada lenguaje solo cuenta su propio comentario
    if (m[1] && ((m[1][0] === '#' && lang !== 'python') || (m[1].startsWith('//') && lang !== 'js') || (m[1].startsWith('--') && lang !== 'sql'))) continue;
    const c = m[1] ? 'com' : m[2] ? 'str' : m[4] ? 'num' : lang === 'html' || KEYWORDS.has(lang === 'sql' ? m[3].toUpperCase() : m[3]) ? 'key' : null;
    if (!c) continue;
    if (m.index > at) out.push({ v: code.slice(at, m.index) });
    out.push({ c, v: m[0] });
    at = m.index + m[0].length;
  }
  if (at < code.length) out.push({ v: code.slice(at) });
  return out;
}
