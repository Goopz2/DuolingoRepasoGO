import face from '../assets/illustrations/meto-face.svg';

export function BrandMark({ className = 'brand-mark' }) {
  return <img className={className} src={face} alt="" />;
}

export default function Brand({ size = '', onClick, light = false }) {
  const Tag = onClick ? 'button' : 'span';
  return (
    <Tag
      className={`brand ${size}`}
      onClick={onClick}
      style={onClick ? { border: 0, background: 'none', padding: 0, ...(light ? { color: '#fff' } : {}) } : light ? { color: '#fff' } : undefined}
    >
      <BrandMark />
      <span className="brand-word">repaso go</span>
    </Tag>
  );
}
