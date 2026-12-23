// Anillo de aciertos: verde va bien, amarillo regular, rojo por reforzar. value null: sin datos todavía.
export const tone = (p) => (p == null ? 'mute' : p < 60 ? 'bad' : p < 75 ? 'warn' : 'good');
const LENGTH = 2 * Math.PI * 42;

export default function Ring({ value, size = 116, arc, count, children }) {
  return <span className={`ring tone-${tone(value)}`} style={{ width: size, height: size }}>
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle className="ring-disc" cx="50" cy="50" r="50" />
      <circle className="ring-track" cx="50" cy="50" r="42" />
      {value > 0 && <circle ref={arc} className="ring-arc" cx="50" cy="50" r="42" transform="rotate(-90 50 50)" strokeDasharray={LENGTH} style={{ '--from': LENGTH, strokeDashoffset: LENGTH * (1 - value / 100) }} />}
    </svg>
    <b ref={count}>{children ?? (value == null ? '–' : `${value}%`)}</b>
  </span>;
}
Ring.LENGTH = LENGTH;
