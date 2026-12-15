import toyImg from '../assets/illustrations/peluche-vuelo.svg';
import coolImg from '../assets/illustrations/meto-cool.svg';

// Aparición breve al encadenar aciertos: a las 3 pasa volando el peluche; a las 5, 10, 15… se asoma Punch.
export const comboMoment = (combo) => combo === 3 || (combo > 0 && combo % 5 === 0);

export default function ComboPop({ combo }) {
  const flying = combo === 3;
  return <div className={`combo-pop ${flying ? 'is-fly' : 'is-cool'}`} aria-hidden="true">
    <div className="combo-pop-in"><img src={flying ? toyImg : coolImg} alt="" /><b>¡{combo} seguidas!</b></div>
  </div>;
}
