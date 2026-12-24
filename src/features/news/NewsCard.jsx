import { useState } from 'react';
import Icon from '../../components/Icon';
import TrophyArt from '../certificate/TrophyArt';
import { markNewsSeen, newsDue } from './seen';

// Aviso en «Cursos»: sale una sola vez por edición y se puede cerrar.
const SHOWN = { shortName: 'Punch' }; // lo que dice la placa del dibujo

export default function NewsCard({ user, onOpen }) {
  const [due, setDue] = useState(() => newsDue(user));
  if (!due) return null;
  return <section className="news-card" aria-label="Novedades">
    <span className="news-card-art" aria-hidden="true"><TrophyArt course={SHOWN} live /></span>
    <div>
      <small>Novedades</small>
      <h2>¡Gana a Punch de oro!</h2>
      <p>Trofeo y certificado al terminar cada curso, y matemática desde cero.</p>
    </div>
    <button type="button" className="btn btn-secondary" onClick={onOpen}>Ver novedades</button>
    <button type="button" className="icon-btn" aria-label="Cerrar el aviso" onClick={() => { markNewsSeen(user.id); setDue(false); }}><Icon name="close" size={22} /></button>
  </section>;
}
