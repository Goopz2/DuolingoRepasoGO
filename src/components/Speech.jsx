import talk from '../assets/illustrations/meto-wave.svg';
import happy from '../assets/illustrations/meto-celebrate.svg';
import doubt from '../assets/illustrations/meto-empty.svg';
import toyTalk from '../assets/illustrations/peluche-hola.svg';
import toyHappy from '../assets/illustrations/peluche-salto.svg';
import toyDoubt from '../assets/illustrations/peluche-duda.svg';

const PUNCH = [talk, happy, doubt];
const TOY = [toyTalk, toyHappy, toyDoubt];

// Mascota "hablando": presenta el enunciado y reacciona al comprobar.
// ok: undefined mientras se responde, true si acertó, false si falló.
export default function Speech({ children, ok }) {
  // Punch y su peluche se reparten las preguntas; cada una conserva siempre al mismo.
  const cast = String(children).length % 2 ? TOY : PUNCH;
  const src = cast[ok == null ? 0 : ok ? 1 : 2];
  return (
    <div className="speech">
      <img key={src} className={ok == null ? '' : ok ? 'is-react' : 'is-oops'} src={src} alt="" />
      <div className="speech-bubble">{children}</div>
    </div>
  );
}
