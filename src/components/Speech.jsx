import { useMemo } from 'react';
import Punch from './Punch';
import { draw } from '../mascot/cast';

// Mascota "hablando": presenta el enunciado y reacciona al comprobar.
// ok: undefined mientras se responde, true si acertó, false si falló.
export default function Speech({ children, ok, text }) {
  // Cada pregunta la presenta alguien distinto, que luego celebra o consuela a su manera.
  const question = text ?? String(children);
  const toy = useMemo(() => draw('speech', [true, false, true, false]), [question]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="speech">
      <Punch key={question} scene={ok == null ? 'ask' : ok ? 'yes' : 'no'} toy={toy} />
      <div className="speech-bubble">{children}</div>
    </div>
  );
}
