import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../../components/Icon';
import { slugify } from '../../lib/courseSchema';
import { playSound } from '../../utils/audio';
import { diploma, diplomaPng } from './diploma';
import TrophyStage from './TrophyStage';

// Primero el trofeo (recién ganado) y después el certificado. Desde el certificado se puede volver a ver.
// cert: { d: fecha, n: nombre }. onRename: si se puede corregir el nombre. fresh: recién ganado.
export default function Certificate({ course, cert, profileName, fresh, sound, onRename, onClose }) {
  const [name, setName] = useState(cert.n || profileName || 'Estudiante');
  const [state, setState] = useState(''); // '' · busy · error
  const [stage, setStage] = useState(Boolean(fresh));
  const [unveiled, setUnveiled] = useState(false); // viene del trofeo: el papel entra animado
  const main = useRef(null);
  const shown = name.trim() || profileName || 'Estudiante';
  const info = { name: shown, course, date: cert.d };
  const art = useMemo(() => diploma(info), [shown, course.id, cert.d]); // eslint-disable-line react-hooks/exhaustive-deps
  const canShare = typeof navigator.canShare === 'function' && window.matchMedia('(pointer: coarse)').matches;

  useEffect(() => { if (!stage) main.current?.focus({ preventScroll: true }); }, [stage]);

  async function save(share) {
    setState('busy');
    try {
      const blob = await diplomaPng(info);
      const file = new File([blob], `certificado-${slugify(course.name)}.png`, { type: 'image/png' });
      if (share && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: `Certificado de ${course.name}` });
      else {
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name;
        document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      }
      setState('');
    } catch (e) { setState(e?.name === 'AbortError' ? '' : 'error'); }
  }

  if (stage) return <TrophyStage course={course} sound={sound} onNext={() => { playSound('tap', sound); setUnveiled(true); setStage(false); }} onClose={onClose} />;
  return <div className={`cert ${unveiled ? 'is-fresh' : ''}`} role="dialog" aria-modal="true" aria-labelledby="cert-title" style={{ '--course': course.color }}>
    <header className="layer-head">
      <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={26} /></button>
      <div className="titles"><h2>Tu certificado</h2></div>
    </header>
    <main className="cert-body">
      <h1 id="cert-title" ref={main} tabIndex={-1}>{unveiled ? '¡Este certificado es tuyo!' : `Certificado de ${course.shortName}`}</h1>
      <div className="cert-paper" role="img" aria-label={`Certificado de ${shown} por completar ${course.name}`} dangerouslySetInnerHTML={{ __html: art }} />
      {onRename && <label className="field cert-name"><span>Nombre en el certificado</span>
        <input value={name} maxLength={48} onChange={(e) => setName(e.target.value)} onBlur={() => { setName(shown); if (shown !== cert.n) onRename(shown); }} autoComplete="name" /></label>}
      {state === 'error' && <p className="alert error" role="alert">No se pudo crear la imagen. Vuelve a intentarlo.</p>}
      <div className="cert-actions">
        <button type="button" className="btn" disabled={state === 'busy'} onClick={() => save(false)}>{state === 'busy' ? 'Preparando…' : 'Descargar imagen'}</button>
        {canShare && <button type="button" className="btn btn-secondary" disabled={state === 'busy'} onClick={() => save(true)}>Compartir</button>}
        <button type="button" className="btn btn-outline" onClick={() => setStage(true)}>Ver mi trofeo</button>
      </div>
      <p className="cert-note">Es un reconocimiento a tu esfuerzo, no un título oficial.</p>
    </main>
  </div>;
}
