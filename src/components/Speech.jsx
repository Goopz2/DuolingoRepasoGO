import Mascot from './Mascot';

const PUNCH = ['wave', 'celebrate', 'sad'];
const TOY = ['toyWave', 'toyDance', 'toyThink'];

// Mascota "hablando": presenta el enunciado y reacciona al comprobar.
// ok: undefined mientras se responde, true si acertó, false si falló.
export default function Speech({ children, ok }) {
  // Punch y su peluche se reparten las preguntas; cada una conserva siempre al mismo.
  const cast = String(children).length % 2 ? TOY : PUNCH;
  return (
    <div className="speech">
      <Mascot key={cast[0]} clip={cast[ok == null ? 0 : ok ? 1 : 2]} />
      <div className="speech-bubble">{children}</div>
    </div>
  );
}
