import Icon from '../../components/Icon';
import { FILMS } from './films';

// Cartel del video de un curso: al tocarlo se vuelve a ver.
export default function FilmCard({ id, onClick }) {
  return <button type="button" className="film-card" onClick={onClick}>
    <img src={FILMS[id].poster} alt="" width="960" height="540" />
    <span><Icon name="play" size={20} />Ver la bienvenida</span>
  </button>;
}
