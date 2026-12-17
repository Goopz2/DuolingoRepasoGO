import { useRef } from 'react';
import { highlight } from '../../lib/rich';

const PAIRS = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
const KEYS = { python: ['    ', ':', '(', ')', '"', '=', '[', ']', '+', '*'], js: ['  ', '(', ')', '{', '}', '"', '=', ';', '=>', '+'], html: ['<', '>', '/', '"', '=', '{', '}', ':', ';', '#'], sql: ['*', ',', '(', ')', "'", '=', '>', '<', ';'] };

// Editor sencillo: un textarea transparente sobre el código coloreado.
export default function Editor({ lang, value, onChange, onRun, disabled, rows = 7 }) {
  const box = useRef(null);
  const paint = useRef(null);
  const unit = lang === 'python' ? '    ' : '  ';

  function put(text, start, end, caret) {
    onChange(value.slice(0, start) + text + value.slice(end));
    requestAnimationFrame(() => { box.current?.setSelectionRange(caret, caret); });
  }
  function key(e) {
    const { selectionStart: a, selectionEnd: b } = e.target;
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); onRun?.(); return; }
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); put(unit, a, b, a + unit.length); return; }
    if (e.key === 'Enter') {
      e.preventDefault();
      const line = value.slice(value.lastIndexOf('\n', a - 1) + 1, a);
      const pad = line.match(/^\s*/)[0] + (/[:{[(]\s*$/.test(line) ? unit : '');
      put(`\n${pad}`, a, b, a + 1 + pad.length);
      return;
    }
    if (a === b && Object.values(PAIRS).includes(e.key) && value[a] === e.key) { e.preventDefault(); box.current.setSelectionRange(a + 1, a + 1); return; }
    if (PAIRS[e.key] && a === b && !/\w/.test(value[a] || '')) { e.preventDefault(); put(e.key + PAIRS[e.key], a, b, a + 1); }
  }
  const insert = (k) => { const { selectionStart: a, selectionEnd: b } = box.current; put(k, a, b, a + k.length); box.current.focus(); };

  return <div className="editor-wrap">
    <div className="code-editor" style={{ '--rows': Math.max(rows, value.split('\n').length + 1) }}>
      <pre ref={paint} aria-hidden="true"><code>{highlight(value, lang).map((x, i) => (x.c ? <span key={i} className={`hl-${x.c}`}>{x.v}</span> : x.v))}{'\n'}</code></pre>
      <textarea ref={box} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} onKeyDown={key} onScroll={(e) => { paint.current.scrollLeft = e.target.scrollLeft; paint.current.scrollTop = e.target.scrollTop; }} wrap="off" spellCheck="false" autoCapitalize="none" autoCorrect="off" autoComplete="off" aria-label="Editor de código" />
    </div>
    {!disabled && <div className="key-strip">{KEYS[lang].map((k) => <button type="button" key={k} onPointerDown={(e) => e.preventDefault()} onClick={() => insert(k)}>{k.trim() || 'tab'}</button>)}</div>}
  </div>;
}
