import { useMemo, useState } from 'react';
import Icon from './Icon';
import { playSound } from '../utils/audio';
import Speech from './Speech';
import ComboPop, { comboMoment } from './ComboPop';
import { optionOrder } from '../utils/questions';

function normalize(v){return String(v??'').trim().toLowerCase();}

function Teach({step}){
  return <section className="study-card">
    <span className="study-tag">{step.tag||'Idea clave'}</span>
    <h1 className="challenge-title">{step.title}</h1>
    <p>{step.body}</p>
    {!!step.bullets?.length&&<div className="study-list">{step.bullets.map((x,i)=><div key={i}><span>{i+1}</span><span>{x}</span></div>)}</div>}
  </section>;
}
function Worked({step}){
  return <section className="study-card">
    <span className="study-tag">Ejemplo resuelto</span>
    <h1 className="challenge-title">{step.title}</h1>
    <div className="scenario">{step.scenario}</div>
    <div className="study-list">{step.solution.map((x,i)=><div key={i}><span><Icon name="check" size={16}/></span><span>{x}</span></div>)}</div>
    {step.why&&<div className="study-why"><b>Cómo pensarlo</b>{step.why}</div>}
  </section>;
}
function SelectStep({step,value,setValue,revealed}){
  const [order]=useState(()=>optionOrder(step.options));
  return <section className="study-card">
    <h1 className="challenge-title">Elige la respuesta correcta</h1>
    <Speech ok={revealed ? value === step.answer : undefined}>{step.q}</Speech>
    <div className="choices">{order.map((i,pos)=>{
      const o=step.options[i];
      let cls=value===i?'is-selected':'';
      if(revealed)cls=i===step.answer?'is-correct':value===i?'is-wrong':'is-dim';
      return <button type="button" key={o} disabled={revealed} className={`choice ${cls}`} onClick={()=>setValue(i)}><span className="choice-key">{pos+1}</span><span>{o}</span></button>;
    })}</div>
  </section>;
}
function ShortStep({step,value,setValue,revealed}){
  return <section className="study-card">
    <span className="study-tag">Escríbelo sin pistas</span>
    <h1 className="challenge-title">{step.prompt}</h1>
    {step.hint&&<p className="study-muted">{step.hint}</p>}
    <textarea className="textarea" value={value||''} disabled={revealed} onChange={e=>setValue(e.target.value)} placeholder="Escríbelo con tus propias palabras…" />
    {revealed&&<div className="model-answer"><small>Respuesta modelo</small>{step.model}</div>}
    {revealed&&!!step.checklist?.length&&<div className="study-list">{step.checklist.map((x,i)=><div key={i}><span><Icon name="check" size={16}/></span><span>{x}</span></div>)}</div>}
  </section>;
}
function ExtractStep({step,value,setValue,revealed}){
  const values=value||{};
  return <section className="study-card">
    <span className="study-tag">Caso de investigación</span>
    <h1 className="challenge-title">{step.title}</h1>
    <div className="scenario">{step.scenario}</div>
    {step.fields.map(([label,model],i)=><label className="extract-field" key={label}>
      <b>{label}</b>
      <textarea className="textarea sm" disabled={revealed} value={values[i]||''} onChange={e=>setValue({...values,[i]:e.target.value})} placeholder="Constrúyelo tú…" />
      {revealed&&<div className="model-answer"><small>Modelo posible</small>{model}</div>}
    </label>)}
  </section>;
}
function MatchStep({step,value,setValue,revealed}){
  const values=value||{}; const rights=step.pairs.map(x=>x[1]);
  const [order]=useState(()=>optionOrder(rights));
  return <section className="study-card">
    <span className="study-tag">Relaciona</span>
    <h1 className="challenge-title">{step.title}</h1>
    <div>{step.pairs.map(([left,right],i)=><div className="match-row" key={left}>
      <b>{left}</b>
      <select className="select" disabled={revealed} value={values[i]??''} onChange={e=>setValue({...values,[i]:e.target.value===''?undefined:Number(e.target.value)})}><option value="">Elige…</option>{order.map(j=><option value={j} key={rights[j]}>{rights[j]}</option>)}</select>
      {revealed&&<span className={values[i]===i?'match-ok':'match-bad'}>{values[i]===i?'Correcto':`→ ${right}`}</span>}
    </div>)}</div>
  </section>;
}
function NumberStep({step,value,setValue,revealed}){
  return <section className="study-card">
    <span className="study-tag">Cálculo</span>
    <h1 className="challenge-title">{step.title}</h1>
    <p>{step.prompt}</p>
    {step.formula&&<div className="formula">{step.formula}</div>}
    <input className="input" type="number" inputMode="decimal" disabled={revealed} value={value??''} onChange={e=>setValue(e.target.value)} placeholder="Resultado" />
  </section>;
}

