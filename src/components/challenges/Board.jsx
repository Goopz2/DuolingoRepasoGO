import { useState } from 'react';

// Piezas dibujadas para Repaso GO en una cuadrícula de 45 × 45.
const SHAPES = {
  p: 'M22.5 9a6 6 0 0 0-4.2 10.3c-3 1.8-4.4 4.7-3.6 7.7h3.2c-.5 4-2.7 6.6-5.9 8.5V39h21v-3.5c-3.2-1.9-5.4-4.5-5.9-8.5h3.2c.8-3-.6-5.9-3.6-7.7A6 6 0 0 0 22.5 9Z',
  r: 'M11 8h5.5v3.5h3.5V8h5v3.5h3.5V8H34v9l-3.5 3v10l3.5 4v5H11v-5l3.5-4V20L11 17Z',
  n: 'M21 8.5 19.5 5 25 8c7.5 2 11 9 11 18 0 5-1 9-2 13H13c0-6.5 4-9.5 7.5-13.5-3 .8-5 2.5-7 4.5-2.5 1-5-1.5-5-4C11 21 12 12.5 21 8.5Z',
  b: 'M22.5 4.5a3 3 0 0 0-1.8 5.4C15.5 13.5 12.5 18 13 23c.3 2.7 1.8 4.6 3.8 6l-1.8 4.5-4.5 2V39h24v-3.5l-4.5-2-1.8-4.5c2-1.4 3.5-3.3 3.8-6 .5-5-2.5-9.5-7.7-13.1a3 3 0 0 0-1.8-5.4Z',
  q: 'M22.5 5a3 3 0 0 0-1.5 5.6l-4 10.4-6.3-8.3A2.6 2.6 0 1 0 8 13.4L12 29l1.5 4.5L11 36v3h23v-3l-2.5-2.5L33 29l4-15.6a2.6 2.6 0 1 0-2.7-.7L28 21l-4-10.4A3 3 0 0 0 22.5 5Z',
  k: 'M20.8 3.5h3.4V7h3.3v3.4h-3.3v3.3c8-1.5 14.3 2.8 13.3 9.3-.6 3.7-3.5 6.5-5.5 9.5l2 3.5v3H11v-3l2-3.5c-2-3-4.9-5.8-5.5-9.5-1-6.5 5.3-10.8 13.3-9.3v-3.3h-3.3V7h3.3Z'
};
const DETAIL = { n: 'M18.5 15.5h.01', b: 'M22.5 14.5v8M18.8 18.2h7.4', q: 'M14.5 31.5h16', k: 'M14.5 32h16M22.5 17v9', r: 'M14.5 20h16M14.5 30h16', p: 'M17.5 27h10' };
const NAMES = { p: 'peón', r: 'torre', n: 'caballo', b: 'alfil', q: 'dama', k: 'rey' };

export function Piece({ type, color }) {
  const white = color === 'w';
  return <svg className="piece" viewBox="0 0 45 45" aria-hidden="true">
    <path d={SHAPES[type]} fill={white ? '#fff' : '#4b4b4b'} stroke={white ? '#4b4b4b' : '#23262b'} strokeWidth="2" strokeLinejoin="round" />
    <path d={DETAIL[type]} fill="none" stroke={white ? '#4b4b4b' : '#cfd4da'} strokeWidth={type === 'n' ? 3.6 : 1.8} strokeLinecap="round" />
  </svg>;
}

export function readFen(fen) {
  const map = {};
  fen.split(' ')[0].split('/').forEach((row, r) => {
    let c = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) c += Number(ch);
      else { map['abcdefgh'[c] + (8 - r)] = { type: ch.toLowerCase(), color: ch === ch.toLowerCase() ? 'b' : 'w' }; c += 1; }
    }
  });
  return map;
}

// legal(casilla) → casillas a las que puede ir. Se juega tocando o arrastrando.
export default function Board({ fen, flip = false, legal, onMove, onSquare, last = [], marks = {}, bad, coords = true }) {
  const [from, setFrom] = useState(null);
  const pieces = readFen(fen);
  const targets = from && legal ? legal(from) : [];
  const files = flip ? 'hgfedcba' : 'abcdefgh';
  const ranks = flip ? '12345678' : '87654321';

  function press(sq) {
    if (onSquare) { onSquare(sq); return; }
    if (!legal) return;
    if (from && targets.includes(sq)) { setFrom(null); onMove(from, sq); return; }
    setFrom(legal(sq).length && sq !== from ? sq : null);
  }
  function drop(e) {
    if (!from || onSquare) return;
    const sq = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-sq]')?.dataset.sq;
    if (sq && sq !== from && targets.includes(sq)) { setFrom(null); onMove(from, sq); }
  }

  return <div className={`board ${bad ? 'is-bad' : ''}`} role="group" aria-label="Tablero de ajedrez" onPointerUp={drop}>
    {[...ranks].flatMap((r, y) => [...files].map((f, x) => {
      const sq = f + r;
      const p = pieces[sq];
      const dark = ('abcdefgh'.indexOf(f) + Number(r)) % 2 === 1;
      const cls = [dark ? 'dark' : 'light', from === sq && 'is-from', last.includes(sq) && 'is-last', marks[sq] && `is-${marks[sq]}`, targets.includes(sq) && (p ? 'is-capture' : 'is-target')].filter(Boolean).join(' ');
      return <button type="button" key={sq} data-sq={sq} className={cls} onPointerDown={(e) => { e.target.releasePointerCapture?.(e.pointerId); press(sq); }} onClick={(e) => { if (e.detail === 0) press(sq); }} aria-label={`${sq}${p ? `, ${NAMES[p.type]} ${p.color === 'w' ? 'blanco' : 'negro'}` : ''}`}>
        {coords && x === 0 && <i className="rank">{r}</i>}
        {coords && y === 7 && <i className="file">{f}</i>}
        {p && <Piece {...p} />}
      </button>;
    }))}
  </div>;
}
