import { createContext, Fragment, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon';
import { highlight, linkTerms, parseMath, parseRich } from '../lib/rich';
import { canSpeak, speak } from '../lib/speech';

// { glossary, rich, seen: [palabras ya vistas], learn(palabra), voice }
export const Words = createContext({});

function MathPart({ parts }) {
  return parts.map((p, i) => {
    if (p.k === 'frac') return <span className="m-frac" key={i}><span><MathPart parts={p.a} /></span><span><MathPart parts={p.b} /></span></span>;
    if (p.k === 'sqrt') return <span className="m-sqrt" key={i}>√<span><MathPart parts={p.a} /></span></span>;
    if (p.k === 'sup') return <sup key={i}><MathPart parts={p.a} /></sup>;
    if (p.k === 'sub') return <sub key={i}><MathPart parts={p.a} /></sub>;
    return <Fragment key={i}>{p.v}</Fragment>;
  });
}

// Palabra subrayada en azul: al pasar el mouse, tocarla o enfocarla explica qué significa.
function Term({ text, term }) {
  const { glossary, seen = [], learn, voice } = useContext(Words);
  const [meaning, example] = [glossary[term]].flat();
  const [fresh] = useState(() => !seen.includes(term));
  const [open, setOpen] = useState(false);
  const [spot, setSpot] = useState(null);
  const anchor = useRef(null);
  const card = useRef(null);
  const timer = useRef(0);
  const id = useId();

  const show = () => { clearTimeout(timer.current); setOpen(true); learn?.(term); };
  const hide = (wait = 140) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(false), wait); };
  useEffect(() => () => clearTimeout(timer.current), []);

  useLayoutEffect(() => {
    if (!open) return undefined;
    const place = () => {
      const a = anchor.current?.getBoundingClientRect();
      const c = card.current?.getBoundingClientRect();
      if (!a || !c) return;
      const left = Math.min(Math.max(12, a.left + a.width / 2 - c.width / 2), window.innerWidth - c.width - 12);
      const above = a.bottom + c.height + 16 > window.innerHeight && a.top > c.height + 16;
      // En pantallas grandes la app usa `zoom`: las medidas llegan agrandadas y hay que volver a la escala del estilo.
      const z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
      setSpot({ left: left / z, top: (above ? a.top - c.height - 10 : a.bottom + 10) / z, tip: (a.left + a.width / 2 - left) / z, above });
    };
    place();
    const away = (e) => { if (!anchor.current?.contains(e.target) && !card.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('scroll', place, true);
      window.removeEventListener('resize', place);
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  return <>
    <span
      ref={anchor} role="button" tabIndex={0} className={`term ${fresh ? 'is-new' : ''}`} aria-describedby={open ? id : undefined}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') show(); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') hide(); }}
      onClick={(e) => { e.stopPropagation(); show(); if (voice) speak(text, voice); }}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) show(); }} onBlur={() => hide(0)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); show(); } }}
    >{text}</span>
    {open && createPortal(
      <div
        ref={card} id={id} role="tooltip" className={`term-card ${spot?.above ? 'is-above' : ''}`}
        style={spot ? { left: spot.left, top: spot.top, '--tip': `${spot.tip}px` } : { left: 0, top: 0, visibility: 'hidden' }}
        onPointerEnter={() => clearTimeout(timer.current)} onPointerLeave={(e) => { if (e.pointerType === 'mouse') hide(); }}
      >
        <div className="term-head">
          <b>{voice ? text : term.split('|')[0]}</b>
          {fresh && <span>Palabra nueva</span>}
          {voice && canSpeak() && <button type="button" className="icon-btn" onClick={() => speak(text, voice)} aria-label={`Escuchar ${text}`}><Icon name="volume" size={20} /></button>}
        </div>
        <p><Rich links={false}>{meaning}</Rich></p>
        {example && <p className="term-example"><Rich links={false}>{example}</Rich></p>}
      </div>, document.body)}
  </>;
}

// Texto con formato. links={false} quita las palabras azules (opciones y exámenes).
export default function Rich({ children, links = true, used }) {
  const { glossary, rich } = useContext(Words);
  const text = String(children ?? '');
  const parts = useMemo(() => {
    if (used?.cache.has(text)) return used.cache.get(text);
    const done = used?.done || new Set();
    const list = (rich ? parseRich(text) : [{ k: 'text', v: text }]).map((p) => (links && glossary && (p.k === 'text' || p.k === 'bold') ? { ...p, bits: linkTerms(p.v, glossary, done) } : p));
    used?.cache.set(text, list);
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, links, glossary, rich]);
  return parts.map((p, i) => {
    if (p.k === 'code') return <code className="inline-code" key={i}>{p.v}</code>;
    if (p.k === 'math') return <span className="math" key={i}><MathPart parts={parseMath(p.v)} /></span>;
    const body = p.bits ? p.bits.map((b, j) => (b.term ? <Term key={j} text={b.v} term={b.term} /> : <Fragment key={j}>{b.v}</Fragment>)) : p.v;
    return p.k === 'bold' ? <strong key={i}>{body}</strong> : <Fragment key={i}>{body}</Fragment>;
  });
}

export function Code({ children, lang, label = true }) {
  const names = { python: 'Python', js: 'JavaScript', html: 'HTML y CSS', sql: 'SQL' };
  return <figure className="code-block">
    {label && names[lang] && <figcaption>{names[lang]}</figcaption>}
    <pre><code>{highlight(children, lang).map((x, i) => (x.c ? <span key={i} className={`hl-${x.c}`}>{x.v}</span> : x.v))}</code></pre>
  </figure>;
}