export default function MethodologyStudyEngine({session,state,onProgress,onFinish,onClose}){
 const [steps,setSteps]=useState(()=>session.steps||[]);
 const [index,setIndex]=useState(0);
 const [value,setValue]=useState(null);
 const [revealed,setRevealed]=useState(false);
 const [needsRating,setNeedsRating]=useState(false);
 const [answers,setAnswers]=useState([]);
 const [retried,setRetried]=useState(new Set());
 const step=steps[index];
 const isPassive=step?.type==='teach'||step?.type==='worked';
 const canCheck=useMemo(()=>{
   if(!step||isPassive)return true;
   if(step.type==='select')return Number.isInteger(value);
   if(step.type==='short')return normalize(value).length>=8;
   if(step.type==='extract')return Object.keys(value||{}).length===step.fields.length&&Object.values(value||{}).every(v=>normalize(v).length>=4);
   if(step.type==='match')return step.pairs.every((_,i)=>Number.isInteger(value?.[i]));
   if(step.type==='number')return String(value??'').trim()!=='';
   return true;
 },[step,value,isPassive]);
 function objectiveOk(){
   if(step.type==='select')return value===step.answer;
   if(step.type==='match')return step.pairs.every((_,i)=>(value||{})[i]===i);
   if(step.type==='number'){const n=Number(value);return Number.isFinite(n)&&Math.abs(n-step.answer)<=step.tolerance;}
   return null;
 }
 function reveal(){
   if(!canCheck)return;
   if(isPassive){next();return;}
   setRevealed(true);
   const auto=objectiveOk();
   if(auto===null){setNeedsRating(true);return;}
   record(auto);
 }
 function record(ok){
   const id=step.id;
   const baseId=step.retryOf||id;
   const row={id:baseId,m:session.moduleId,ok};
   setAnswers(a=>[...a,row]);
   onProgress?.({...step,m:session.moduleId,id:baseId},baseId,ok);
   playSound(ok?'correct':'wrong',state.sound);
   if(!ok&&!retried.has(baseId)){
     setRetried(r=>new Set([...r,baseId]));
     setSteps(arr=>[...arr,{...step,id:`${baseId}-retry`,retryOf:baseId}]);
   }
 }
 function selfRate(rating){
   const ok=rating==='good';
   record(ok);
   setNeedsRating(false);
 }
 function next(){
   if(index>=steps.length-1){
     const total=answers.length||1;
     const correct=answers.filter(a=>a.ok).length;
     onFinish?.({correct,total,answers,meta:{mode:'study',title:session.title,moduleId:session.moduleId,lessonId:session.lessonId}});
     return;
   }
   setIndex(i=>i+1);setValue(null);setRevealed(false);setNeedsRating(false);playSound('tap',state.sound);
 }
 if(!step)return null;
 const pct=Math.round((index/Math.max(1,steps.length))*100);
 const lastAnswer=answers[answers.length-1];
 const graded=revealed&&!isPassive&&!needsRating;
 let combo=0;
 for(let i=answers.length-1;i>=0&&answers[i].ok;i-=1)combo+=1;
 const footClass=graded?(lastAnswer?.ok?'is-correct':'is-wrong'):'';
 const feedbackText=step.explanation||(step.type==='number'?`Resultado: ${step.answer}`:'');
 return <div className="lesson">
  <header className="lesson-head">
   <button className="icon-btn" onClick={onClose} aria-label="Salir"><Icon name="close" size={26}/></button>
   <div className={`progress ${pct?'':'is-empty'}`}><i style={{width:`${pct}%`}}/></div>
   <span className="lesson-stat count">{index+1}/{steps.length}</span>
  </header>
  <main className="lesson-main"><div className="lesson-stage" key={index}>
   {step.type==='teach'&&<Teach step={step}/>}
   {step.type==='worked'&&<Worked step={step}/>}
   {step.type==='select'&&<SelectStep step={step} value={value} setValue={setValue} revealed={revealed}/>}
   {step.type==='short'&&<ShortStep step={step} value={value} setValue={setValue} revealed={revealed}/>}
   {step.type==='extract'&&<ExtractStep step={step} value={value} setValue={setValue} revealed={revealed}/>}
   {step.type==='match'&&<MatchStep step={step} value={value} setValue={setValue} revealed={revealed}/>}
   {step.type==='number'&&<NumberStep step={step} value={value} setValue={setValue} revealed={revealed}/>}
  </div></main>
  <footer className={`lesson-foot ${footClass}`}>{graded&&comboMoment(combo)&&<ComboPop key={`${index}-${combo}`} combo={combo}/>}<div className="lesson-foot-inner">
   {needsRating
    ?<div className="self-rate"><span>Compárala con tu respuesta:</span><div className="buttons">
      <button className="btn btn-outline is-muted" onClick={()=>selfRate('bad')}>No la tenía</button>
      <button className="btn btn-outline is-muted" onClick={()=>selfRate('almost')}>Casi</button>
      <button className="btn" onClick={()=>selfRate('good')}>La tenía</button>
     </div></div>
    :<>
     {graded
      ?<div className="feedback" role="status"><span className="feedback-icon"><Icon name={lastAnswer?.ok?'check':'close'} size={44}/></span><div><h3>{lastAnswer?.ok?'¡Bien hecho!':'Corrige la idea'}</h3>{feedbackText&&<p>{feedbackText}</p>}</div></div>
      :<span className="foot-hint">{isPassive?'Lee con calma y continúa':'Responde y comprueba'}</span>}
     {revealed&&!isPassive
      ?<button className="btn" onClick={next}>{index===steps.length-1?'Terminar':'Continuar'}</button>
      :<button className="btn" disabled={!canCheck} onClick={reveal}>{isPassive?'Continuar':'Comprobar'}</button>}
    </>}
  </div></footer>
 </div>;
}
