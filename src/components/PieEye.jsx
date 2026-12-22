const DARK = '#24182b';
// Ojo de caricatura antigua: óvalo blanco, pupila enorme con un corte y mirada que se mueve (--gx, --gy).
export function OpenEye({ x, y, rx, ry }) {
  const px = rx * 0.66; const py = ry * 0.74;
  return <g className="md-eye" style={{ transformOrigin: `${x}px ${y}px` }}>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff" />
    <g className="md-look" style={{ '--mx': `${rx * 0.3}px`, '--my': `${ry * 0.22}px` }}>
      <ellipse cx={x} cy={y} rx={px} ry={py} fill={DARK} />
      <path d={`M${x} ${y}L${x + px * 0.45} ${y - py * 1.08}L${x + px * 1.25} ${y - py * 0.5}Z`} fill="#fff" />
    </g>
  </g>;
}
export function ShutEye({ x, y, rx, ry }) {
  return <path d={`M${x - rx * 0.85} ${y}Q${x} ${y + ry * 0.75} ${x + rx * 0.85} ${y}`} fill="none" stroke="#8b8b97" strokeWidth="5" strokeLinecap="round" />;
}
