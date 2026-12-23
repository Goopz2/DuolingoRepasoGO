import { useEffect, useMemo, useRef, useState } from 'react';
import Brand from '../../components/Brand';
import Mascot from '../../components/Mascot';
import { answered, cleanName, deviceId, examError, itemsOf, prettyName, readLocal, templateOf, validName, writeLocal } from '../../lib/exams';
import { apiForCode } from '../../lib/aportes';
import Icon from '../../components/Icon';
import { canSpeak, speak } from '../../lib/speech';
import ExamPic, { ExamScene } from './ExamPic';
import { MATH_CARDS, WHOLE, saysMath } from './ExamMathCards';
import { FREE_CARDS, saysFree } from './ExamFreeCards';
import '../../styles/exams.css';

// El alumno responde el aporte: escribe su nombre, contesta una sección por pantalla y lo envía una sola vez.
// Las respuestas se guardan en el dispositivo mientras responde, por si se cae el internet o recarga la página.
export default function ExamTake({ code }) {
  const examsApi = apiForCode(code);
  const device = useMemo(deviceId, []);
  const [exam, setExam] = useState(null);
  const [error, setError] = useState('');
  const [state, setState] = useState(() => readLocal(code) || { name: '', answers: {}, step: -1 });
  const [sentAs, setSentAs] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const top = useRef(null);

  useEffect(() => {
    document.title = 'Aporte · Repaso GO';
    (async () => {
      try {
        const [info, check] = await Promise.all([examsApi.info(code), examsApi.check(code, device)]);
        setExam(info);
        if (check?.sent) setSentAs(check.name);
        else if (readLocal(code)?.sentAt) {
          // El profe le dio otro intento: empieza de cero.
          const fresh = { name: readLocal(code).name || '', answers: {}, step: -1 };
          writeLocal(code, fresh);
          setState(fresh);
        }
      } catch (e) {
        setError(examError(e));
      }
    })();
  }, [code, device, examsApi]);

  const template = exam && templateOf(exam);
  const cards = useMemo(() => (template ? cardsOf(template) : []), [template]);
  const update = (changes) => setState((s) => { const next = { ...s, ...(typeof changes === 'function' ? changes(s) : changes) }; writeLocal(code, next); return next; });
  const answer = (id, value) => update((s) => ({ answers: { ...s.answers, [id]: value } }));
  const go = (step) => { update({ step }); top.current?.scrollIntoView({ block: 'start' }); window.scrollTo({ top: 0 }); };

  async function send() {
    setSending(true);
    setSendError('');
    try {
      await examsApi.submit(code, prettyName(state.name), device, state.answers);
      writeLocal(code, { ...state, sentAt: new Date().toISOString() });
      setConfirming(false);
      setSentAs(prettyName(state.name));
    } catch (e) {
      setSendError(examError(e));
    } finally {
      setSending(false);
    }
  }

  const missing = cards.findIndex((c) => !isDone(c, state.answers));
  let body;
  if (error) body = <Notice clip="sad" title="No se pudo abrir el aporte" text={error} />;
  else if (!exam) body = <p className="exam-wait" role="status">Abriendo el aporte…</p>;
  else if (!template) body = <Notice clip="sad" title="Este aporte no se puede abrir" text="Actualiza la página. Si sigue igual, avísale a tu profe." />;
  else if (sentAs) body = <Notice clip="celebrate" title={`¡Listo, ${sentAs.split(' ')[0]}!`} text="Tu aporte ya se envió. Tu profe lo va a revisar y calificar." />;
  else if (!exam.open) body = <Notice clip="sad" title="El aporte está cerrado" text="Tu profe ya no está recibiendo respuestas." />;
  else if (state.step < 0) body = <Start exam={exam} template={template} name={state.name} onName={(name) => update({ name })} onStart={() => go(0)} />;
  else body = <Quiz template={template} cards={cards} state={state} onAnswer={answer} onStep={go} onSend={() => setConfirming(true)} />;

  return <div className="exam-page" ref={top}>
    <header className="exam-head"><Brand />{state.step >= 0 && !sentAs && exam?.open && <span className="exam-who">{prettyName(state.name)}</span>}</header>
    <main className="exam-main">{body}</main>
    {confirming && <div className="quit" role="dialog" aria-modal="true" aria-labelledby="exam-send-title">
      <div className="quit-card exam-confirm">
        <Mascot clip="study" />
        <h2 id="exam-send-title">¿Enviar tu aporte?</h2>
        <p>{template && missingText(template, state.answers)} Solo tienes <b>un intento</b>: después de enviarlo ya no podrás cambiar tus respuestas.</p>
        {sendError && <div className="alert error">{sendError}</div>}
        <div className="exam-confirm-actions">
          {missing >= 0
            ? <button className="btn btn-outline" onClick={() => { setConfirming(false); go(missing); }} disabled={sending} autoFocus>Ir a la que falta</button>
            : <button className="btn btn-outline" onClick={() => setConfirming(false)} disabled={sending} autoFocus>Seguir revisando</button>}
          <button className="btn" onClick={send} disabled={sending}>{sending ? 'Enviando…' : 'Sí, enviar'}</button>
        </div>
      </div>
    </div>}
  </div>;
}

