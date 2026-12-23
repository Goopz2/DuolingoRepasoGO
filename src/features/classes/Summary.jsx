import { useState } from 'react';
import Icon from '../../components/Icon';
import Mascot from '../../components/Mascot';
import Ring, { tone } from '../../components/Ring';
import { Avatar, avatarBackgroundOptions, avatarOptions } from '../../components/Avatar';
import { answerText, questionText } from '../../lib/classReport';

// Resumen del salón: qué reforzar, cómo va cada tema, cómo va cada alumno y qué preguntas cuestan más.
const WORD = { good: 'Va bien', warn: 'Casi', bad: 'Por reforzar', mute: 'Sin respuestas' };
const LANES = [
  { id: 'support', title: 'Necesitan apoyo', note: 'Aciertan menos de 6 de cada 10, con 10 respuestas o más', has: (s) => s.status === 'support' },
  { id: 'ok', title: 'Van al día', note: 'Practicaron en los últimos 7 días', has: (s) => s.status === 'ok' },
  { id: 'idle', title: 'Sin practicar', note: 'Llevan más de una semana o no han empezado', has: (s) => s.status === 'idle' || s.status === 'new' }
];
const MAX = 12; // caritas por grupo; el resto se ve en «Alumnos»

// El salón no conoce el avatar de cada alumno: se le asigna una carita fija para reconocerlo de un vistazo.
// Van por orden de llegada, así un alumno nuevo no le cambia la carita a los demás, y no se repiten hasta usarlas todas.
function giveFaces(students) {
  const order = [...students].sort((a, b) => String(a.joinedAt).localeCompare(String(b.joinedAt)) || String(a.id).localeCompare(String(b.id)));
  return new Map(order.map((s, n) => [s.id, { avatarKey: avatarOptions[(n * 7 + 3) % avatarOptions.length], avatarBg: avatarBackgroundOptions[(n * 3) % avatarBackgroundOptions.length] }]));
}
const short = (name) => { const [first, last] = name.trim().split(/\s+/); return last ? `${first} ${last[0]}.` : first; };

export default function Summary({ sum, published, onRefresh, onStudents }) {
  const [all, setAll] = useState(false);
  if (!sum.answers) return <section className="panel-empty">
    <h2>Todavía no hay respuestas</h2>
    <p>{published ? 'Comparte el código. Cuando tus alumnos practiquen, aquí verás qué temas les cuestan.' : 'Revisa las preguntas y abre el salón para que tus alumnos puedan entrar.'}</p>
    <button className="btn btn-outline" onClick={onRefresh}>Actualizar</button>
  </section>;
  const weak = sum.weakest[0]?.accuracy < 75 ? sum.weakest[0] : null;
  const early = !sum.weakest.length; // con menos de 5 respuestas por tema todavía no se puede decir nada
  const right = weak ? Math.round(weak.accuracy / 10) : 0;
  const questions = sum.questions.slice(0, all ? 8 : 4);
  const more = Math.min(8, sum.questions.length) - 4;
  const faces = giveFaces(sum.students);

  return <div className="summary">
    <section className={`focus ${weak ? '' : early ? 'is-early' : 'is-good'}`}>
      <Mascot clip={weak ? 'search' : early ? 'wave' : 'celebrate'} outfit={weak || early ? null : 'party'} />
      <div>
        <h2>{weak ? `Toca reforzar «${weak.title}»` : early ? 'Ya empezaron a practicar' : '¡Tu grupo va muy bien!'}</h2>
        {weak ? <>
          <p>Es lo que más les cuesta: aciertan {right} de cada 10.</p>
          <div className="dots" aria-hidden="true">{Array.from({ length: 10 }, (_, n) => <i key={n} className={n < right ? 'is-ok' : ''} style={{ '--n': n }}><Icon name={n < right ? 'check' : 'close'} size={18} /></i>)}</div>
        </> : <p>{early ? 'Con unas respuestas más te diremos qué tema conviene reforzar.' : 'Ningún tema baja de 75% de aciertos.'}</p>}
      </div>
    </section>

    <dl className="figures">
      <div className={`tone-${tone(sum.accuracy)}`}><i aria-hidden="true"><Icon name="target" size={28} /></i><dt>Aciertos del grupo</dt><dd>{sum.accuracy}%</dd></div>
      <div className="is-week"><i aria-hidden="true"><Icon name="flame" size={28} /></i><dt>Practicaron esta semana</dt><dd>{sum.activeWeek} <small>de {sum.students.length}</small></dd></div>
      <div className="is-answers"><i aria-hidden="true"><Icon name="check" size={28} /></i><dt>Respuestas en total</dt><dd>{sum.answers.toLocaleString('es')}</dd></div>
    </dl>

    <section className="panel is-wide">
      <h2>Cómo va cada tema</h2>
      <ul className="topics">
        {sum.modules.map((m) => <li key={m.id} className={`tone-${tone(m.accuracy)}`}>
          <Ring value={m.accuracy} />
          <b>{m.title}</b>
          <small>{WORD[tone(m.accuracy)]}</small>
        </li>)}
      </ul>
    </section>

    <section className="panel">
      <div className="panel-head"><h2>Cómo va cada alumno</h2><button type="button" className="inline-link" onClick={onStudents}>Ver la lista</button></div>
      {LANES.map((lane) => { const list = sum.students.filter(lane.has); return list.length > 0 && <div key={lane.id} className={`lane is-${lane.id}`}>
        <h3>{lane.title} <em>{list.length}</em></h3>
        <p>{lane.note}</p>
        <ul>{list.slice(0, MAX).map((s) => <li key={s.id} title={s.name}>
          <Avatar {...faces.get(s.id)} size={56} />
          <b>{short(s.name)}</b>
          {s.accuracy != null && <small>{s.accuracy}%</small>}
        </li>)}{list.length > MAX && <li><button type="button" className="lane-more" onClick={onStudents}>+{list.length - MAX}</button></li>}</ul>
      </div>; })}
    </section>

    <section className="panel">
      <h2>Lo que más fallan</h2>
      {questions.length ? <ol className="hard">
        {questions.map((q) => <li key={q.id}>
          <em>Fallada {q.answers - q.correct} de {q.answers} veces</em>
          <p>{questionText(q.item)}</p>
          <span className="hard-answer"><Icon name="check" size={20} /><span>{answerText(q.item)}</span></span>
        </li>)}
      </ol> : <p className="note">Aparecerán cuando una pregunta tenga al menos 3 respuestas y algún fallo.</p>}
      {more > 0 && <button type="button" className="btn btn-outline btn-sm" onClick={() => setAll(!all)}>{all ? 'Ver menos' : `Ver ${more} más`}</button>}
    </section>
  </div>;
}
