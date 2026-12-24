import { useEffect, useRef, useState } from 'react';
import Punch from './Punch';
import { deleteAccount } from '../lib/account';
import { demoMode } from '../lib/demo';

const WORD = 'BORRAR';

// Borrar la cuenta pide escribir la palabra: así no pasa por un toque sin querer.
export default function DeleteAccountDialog({ user, onKeep }) {
  const [word, setWord] = useState('');
  const [state, setState] = useState('ask'); // ask · busy · done
  const [error, setError] = useState('');
  const box = useRef(null);
  const busy = state === 'busy';
  const close = () => { if (state === 'done') window.location.assign('/'); else if (!busy) onKeep(); };
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); closeRef.current(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  async function go(e) {
    e.preventDefault();
    if (word.trim().toUpperCase() !== WORD || busy) return;
    setState('busy'); setError('');
    try { await deleteAccount(user.id); setState('done'); } catch (err) { setState('ask'); setError(err.message); }
  }

  if (state === 'done') return <div className="quit" role="alertdialog" aria-modal="true" aria-labelledby="gone-title">
    <div className="quit-card">
      <Punch clip="toyKiss" />
      <h2 id="gone-title">Tu cuenta se borró</h2>
      <p>Gracias por estudiar con nosotros. Si un día vuelves, aquí estaremos.</p>
      <button type="button" className="btn btn-wide" autoFocus onClick={close}>Entendido</button>
    </div>
  </div>;

  return <div className="quit" role="alertdialog" aria-modal="true" aria-labelledby="delete-title" onClick={close}>
    <form className="quit-card" onClick={(e) => e.stopPropagation()} onSubmit={go}>
      <Punch scene="quit" />
      <h2 id="delete-title">¿Borrar tu cuenta?</h2>
      <p>Se borran para siempre tu perfil, progreso, gemas, certificados y materias. Si eres profesor, también tus salones y aportes con las respuestas de tus alumnos.</p>
      {demoMode
        ? <p className="alert info">Estás en la demo: aquí no hay cuenta que borrar.</p>
        : <label className="field delete-word"><span>Escribe {WORD} para confirmar</span>
          <input ref={box} value={word} onChange={(e) => setWord(e.target.value)} autoComplete="off" autoCapitalize="characters" maxLength={12} disabled={busy} /></label>}
      {error && <p className="alert error" role="alert">{error}</p>}
      <button type="button" className="btn btn-wide" onClick={close} disabled={busy}>Conservar mi cuenta</button>
      {!demoMode && <button type="submit" className="btn btn-ghost quit-leave" disabled={busy || word.trim().toUpperCase() !== WORD}>{busy ? 'Borrando…' : 'Borrar para siempre'}</button>}
    </form>
  </div>;
}