function missingText(template, answers) {
  const left = itemsOf(template).length - answered(template, answers);
  return left ? `Te ${left === 1 ? 'falta 1 respuesta' : `faltan ${left} respuestas`}.` : 'Respondiste todo.';
}

function Notice({ clip, title, text }) {
  return <section className="exam-notice">
    <Mascot clip={clip} />
    <h1>{title}</h1>
    <p>{text}</p>
  </section>;
}

function Start({ exam, template, name, onName, onStart }) {
  const ok = validName(name);
  const [tried, setTried] = useState(false);
  return <form className="exam-start" onSubmit={(e) => { e.preventDefault(); setTried(true); if (ok) onStart(); }}>
    <Mascot clip="wave" />
    <p className="exam-eyebrow">{template.grade}</p>
    <h1>{exam.title}</h1>
    {exam.teacher && <p className="exam-teacher">Tu profe: <b>{exam.teacher}</b></p>}
    <Listen text="Escribe tu nombre y tu apellido. Después toca el botón verde: Empezar el aporte. Solo tienes un intento." />
    <label className="field exam-name">
      <span>Escribe tu nombre completo</span>
      <input value={name} onChange={(e) => onName(e.target.value)} onBlur={() => onName(cleanName(name))} placeholder="Nombre y apellido" autoComplete="name" autoCapitalize="words" maxLength={80} aria-invalid={tried && !ok} />
      {tried && !ok ? <small className="exam-bad">Escribe tu nombre y tu apellido, por ejemplo: «Ana Pérez».</small> : <small>Como aparece en la lista de tu profe.</small>}
    </label>
    <div className="exam-once">
      <b>Solo tienes un intento</b>
      <span>{template.sections.length === 1 ? 'Es 1 pregunta' : `Son ${template.sections.length} preguntas`}{exam.content ? '' : ', con dibujos'}. Al final revisas y lo envías.</span>
    </div>
    <button className="btn btn-wide exam-big" type="submit">Empezar el aporte</button>
  </form>;
}

// Cada pantalla tiene una sola cosa que responder: más fácil para niños de 3er grado.
export function cardsOf(template) {
  const cards = [];
  template.sections.forEach((section, s) => {
    let groups;
    if (section.kind === 'choice') groups = [...new Set(section.items.map((i) => i.pic))].map((pic) => section.items.filter((i) => i.pic === pic));
    else if (section.kind === 'story' || section.kind === 'pairs' || WHOLE.includes(section.kind)) groups = [section.items];
    else groups = section.items.map((i) => [i]);
    groups.forEach((items, part) => cards.push({ key: `${section.id}-${part}`, section, s, items, part, parts: groups.length }));
  });
  return cards;
}
export const isDone = (card, answers) => card.items.every((i) => String(answers[i.id] ?? '').trim());

function sayOf(card) {
  const { section, items } = card;
  const item = items[0];
  if (section.kind === 'choice') return `${section.title}. ¿La palabra ${item.label} es masculino o femenino? ¿Es singular o plural?`;
  if (section.kind === 'color') return `${section.title}. Toca la palabra que está bien escrita.`;
  if (section.kind === 'blank') return `Completa la oración. ${item.before} ... ${item.after}. Elige: ${section.words.join(', ')}.`;
  if (section.kind === 'story') return `${section.text} ... ${item.ask} ${item.options.join(', o ')}.`;
  if (section.kind in MATH_CARDS) return saysMath(card);
  if (section.kind in FREE_CARDS) return saysFree(card);
  return `Mira el dibujo. ¿Qué tono de voz está usando? Escríbelo.${section.words ? ` Puede ser: ${section.words.join(', ')}.` : ''}`;
}

export function Listen({ text, label = 'Escuchar' }) {
  if (!canSpeak()) return null;
  return <button type="button" className="exam-listen" onClick={() => speak(text, 'es-ES', 0.88)} aria-label={label}>
    <Icon name="volume" size={26} /><span>{label}</span>
  </button>;
}

