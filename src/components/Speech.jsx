import { useMemo } from 'react';
import Mascot from './Mascot';
import { CLIPS } from '../mascot/clips';
import { deal } from '../mascot/cast';

// Encuadre común, para que el personaje no cambie de tamaño al reaccionar
const BOX = { punch: [-206, -440, 440, 460], toy: [-116, -216, 232, 232] };

// Mascota "hablando": presenta el enunciado y reacciona al comprobar.
// ok: undefined mientras se responde, true si acertó, false si falló.
export default function Speech({ children, ok, text }) {
  // Cada pregunta la presenta alguien distinto, que luego celebra o consuela a su manera.
  const question = text ?? String(children);
  const { who, ask, yes, no } = useMemo(() => {
    const clip = deal('ask');
    const toy = CLIPS[clip].cast === 'toy';
    return { who: toy ? 'toy' : 'punch', ask: clip, yes: deal(toy ? 'yesToy' : 'yesPunch'), no: deal(toy ? 'noToy' : 'noPunch') };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question]);
  return (
    <div className="speech">
      <Mascot key={question} clip={ok == null ? ask : ok ? yes : no} box={BOX[who]} />
      <div className="speech-bubble">{children}</div>
    </div>
  );
}
