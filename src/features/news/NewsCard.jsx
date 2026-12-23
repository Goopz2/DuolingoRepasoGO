import { useState } from 'react';
import Icon from '../../components/Icon';
import { Avatar } from '../../components/Avatar';
import { Medal } from '../medals/Medal';
import { markNewsSeen, newsDue } from './seen';

// Aviso en «Cursos»: sale una sola vez por edición y se puede cerrar.
export default function NewsCard({ user, onOpen }) {
  const [due, setDue] = useState(() => newsDue(user));
  if (!due) return null;
  return <section className="news-card" aria-label="Novedades">
    <span className="news-card-art" aria-hidden="true"><Medal id="curious" size={92} /><Avatar avatarKey="fox" size={66} bare /></span>
    <div>
      <small>Novedades</small>
      <h2>¡Las medallas despertaron!</h2>
      <p>Y hay 26 personajes esperando en tu perfil.</p>
    </div>
    <button type="button" className="btn btn-secondary" onClick={onOpen}>Ver novedades</button>
    <button type="button" className="icon-btn" aria-label="Cerrar el aviso" onClick={() => { markNewsSeen(user.id); setDue(false); }}><Icon name="close" size={22} /></button>
  </section>;
}
