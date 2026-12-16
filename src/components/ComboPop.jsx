import { useState } from 'react';
import Mascot from './Mascot';
import { deal } from '../mascot/cast';

// Aparición breve al encadenar aciertos: a las 3 pasa el peluche volando, en globo o en patineta; a las 5, 10, 15… se asoma Punch.
export const comboMoment = (combo) => combo === 3 || (combo > 0 && combo % 5 === 0);

export default function ComboPop({ combo }) {
  const [clip] = useState(() => deal(combo === 3 ? 'fly' : 'peek'));
  const move = combo !== 3 ? 'is-cool' : clip === 'toySkate' ? 'is-fly is-ride' : 'is-fly';
  return <div className={`combo-pop ${move}`} aria-hidden="true">
    <div className="combo-pop-in"><Mascot clip={clip} /><b>¡{combo} seguidas!</b></div>
  </div>;
}
