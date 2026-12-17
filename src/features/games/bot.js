// Rival de ajedrez. Usa los métodos internos de chess.js 1.4.0 (versión fijada en package.json):
// los públicos calculan la notación de cada jugada y serían cien veces más lentos.
import { Chess } from 'chess.js';

const VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const MATE = 100000;

// Puntaje a favor de quien juega
function score(g) {
  let total = 0;
  for (let i = 0; i < 120; i += 1) {
    if (i & 0x88) { i += 7; continue; }
    const p = g._board[i];
    if (!p) continue;
    const row = i >> 4; const col = i & 7;
    const center = 7 - Math.abs(3.5 - row) - Math.abs(3.5 - col);
    let v = VALUE[p.type];
    if (p.type === 'p') v += (p.color === 'w' ? 6 - row : row - 1) * 8 + (col > 2 && col < 5 ? 12 : 0);
    else if (p.type === 'n' || p.type === 'b') v += center * 7 - (row === (p.color === 'w' ? 7 : 0) ? 14 : 0);
    else if (p.type === 'k') v += (col > 5 || col < 3) ? 14 : 0;
    else if (p.type === 'q') v += center * 2;
    total += p.color === g._turn ? v : -v;
  }
  return total;
}
const gain = (m) => (m.captured ? VALUE[m.captured] * 10 - VALUE[m.piece] : 0) + (m.promotion === 'q' ? 8000 : 0);
const sorted = (g) => g._moves({ legal: true }).sort((a, b) => gain(b) - gain(a));

function search(g, depth, alpha, beta, clock) {
  if (Date.now() > clock.end) { clock.out = true; return 0; }
  // Al llegar al límite se siguen solo las capturas, para no dejar piezas colgadas.
  if (depth <= 0) {
    const base = score(g);
    if (base >= beta || depth < -3) return base;
    alpha = Math.max(alpha, base);
  }
  const moves = sorted(g);
  if (!moves.length) return g.isCheck() ? -MATE - depth : 0;
  for (const m of moves) {
    if (depth <= 0 && !m.captured) continue;
    g._makeMove(m);
    const v = -search(g, depth - 1, -beta, -alpha, clock);
    g._undoMove();
    if (clock.out) return 0;
    if (v >= beta) return v;
    if (v > alpha) alpha = v;
  }
  return alpha;
}

const name = (sq) => 'abcdefgh'[sq & 7] + (8 - (sq >> 4));
const uci = (m) => ({ from: name(m.from), to: name(m.to), promotion: m.promotion });

// level 1: se distrae seguido · 2: ve dos jugadas · 3: piensa hasta cuatro
export function think(fen, level, ms = 900) {
  const g = new Chess(fen);
  const moves = sorted(g);
  if (!moves.length) return null;
  if (level === 1 && Math.random() < 0.45) return uci(moves[Math.floor(Math.random() * moves.length)]);
  const clock = { end: Date.now() + ms };
  let best = moves[0];
  let order = moves;
  for (let depth = 1; depth <= [1, 2, 4][level - 1]; depth += 1) {
    const rated = [];
    let alpha = -Infinity;
    for (const m of order) {
      g._makeMove(m);
      // Un poco de azar entre jugadas casi iguales, para que no repita siempre la misma partida.
      const v = -search(g, depth - 1, -Infinity, -alpha + 12, clock) + Math.random() * 10;
      g._undoMove();
      if (clock.out) break;
      rated.push([v, m]);
      alpha = Math.max(alpha, v);
    }
    if (clock.out) break;
    rated.sort((a, b) => b[0] - a[0]);
    [, best] = rated[0];
    order = rated.map(([, m]) => m);
  }
  return uci(best);
}