export function Quiz({ template, cards, state, onAnswer, onStep, onSend }) {
  const step = Math.min(Math.max(state.step, 0), cards.length - 1);
  const card = cards[step];
  const { section } = card;
  const last = step === cards.length - 1;
  const ready = isDone(card, state.answers);
  const doneCount = cards.filter((c) => isDone(c, state.answers)).length;
  const props = { card, answers: state.answers, onAnswer };
  const MathCard = MATH_CARDS[section.kind] || FREE_CARDS[section.kind];
  return <section className="exam-quiz">
    <div className="exam-bar" aria-label={`Llevas ${doneCount} de ${cards.length}`}><span style={{ width: `${Math.max(4, (doneCount / cards.length) * 100)}%` }} /></div>
    <div className="exam-progress">
      {template.sections.map((s, i) => {
        const mine = cards.filter((c) => c.s === i);
        const full = mine.every((c) => isDone(c, state.answers));
        return <button key={s.id} className={i === card.s ? 'is-now' : full ? 'is-done' : ''} onClick={() => onStep(cards.indexOf(mine[0]))} aria-label={`Ir a la pregunta ${i + 1}`}>{full && i !== card.s ? '✓' : i + 1}</button>;
      })}
    </div>
    <div className="exam-section" key={card.key}>
      <p className="exam-eyebrow">Pregunta {card.s + 1} de {template.sections.length}{card.parts > 1 ? ` · parte ${card.part + 1} de ${card.parts}` : ''}</p>
      <div className="exam-title"><h1>{section.title}</h1><Listen text={sayOf(card)} /></div>
      <p className="exam-hint">{section.hint}</p>
      {section.kind === 'choice' && <ChoiceCard {...props} />}
      {section.kind === 'color' && <ColorCard {...props} />}
      {section.kind === 'blank' && <BlankCard {...props} />}
      {section.kind === 'story' && <StoryCard {...props} />}
      {section.kind === 'open' && <OpenCard {...props} />}
      {MathCard && <MathCard {...props} />}
    </div>
    <div className="exam-nav">
      {step > 0 ? <button className="btn btn-outline" onClick={() => onStep(step - 1)}>← Atrás</button> : <span />}
      {last ? <button className="btn btn-gold" onClick={onSend}>Revisar y enviar</button>
        : ready ? <button className="btn" onClick={() => onStep(step + 1)}>Siguiente →</button>
          : <button className="btn btn-outline" onClick={() => onStep(step + 1)}>Saltar</button>}
    </div>
  </section>;
}

const Options = ({ item, value, onAnswer, className = '' }) => <div className={`exam-options ${className}`} role="radiogroup" aria-label={item.ask || item.label}>
  {item.options.map((o) => <button key={o} type="button" role="radio" aria-checked={value === o} className={value === o ? 'is-on' : ''} onClick={() => onAnswer(item.id, o)}>{o}</button>)}
</div>;

function ChoiceCard({ card, answers, onAnswer }) {
  const first = card.items[0];
  return <div className="exam-card exam-solo">
    <span className="exam-frame"><ExamPic pic={first.pic} size={150} label={first.label} /></span>
    <b className="exam-word">{first.label}</b>
    {card.items.map((item) => <div key={item.id} className="exam-row">
      <span className="exam-ask">{item.ask}</span>
      <Options item={item} value={answers[item.id]} onAnswer={onAnswer} />
    </div>)}
  </div>;
}

function ColorCard({ card, answers, onAnswer }) {
  const item = card.items[0];
  return <div className="exam-card exam-solo exam-color">
    <ExamPic pic={item.pic} size={160} label="Dibujo" />
    <Options item={item} value={answers[item.id]} onAnswer={onAnswer} className="is-crayon" />
  </div>;
}

function BlankCard({ card, answers, onAnswer }) {
  const item = card.items[0];
  const { section } = card;
  return <div className="exam-card exam-solo is-left">
    <p className="exam-sentence">{item.before} <span className={`exam-blank${answers[item.id] ? ' is-full' : ''}`}>{answers[item.id] || '______'}</span> {item.after}</p>
    <span className="exam-ask">Toca la palabra que va en el espacio:</span>
    <Options item={{ ...item, options: section.words, ask: 'Elige una palabra' }} value={answers[item.id]} onAnswer={onAnswer} className="is-three" />
  </div>;
}

function StoryCard({ card, answers, onAnswer }) {
  const { section } = card;
  return <>
    <blockquote className="exam-story">{section.text}</blockquote>
    {card.items.map((item) => <div key={item.id} className="exam-card exam-solo">
      <span className="exam-ask">{item.ask}</span>
      <Options item={item} value={answers[item.id]} onAnswer={onAnswer} className="is-stack" />
    </div>)}
  </>;
}

function OpenCard({ card, answers, onAnswer }) {
  const item = card.items[0];
  const n = card.part + 1;
  return <label className="exam-card exam-solo exam-open">
    {card.section.words && <span className="exam-bank" aria-label="Palabras para usar">{card.section.words.map((w) => <b key={w}>{w}</b>)}</span>}
    <ExamScene scene={item.scene} size={420} label={item.label} />
    <span className="exam-ask">Dibujo {n}: ¿qué tono de voz usa?</span>
    <input className="input" value={answers[item.id] || ''} onChange={(e) => onAnswer(item.id, e.target.value.slice(0, 60))} placeholder="Escribe aquí tu respuesta" maxLength={60} autoComplete="off" />
  </label>;
}
