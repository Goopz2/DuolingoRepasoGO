import TrophyArt from './TrophyArt';

// Vitrina del perfil: los trofeos ganados brillan y los demás se ven como silueta.
// items: [curso, certificado o undefined]
export default function TrophyShelf({ items, onOpen }) {
  return <ul className="shelf">{items.map(([course, cert]) => <li key={course.id}>
    <button type="button" className={`shelf-spot ${cert ? 'is-won' : ''}`} disabled={!cert} onClick={() => onOpen(course, cert)} aria-label={cert ? `Trofeo de ${course.shortName}: ver certificado` : `Trofeo de ${course.shortName}, todavía sin ganar`}>
      <TrophyArt course={course} locked={!cert} />
    </button>
    <b>{course.shortName}</b>
  </li>)}</ul>;
}
