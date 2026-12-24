import { useState } from 'react';

// Dibujos para enseñar matemáticas. La materia solo guarda datos: { k: tipo, … }.
const C = { blue: '#1cb0f6', deep: '#1480b8', green: '#58cc02', gold: '#ffc800', red: '#ff4b4b', purple: '#ce82ff', ink: '#4b4b4b', line: '#d5dde4', wash: '#ddf4ff', orange: '#ff9600' };
const TONES = [C.blue, C.green, C.orange, C.purple, C.red, C.gold];
const n2 = (n) => String(Math.round(n * 100) / 100).replace('-', '−');
const Txt = ({ x, y, s = 20, c = C.ink, a = 'middle', children }) => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontWeight="800">{children}</text>;
const range = (n) => Array.from({ length: n }, (_, i) => i);

// Bloques: placa de 100, barra de 10 y cubito de 1
function Ten({ h = 0, t = 0, u = 0 }) {
  const q = 12; let x = 0; const out = [];
  const cube = (cx, cy, c, key) => <rect key={key} x={cx} y={cy} width={q - 1.5} height={q - 1.5} rx="2.5" fill={c} />;
  range(h).forEach((i) => { out.push(<g key={`h${i}`}>{range(100).map((k) => cube(x + (k % 10) * q, Math.floor(k / 10) * q, C.green, k))}</g>); x += 10 * q + 12; });
  range(t).forEach((i) => { out.push(<g key={`t${i}`}>{range(10).map((k) => cube(x, k * q, C.blue, k))}</g>); x += q + 7; });
  if (t) x += 8;
  range(u).forEach((i) => out.push(cube(x + Math.floor(i / 5) * (q + 6), 120 - q - (i % 5) * (q + 6), C.orange, `u${i}`)));
  x += Math.ceil(u / 5) * (q + 6);
  return { box: [-6, -6, Math.max(x, 60) + 6, 132], alt: `Bloques: ${h ? `${h} de cien, ` : ''}${t} de diez y ${u} sueltos`, art: out };
}
// Filas y columnas de puntos
function Dots({ rows, cols }) {
  const g = Math.min(34, 330 / cols);
  return { box: [0, 0, cols * g, rows * g], alt: `${rows} filas de ${cols} puntos`, art: range(rows * cols).map((i) => <circle key={i} cx={(i % cols + 0.5) * g} cy={(Math.floor(i / cols) + 0.5) * g} r={g * 0.36} fill={TONES[Math.floor(i / cols) % 4]} />) };
}
// Grupos iguales dentro de canastas
function Groups({ n, each, rest = 0 }) {
  const per = Math.min(4, n + (rest ? 1 : 0)); const total = n + (rest ? 1 : 0);
  return { box: [0, 0, per * 96, Math.ceil(total / per) * 96], alt: `${n} grupos de ${each}${rest ? ` y sobran ${rest}` : ''}`,
    art: range(total).map((i) => { const row = Math.floor(i / per); const gap = (per - Math.min(per, total - row * per)) * 48; const [x, y] = [gap + (i % per) * 96 + 48, Math.floor(i / per) * 96 + 48]; const m = i < n ? each : rest; const w = Math.ceil(Math.sqrt(m)); const g = Math.min(20, 58 / w); const tall = Math.ceil(m / w);
      return <g key={i}><circle cx={x} cy={y} r="43" fill={i < n ? C.wash : '#fff'} stroke={i < n ? C.blue : C.orange} strokeWidth="3" strokeDasharray={i < n ? undefined : '7 6'} />{range(m).map((k) => <circle key={k} cx={x + (k % w - (w - 1) / 2) * g} cy={y + (Math.floor(k / w) - (tall - 1) / 2) * g} r={g * 0.38} fill={i < n ? C.green : C.orange} />)}</g>; }) };
}
// Recta numérica con saltos: hops [[desde, hasta, texto]]
function Line({ from = 0, to = 10, step = 1, hops = [], mark, every = 1, labels }) {
  const w = 460; const X = (v) => 24 + ((v - from) / (to - from)) * (w - 48); const count = Math.round((to - from) / step);
  const top = hops.length ? 0 : 62; // sin saltos no hace falta el espacio de arriba
  return { box: [0, top, w, 130 - top], alt: `Recta numérica de ${n2(from)} a ${n2(to)}${hops.length ? `, con saltos ${hops.map(([a, b]) => `de ${n2(a)} a ${n2(b)}`).join(' y ')}` : ''}${mark != null ? `, con una marca` : ''}`,
    art: <><line x1="8" x2={w - 8} y1="84" y2="84" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
      {range(count + 1).map((i) => { const v = from + i * step; const big = i % every === 0; return <g key={i}><line x1={X(v)} x2={X(v)} y1={big ? 74 : 78} y2={big ? 94 : 90} stroke={C.ink} strokeWidth="3" />{big && <Txt x={X(v)} y="118" s="19">{labels ? labels[i] : n2(v)}</Txt>}</g>; })}
      {hops.map(([a, b, text], i) => { const [p, q] = [X(a), X(b)]; const up = Math.min(52, 18 + Math.abs(q - p) * 0.22); const c = TONES[(i + 1) % 3]; const d = Math.sign(q - p); return <g key={i}><path d={`M${p} 72Q${(p + q) / 2} ${72 - up * 2} ${q} 72`} fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" /><path d={`M${q - d * 11} 60L${q} 72L${q - d * 1} 57`} fill="none" stroke={c} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />{text && <Txt x={(p + q) / 2} y={62 - up} s="19" c={c}>{text}</Txt>}</g>; })}
      {mark != null && <circle cx={X(mark)} cy="84" r="10" fill={C.orange} stroke="#fff" strokeWidth="3" />}</> };
}
// Barras de fracción: list [[partes, total, texto]]
function Bars({ list }) {
  return { box: [0, 0, 420, list.length * 58 - 8], alt: `Barras: ${list.map(([a, b]) => `${a} de ${b} partes pintadas`).join('; ')}`,
    art: list.map(([a, b, text], i) => { const w = (text ? 340 : 416) / b; return <g key={i} transform={`translate(2 ${i * 58 + 2})`}>{range(b).map((k) => <rect key={k} x={k * w} y="0" width={w} height="44" fill={k < a ? TONES[i % TONES.length] : '#fff'} stroke={C.ink} strokeWidth="2.5" />)}{text && <Txt x="380" y="30" s="22">{text}</Txt>}</g>; }) };
}
// Pizzas: list [[partes, total]]
function Pie({ list }) {
  return { box: [0, 0, list.length * 150, 150], alt: `Círculos: ${list.map(([a, b]) => `${a} de ${b} partes pintadas`).join('; ')}`,
    art: list.map(([a, b], i) => <g key={i} transform={`translate(${i * 150 + 75} 75)`}><circle r="66" fill="#fff" stroke={C.ink} strokeWidth="3" />{range(b).map((k) => { const p = (j) => { const t = (j / b) * 2 * Math.PI - Math.PI / 2; return `${(66 * Math.cos(t)).toFixed(2)} ${(66 * Math.sin(t)).toFixed(2)}`; }; return b === 1 ? <circle key={k} r="65" fill={a ? TONES[i % 6] : '#fff'} /> : <path key={k} d={`M0 0L${p(k)}A66 66 0 0 1 ${p(k + 1)}Z`} fill={k < a ? TONES[i % 6] : '#fff'} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />; })}</g>) };
}
// Figura libre: p polígonos [[x,y]…], o círculos [x,y,r], s segmentos [x1,y1,x2,y2,punteado], r ángulos rectos [x,y,giro], a arcos [x,y,r,desde,hasta], t textos [x,y,texto]
function Geo({ w = 320, h = 200, p = [], o = [], s = [], r = [], a = [], d = [], t = [], alt }) {
  return { box: [0, 0, w, h], alt: alt || `Figura con las medidas ${t.map((x) => x[2]).join(', ')}`,
    art: <>
      {o.map(([x, y, q], i) => <circle key={`o${i}`} cx={x} cy={y} r={q} fill={C.wash} stroke={C.blue} strokeWidth="4" />)}
      {p.map((pts, i) => <polygon key={`p${i}`} points={pts.join(' ')} fill={i ? '#e5f9d4' : C.wash} stroke={i ? C.green : C.blue} strokeWidth="4" strokeLinejoin="round" />)}
      {r.map(([x, y, g = 0], i) => <path key={`r${i}`} d="M0 -20H20V0" transform={`translate(${x} ${y}) rotate(${g})`} fill="none" stroke={C.red} strokeWidth="3" />)}
      {a.map(([x, y, q, f, u], i) => { const at = (g) => `${x + q * Math.cos((g * Math.PI) / 180)} ${y - q * Math.sin((g * Math.PI) / 180)}`; return <path key={`a${i}`} d={`M${x} ${y}L${at(f)}A${q} ${q} 0 ${u - f > 180 ? 1 : 0} 0 ${at(u)}Z`} fill={TONES[(i + 2) % 6]} opacity=".45" />; })}
      {s.map(([x1, y1, x2, y2, dash], i) => <line key={`s${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={dash ? C.orange : C.ink} strokeWidth="4" strokeLinecap="round" strokeDasharray={dash ? '8 8' : undefined} />)}
      {d.map(([x, y], i) => <circle key={`d${i}`} cx={x} cy={y} r="6" fill={C.orange} />)}
      {t.map(([x, y, text], i) => <Txt key={`t${i}`} x={x} y={y}>{text}</Txt>)}
    </> };
}
// Caja en tres dimensiones con sus medidas
function Box({ a, b, c }) {
  return { box: [0, 0, 300, 200], alt: `Caja de ${a} de largo, ${b} de ancho y ${c} de alto`,
    art: <><polygon points="50,60 190,60 190,160 50,160" fill={C.wash} stroke={C.blue} strokeWidth="4" strokeLinejoin="round" /><polygon points="50,60 100,20 240,20 190,60" fill="#fff" stroke={C.blue} strokeWidth="4" strokeLinejoin="round" /><polygon points="190,60 240,20 240,120 190,160" fill="#bfe7fb" stroke={C.blue} strokeWidth="4" strokeLinejoin="round" /><Txt x="120" y="188">{a}</Txt><Txt x="236" y="158">{b}</Txt><Txt x="28" y="118">{c}</Txt></> };
}
// Gráfico de barras: list [[nombre, valor]]
function Chart({ list }) {
  const top = Math.max(...list.map((x) => x[1])); const w = 400 / list.length;
  return { box: [0, 0, 400, 210], alt: `Gráfico de barras: ${list.map((x) => x.join(' ')).join(', ')}`,
    art: <><line x1="0" x2="400" y1="180" y2="180" stroke={C.ink} strokeWidth="3" />{list.map(([name, v], i) => { const h = (v / top) * 140; return <g key={name}><rect x={i * w + w * 0.18} y={180 - h} width={w * 0.64} height={h} rx="6" fill={TONES[i % 6]} /><Txt x={(i + 0.5) * w} y={172 - h} s="18">{v}</Txt><Txt x={(i + 0.5) * w} y="202" s={Math.min(17, (w * 1.7) / String(name).length)}>{name}</Txt></g>; })}</> };
}
// Plano cartesiano: pts [[x, y, nombre]] (nombre 0: sin punto), seg pares de índices, poly une los puntos en orden
function Plane({ pts = [], seg = [], poly, max = 5 }) {
  const u = 130 / max; const X = (v) => 140 + v * u; const Y = (v) => 140 - v * u; const every = max > 6 ? 2 : 1;
  return { box: [0, 0, 280, 280], alt: `Plano cartesiano con ${pts.map(([x, y, n]) => `${n || 'un punto'} en ${n2(x)}, ${n2(y)}`).join('; ')}`,
    art: <>{range(2 * max + 1).map((i) => { const v = i - max; return <g key={i} stroke="#eaeff3" strokeWidth="1.5"><line x1={X(v)} x2={X(v)} y1="10" y2="270" /><line y1={Y(v)} y2={Y(v)} x1="10" x2="270" /></g>; })}
      <line x1="6" x2="274" y1="140" y2="140" stroke="#9aa7b2" strokeWidth="3" /><line y1="6" y2="274" x1="140" x2="140" stroke="#9aa7b2" strokeWidth="3" />
      {range(2 * max + 1).filter((i) => i !== max && (i - max) % every === 0).map((i) => <g key={i}><Txt x={X(i - max)} y="156" s="12" c="#667">{n2(i - max)}</Txt><Txt x="129" y={Y(i - max) + 4} s="12" c="#667">{n2(i - max)}</Txt></g>)}
      {poly && <polygon points={pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')} fill={C.blue} fillOpacity=".25" stroke={C.blue} strokeWidth="3.5" strokeLinejoin="round" />}
      {seg.map(([i, j], k) => <line key={k} x1={X(pts[i][0])} y1={Y(pts[i][1])} x2={X(pts[j][0])} y2={Y(pts[j][1])} stroke={C.blue} strokeWidth="4" strokeLinecap="round" />)}
      {pts.map(([x, y, name], i) => <g key={i}>{name !== 0 && <circle cx={X(x)} cy={Y(y)} r="7" fill={C.orange} stroke="#fff" strokeWidth="2" />}{name && <Txt x={X(x) + (String(name).length > 1 ? 0 : x < 0 ? -14 : 14)} y={Y(y) + (y < 0 ? 24 : String(name).length > 1 ? -20 : -10)} s="17">{name}</Txt>}</g>)}</> };
}
// Tabla: la primera fila es el encabezado
function Grid({ rows }) {
  return <div className="fig-table"><table><thead><tr>{rows[0].map((x, i) => <th key={i}>{x}</th>)}</tr></thead><tbody>{rows.slice(1).map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j}>{x}</td>)}</tr>)}</tbody></table></div>;
}
// Círculo de radio 1 que se gira con el dedo: el seno es la altura y el coseno, el ancho
function Turn({ start = 30 }) {
  const [deg, setDeg] = useState(start); const t = (deg * Math.PI) / 180; const [x, y] = [150 + 110 * Math.cos(t), 135 - 110 * Math.sin(t)];
  return <div className="figure"><svg viewBox="0 0 300 270" role="img" aria-label={`Ángulo de ${deg} grados`}>
    <circle cx="150" cy="135" r="110" fill="#fff" stroke={C.line} strokeWidth="4" /><line x1="20" x2="280" y1="135" y2="135" stroke="#9aa7b2" strokeWidth="2.5" /><line x1="150" x2="150" y1="8" y2="262" stroke="#9aa7b2" strokeWidth="2.5" />
    <line x1="150" y1="135" x2={x} y2="135" stroke={C.green} strokeWidth="7" strokeLinecap="round" /><line x1={x} y1="135" x2={x} y2={y} stroke={C.orange} strokeWidth="7" strokeLinecap="round" /><line x1="150" y1="135" x2={x} y2={y} stroke={C.ink} strokeWidth="4" strokeLinecap="round" /><circle cx={x} cy={y} r="9" fill={C.blue} stroke="#fff" strokeWidth="3" />
  </svg>
  <output className="plot-read">{deg}°,  <span style={{ color: '#3f8f00' }}>cos = {n2(Math.cos(t))}</span>,  <span style={{ color: '#b45f00' }}>sen = {n2(Math.sin(t))}</span></output>
  <input type="range" min="0" max="360" step="5" value={deg} aria-label="Girar el ángulo" onChange={(e) => setDeg(Number(e.target.value))} /><p className="teach-tip">Gira el punto: verde es el coseno, naranja el seno.</p></div>;
}

const KINDS = { ten: Ten, dots: Dots, groups: Groups, line: Line, bars: Bars, pie: Pie, geo: Geo, box: Box, chart: Chart, plane: Plane };
export default function Figure({ fig }) {
  if (fig.k === 'turn') return <Turn {...fig} />;
  if (fig.k === 'table') return <Grid {...fig} />;
  const { box, alt, art } = KINDS[fig.k](fig);
  return <figure className="figure" style={{ '--fw': `${Math.round(box[2] * 1.25)}px`, '--fr': box[2] / box[3] }}><svg viewBox={box.join(' ')} role="img" aria-label={alt}>{art}</svg></figure>;
}
