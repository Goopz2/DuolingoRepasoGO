import { useId } from 'react';
import { FUNCTIONS, areaUnder, slopeAt } from '../../lib/functions';

const W = 420; const H = 300; const R = { x: [-5, 5], y: [-4.5, 5] };
const X = (x) => ((x - R.x[0]) / (R.x[1] - R.x[0])) * W;
const Y = (y) => H - ((y - R.y[0]) / (R.y[1] - R.y[0])) * H;
const fmt = (n) => (Math.round(n * 10) / 10 || 0).toString().replace('-', '−');

// mode: point (altura), tangent (pendiente), area (rectángulos bajo la curva)
export default function Plot({ plot, value, onChange, locked }) {
  const { fn, mode = 'point', from = 0, hole } = plot;
  const f = FUNCTIONS[fn];
  const id = useId();
  const min = plot.min ?? -4; const max = plot.max ?? 4; const step = plot.step ?? 0.1;
  const v = value ?? plot.start ?? min;
  const pts = [];
  for (let x = R.x[0]; x <= R.x[1] + 1e-9; x += 0.05) pts.push(`${X(x).toFixed(1)},${Y(Math.max(-20, Math.min(20, f(x)))).toFixed(1)}`);
  const k = slopeAt(f, v);
  const bars = mode === 'bars' ? Math.round(v) : 0;
  const to = plot.to ?? 4;
  const readout = {
    point: `x = ${fmt(v)},  f(x) = ${hole === v ? 'no existe' : fmt(f(v))}`,
    tangent: `x = ${fmt(v)},  pendiente = ${fmt(k)}`,
    area: `De ${fmt(from)} a ${fmt(v)},  área = ${fmt(areaUnder(f, from, v))}`
  }[mode];
  const text = mode === 'bars'
    ? `${bars} rectángulos,  suma = ${(Array.from({ length: bars }, (_, i) => f(from + (i * (to - from)) / bars) * ((to - from) / bars)).reduce((a, b) => a + b, 0)).toFixed(2)}`
    : readout;
  const shade = [];
  if (mode === 'area') { const n = 60; for (let i = 0; i <= n; i += 1) { const x = from + ((v - from) * i) / n; shade.push(`${X(x)},${Y(f(x))}`); } }
  return <div className="plot">
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={text}>
      <defs><clipPath id={id}><rect width={W} height={H} rx="14" /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 11 }, (_, i) => i - 5).map((n) => <g key={n} className="plot-grid"><line x1={X(n)} x2={X(n)} y1="0" y2={H} /><line y1={Y(n)} y2={Y(n)} x1="0" x2={W} /></g>)}
        <line className="plot-axis" x1="0" x2={W} y1={Y(0)} y2={Y(0)} /><line className="plot-axis" x1={X(0)} x2={X(0)} y1="0" y2={H} />
        {[-4, -2, 2, 4].map((n) => <g key={n} className="plot-num"><text x={X(n)} y={Y(0) + 16}>{fmt(n)}</text><text x={X(0) - 10} y={Y(n) + 5}>{fmt(n)}</text></g>)}
        {shade.length > 0 && <polygon className="plot-area" points={`${X(from)},${Y(0)} ${shade.join(' ')} ${X(v)},${Y(0)}`} />}
        {mode === 'bars' && Array.from({ length: bars }, (_, i) => { const w = (to - from) / bars; const x = from + i * w; const h = f(x); return <rect key={i} className="plot-bar" x={X(x)} y={Y(Math.max(h, 0))} width={X(x + w) - X(x)} height={Math.abs(Y(0) - Y(h))} />; })}
        <polyline className="plot-curve" points={pts.join(' ')} />
        {mode === 'tangent' && <line className="plot-tangent" x1={X(v - 2.4)} y1={Y(f(v) - 2.4 * k)} x2={X(v + 2.4)} y2={Y(f(v) + 2.4 * k)} />}
        {hole != null && <circle className="plot-hole" cx={X(hole)} cy={Y(f(hole))} r="7" />}
        {mode !== 'bars' && !(hole != null && Math.abs(hole - v) < 1e-9) && <circle className="plot-dot" cx={X(v)} cy={Y(f(v))} r="9" />}
      </g>
    </svg>
    <output className="plot-read">{text}</output>
    <input type="range" aria-label="Mover el punto" min={min} max={max} step={step} value={v} disabled={locked} onChange={(e) => onChange(Math.round(Number(e.target.value) * 100) / 100)} />
  </div>;
}
