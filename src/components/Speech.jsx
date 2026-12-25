import { useContext, useEffect, useMemo, useState } from 'react';
import Punch from './Punch';
import { Quiet, draw } from '../mascot/cast';

// Mascota "hablando": presenta el enunciado y reacciona al comprobar.
// ok: undefined mientras se responde, true si acertó, false si falló.
export default function Speech({ children, ok, text }) {
  // Cada pregunta la presenta alguien distinto, que luego celebra o consuela a su manera.
  const question = text ?? String(children);
  const toy = useMemo(() => draw('speech', [true, false, true, false]), [question]); // eslint-disable-line react-hooks/exhaustive-deps
  // Primero responde la tarjeta que se tocó y un instante después reacciona la mascota
  const quiet = useContext(Quiet);
  const [mood, setMood] = useState(ok);
  useEffect(() => {
    if (ok == null) { setMood(undefined); return undefined; }
    const t = setTimeout(() => setMood(ok), 90);
    return () => clearTimeout(t);
  }, [ok, question]);
  return (
    <div className="speech">
      <Punch key={question} scene={mood == null || ok == null ? 'ask' : quiet ? 'still' : mood ? 'yes' : 'no'} toy={toy} pace="once" />
      <div className="speech-bubble">{children}</div>
    </div>
  );
}
