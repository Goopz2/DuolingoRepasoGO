import { useCallback, useEffect, useState } from 'react';
import Icon from '../../components/Icon';
import { examError } from '../../lib/exams';
import { aportesApi, readDraft } from '../../lib/aportes';

// Los aportes del profesor, debajo de sus salones.
export default function AporteList({ onOpen, onCreate }) {
  const [list, setList] = useState(null);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    setError('');
    try { setList(await aportesApi.mine()); } catch (e) { setError(examError(e)); setList([]); }
  }, []);
  useEffect(() => { load(); }, [load]);
  const draft = readDraft();

  return <section className="aportes" aria-labelledby="tus-aportes">
    <div className="teacher-title">
      <div>
        <h1 id="tus-aportes">Tus aportes</h1>
        <p>Evaluaciones con nota. Tus alumnos entran con un enlace, sin crear cuenta, y tienen un solo intento.</p>
      </div>
      <button className="btn" onClick={onCreate}><Icon name="plus" size={20} /> {draft ? 'Seguir con mi borrador' : 'Crear aporte'}</button>
    </div>
    {error && <div className="alert error">{error} <button className="inline-link" onClick={load}>Reintentar</button></div>}
    {!list && <p className="teacher-wait" role="status">Cargando tus aportes…</p>}
    {list?.length > 0 && <div className="class-grid">
      {list.map((a) => <button key={a.id} className="class-card" onClick={() => onOpen(a.id)}>
        <span className="aporte-flag"><Icon name="exam" size={28} /></span>
        <span className="class-card-body"><b>{a.title}</b><span>{a.grade ? `${a.grade} · ` : ''}{a.sent === 0 ? 'nadie lo ha enviado' : a.sent === 1 ? '1 alumno lo envió' : `${a.sent} alumnos lo enviaron`}</span></span>
        <span className={`chip ${a.open ? 'good' : 'warn'}`}>{a.open ? 'Abierto' : 'Cerrado'}</span>
      </button>)}
    </div>}
    {list?.length === 0 && !error && <ul className="aporte-why">
      <li><b>Escribe tus preguntas</b> o sácalas de un PDF.</li>
      <li><b>Comparte el enlace</b> por WhatsApp.</li>
      <li><b>La app califica sola</b> y tú revisas lo que quieras.</li>
    </ul>}
  </section>;
}
