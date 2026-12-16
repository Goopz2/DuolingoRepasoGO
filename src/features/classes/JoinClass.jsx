import { useState } from 'react';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import { classError, classesApi, cleanCode } from '../../lib/classes';

export default function JoinClass({ initialCode = '', initialName = '', onClose, onJoined }) {
  const [code, setCode] = useState(initialCode);
  const [name, setName] = useState(initialName);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function join(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      await onJoined(await classesApi.join(code, name.trim()));
    } catch (err) {
      setError(classError(err));
      setBusy(false);
    }
  }

  return <div className="quit" role="dialog" aria-modal="true" aria-labelledby="join-title">
    <form className="quit-card join-card" onSubmit={join}>
      <button type="button" className="icon-btn join-close" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={24} /></button>
      <Mascot clip="wave" outfit="scholar" />
      <h2 id="join-title">Únete a tu salón</h2>
      <label className="field"><span>Código que te dio tu profesor</span>
        <input className="code-input" autoFocus={!initialCode} value={code} onChange={(e) => { setError(''); setCode(cleanCode(e.target.value)); }} placeholder="ABC123" autoCapitalize="characters" autoComplete="off" spellCheck={false} /></label>
      <label className="field"><span>Tu nombre y apellido</span>
        <input value={name} maxLength={60} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
      <p className="note">Tu profesor verá este nombre, tus lecciones y tus respuestas en este salón. No verá tu correo ni tus otras materias.</p>
      {error && <p className="alert error" role="alert">{error}</p>}
      <button className="btn btn-wide" disabled={busy || code.length !== 6 || name.trim().length < 2}>{busy ? 'Entrando…' : 'Entrar al salón'}</button>
    </form>
  </div>;
}
