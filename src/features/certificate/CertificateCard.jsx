import TrophyArt from './TrophyArt';

// La meta al final del camino: silueta mientras falten lecciones, trofeo de oro al terminar.
export default function CertificateCard({ course, left, cert, onOpen }) {
  return <button type="button" className={`cert-card ${cert ? 'is-won' : ''}`} disabled={!cert} onClick={onOpen}>
    <TrophyArt course={course} locked={!cert} live={Boolean(cert)} />
    <span><b>{cert ? `¡Conquistaste ${course.shortName}!` : `Trofeo de ${course.shortName}`}</b>
      <small>{cert ? 'Ver trofeo y certificado' : left === 1 ? 'Te falta 1 lección' : `Te faltan ${left} lecciones`}</small></span>
  </button>;
}
