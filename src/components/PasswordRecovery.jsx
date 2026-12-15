import { useState } from 'react';
import Brand from './Brand';
import { useAuth } from '../contexts/AuthContext';

export default function PasswordRecovery() {
  const { updatePassword } = useAuth();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) return setError('Usa al menos 8 caracteres.');
    if (password !== confirm) return setError('Las contraseñas no coinciden.');
    setBusy(true);
    try {
      await updatePassword(password);
      setDone(true);
      const u = new URL(window.location.href);
      u.searchParams.delete('reset');
      window.history.replaceState({}, '', u.pathname + u.search);
    } catch {
      setError('No pudimos actualizar la contraseña. Solicita un nuevo enlace.');
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth">
    <header className="auth-head"><Brand size="sm" /></header>
    <section className="auth-body">
      <h1>{done ? 'Contraseña actualizada' : 'Crea una contraseña nueva'}</h1>
      {done
        ? <>
          <p className="lead">Ya puedes seguir repasando.</p>
          <button className="btn btn-wide" onClick={() => window.location.replace(window.location.pathname)}>Continuar</button>
        </>
        : <form className="auth-form" onSubmit={submit}>
          <label className="field"><span>Nueva contraseña</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" /></label>
          <label className="field"><span>Repetir contraseña</span><input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" /></label>
          {error && <p className="alert error">{error}</p>}
          <button className="btn btn-wide" disabled={busy}>{busy ? 'Guardando…' : 'Guardar contraseña'}</button>
        </form>}
    </section>
  </main>;
}
