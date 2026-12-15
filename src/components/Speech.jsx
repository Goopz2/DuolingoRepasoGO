import talk from '../assets/illustrations/meto-wave.svg';
import happy from '../assets/illustrations/meto-celebrate.svg';
import doubt from '../assets/illustrations/meto-empty.svg';

// Mascota "hablando": presenta el enunciado y reacciona al comprobar.
// ok: undefined mientras se responde, true si acertó, false si falló.
export default function Speech({ children, ok }) {
  const src = ok == null ? talk : ok ? happy : doubt;
  return (
    <div className="speech">
      <img key={src} className={ok == null ? '' : 'is-react'} src={src} alt="" />
      <div className="speech-bubble">{children}</div>
    </div>
  );
}
