import { useState } from 'react';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import { markNewsSeen, newsDue } from './seen';

// Aviso en «Cursos»: sale una sola vez por edición y se puede cerrar.
export default function NewsCard({ user, onOpen }) {
  const [due, setDue] = useState(() => newsDue(user));
  if (!due) return null;
  return <section className="news-card" aria-label="Novedades">
    <span className="news-card-art" aria-hidden="true"><Mascot clip="wave" outfit={null} /></span>
    <div>
      <small>Novedades</small>
      <h2>Ajedrez estrena bienvenida</h2>
      <p>Punch se enfrenta a su peluche en un video. Además, trofeos y matemática desde cero.</p>
    </div>
    <button type="button" className="btn btn-secondary" onClick={onOpen}>Ver novedades</button>
    <button type="button" className="icon-btn" aria-label="Cerrar el aviso" onClick={() => { markNewsSeen(user.id); setDue(false); }}><Icon name="close" size={22} /></button>
  </section>;
}
