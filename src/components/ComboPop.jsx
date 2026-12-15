import Mascot from './Mascot';

// Aparición breve al encadenar aciertos: a las 3 pasa volando el peluche; a las 5, 10, 15… se asoma Punch.
export const comboMoment = (combo) => combo === 3 || (combo > 0 && combo % 5 === 0);

export default function ComboPop({ combo }) {
  const flying = combo === 3;
  return <div className={`combo-pop ${flying ? 'is-fly' : 'is-cool'}`} aria-hidden="true">
    <div className="combo-pop-in"><Mascot clip={flying ? 'toyFly' : 'cool'} /><b>¡{combo} seguidas!</b></div>
  </div>;
}
