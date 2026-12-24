import { useMemo } from 'react';
import { BOX, trophy } from './trophy';

// El trofeo con el nombre del curso en la placa. locked: solo la silueta. live: con brillo; sky: con estrellas alrededor.
export default function TrophyArt({ course, locked, live = false, sky = false }) {
  const art = useMemo(() => trophy(locked ? '' : course.shortName, { glint: live, stars: !locked, shadow: !locked, sky }), [course.shortName, locked, live, sky]);
  return <svg className={`trophy ${locked ? 'is-locked' : ''} ${live ? 'is-live' : ''}`} viewBox={BOX.join(' ')} aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />;
}
