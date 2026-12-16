import { leaveDemo } from '../lib/demo';

// Aviso de la demo pública: deja claro que los datos son inventados y permite cambiar de papel.
export default function DemoBar({ role }) {
  const other = role === 'profesor' ? 'alumno' : 'profesor';
  return <div className="demo-bar">
    <span>Demo, datos inventados</span>
    <a href={`/?demo=${other}`}>Ver como {other}</a>
    <button onClick={leaveDemo}>Salir</button>
  </div>;
}
