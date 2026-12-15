import { useRef, useState } from 'react';
import Icon from '../../components/Icon';
import { MODULE_COLORS } from '../../lib/courseSchema';
import { extractPdfText } from './extractPdfText';
import { GENERATE_ENDPOINT, GeneratorUnavailableError, generateCourse } from './generateCourse';
import studyImg from '../../assets/illustrations/meto-study.svg';
import emptyImg from '../../assets/illustrations/meto-empty.svg';
import doubtImg from '../../assets/illustrations/peluche-duda.svg';
import celebrateImg from '../../assets/illustrations/meto-celebrate.svg';

const ICONS = ['book', 'research', 'scales', 'terminal', 'brain', 'chart', 'case', 'spark'];
const STEPS = ['name', 'files', 'review', 'generate'];

let fileSeq = 0;

export default function PdfImport({ onClose, onCreate, onOpenCourse }) {
  const [step, setStep] = useState('name');
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('book');
  const [color, setColor] = useState(MODULE_COLORS[1]);
  const [files, setFiles] = useState([]); // { key, name, status: 'reading'|'ready'|'error', progress, result, error }
  const [over, setOver] = useState(false);
  const [gen, setGen] = useState({ status: 'idle' }); // idle | working | unavailable | error | done
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  const ready = files.filter((f) => f.status === 'ready' && f.result.slides.length);
  const reading = files.some((f) => f.status === 'reading');
  const slideCount = ready.reduce((sum, f) => sum + f.result.slides.length, 0);
  const stepIndex = STEPS.indexOf(step);

  function patch(key, changes) {
    setFiles((list) => list.map((f) => (f.key === key ? { ...f, ...changes } : f)));
  }

  function addFiles(list) {
    const pdfs = Array.from(list || []).filter((f) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name));
    for (const file of pdfs) {
      const key = ++fileSeq;
      setFiles((prev) => [...prev, { key, name: file.name, status: 'reading', progress: 0 }]);
      extractPdfText(file, (done, total) => patch(key, { progress: Math.round((done / total) * 100) }))
        .then((result) => patch(key, result.slides.length
          ? { status: 'ready', result }
          : { status: 'error', error: 'No encontramos texto. ¿Es un PDF escaneado?' }))
        .catch((error) => patch(key, { status: 'error', error: error?.message || 'No se pudo leer el PDF.' }));
    }
  }

  async function generate() {
    setStep('generate');
    setGen({ status: 'working' });
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const { data, skipped } = await generateCourse({
        title: name.trim(),
        sources: ready.map((f) => f.result),
        signal: controller.signal,
        onProgress: (progress) => setGen({ status: 'working', progress })
      });
      const course = onCreate({
        name: name.trim(),
        icon,
        color,
        data,
        sources: ready.map((f) => ({ fileName: f.result.fileName, pageCount: f.result.pageCount }))
      });
      setGen({ status: 'done', course, skipped });
    } catch (error) {
      if (error?.name === 'AbortError') return;
      setGen({ status: error instanceof GeneratorUnavailableError ? 'unavailable' : 'error', message: error?.message });
    }
  }

  function close() {
    abortRef.current?.abort();
    onClose();
  }

  function back() {
    if (step === 'files') setStep('name');
    else if (step === 'review') setStep('files');
    else if (step === 'generate' && gen.status !== 'working' && gen.status !== 'done') setStep('review');
  }

  let footer = null;
  if (step === 'name') {
    footer = <button className="btn" disabled={name.trim().length < 2} onClick={() => setStep('files')}>Continuar</button>;
  } else if (step === 'files') {
    footer = <button className="btn" disabled={!ready.length || reading} onClick={() => setStep('review')}>{reading ? 'Leyendo…' : 'Continuar'}</button>;
  } else if (step === 'review') {
    footer = <button className="btn" onClick={generate}>Crear mi repaso</button>;
  } else if (gen.status === 'done') {
    footer = <button className="btn" onClick={() => onOpenCourse(gen.course.id)}>Empezar a repasar</button>;
  } else if (gen.status === 'unavailable' || gen.status === 'error') {
    footer = <button className="btn btn-outline" onClick={back}>Volver</button>;
  }

  return (
    <div className="lesson">
      <header className="lesson-head">
        <button className="icon-btn" onClick={close} aria-label="Cerrar"><Icon name="close" size={26} /></button>
        <div className="progress"><i style={{ width: `${Math.max(6, ((stepIndex + (gen.status === 'done' ? 1 : 0)) / STEPS.length) * 100)}%` }} /></div>
        {stepIndex > 0 && step !== 'generate' && <button className="icon-btn" onClick={back} aria-label="Atrás"><Icon name="chevronLeft" size={24} /></button>}
      </header>

      <main className="lesson-main">
        <div className="lesson-stage importer">
          {step === 'name' && <>
            <span className="challenge-kicker">Nueva materia · paso 1 de 3</span>
            <h1>¿Qué materia vas a repasar?</h1>
            <p className="lead">Ponle nombre; luego subes las diapositivas de clase en PDF.</p>
            <label className="field">
              <span>Nombre de la materia</span>
              <input autoFocus value={name} maxLength={60} onChange={(e) => setName(e.target.value)} placeholder="Ej.: Redes de Computadoras" />
            </label>
            <div className="field">
              <span>Ícono</span>
              <div className="icon-row">
                {ICONS.map((key) => (
                  <button key={key} type="button" className={`icon-choice ${icon === key ? 'is-selected' : ''}`} onClick={() => setIcon(key)} aria-label={`Ícono ${key}`}>
                    <Icon name={key} size={24} />
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <span>Color</span>
              <div className="color-row">
                {MODULE_COLORS.map((c) => (
                  <button key={c} type="button" className={`swatch ${color === c ? 'is-selected' : ''}`} style={{ '--swatch': c }} onClick={() => setColor(c)} aria-label={`Color ${c}`}>
                    {color === c && <Icon name="check" size={16} />}
                  </button>
                ))}
              </div>
            </div>
          </>}

          {step === 'files' && <>
            <span className="challenge-kicker">Nueva materia · paso 2 de 3</span>
            <h1>Sube tus diapositivas</h1>
            <p className="lead">Puedes subir varios PDF. Los leemos aquí mismo, en tu dispositivo.</p>
            <div
              className={`dropzone ${over ? 'is-over' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => inputRef.current?.click()}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setOver(true); }}
              onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); addFiles(e.dataTransfer.files); }}
            >
              <span className="drop-icon"><Icon name="upload" size={32} /></span>
              <b>Arrastra tus PDF aquí</b>
              <span>o toca para elegir archivos</span>
              <input ref={inputRef} type="file" accept="application/pdf,.pdf" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }} />
            </div>
            {files.length > 0 && <div className="file-list">
              {files.map((f) => (
                <div className="file-row" key={f.key}>
                  <span className="file-icon">PDF</span>
                  <div style={{ minWidth: 0 }}>
                    <b>{f.name}</b>
                    {f.status === 'reading' && <small>Leyendo diapositivas… {f.progress}%</small>}
                    {f.status === 'ready' && <small className="ok">{f.result.slides.length} diapositivas con texto</small>}
                    {f.status === 'error' && <small className="err">{f.error}</small>}
                  </div>
                  <button className="icon-btn" aria-label={`Quitar ${f.name}`} onClick={() => setFiles((list) => list.filter((x) => x.key !== f.key))}><Icon name="trash" size={20} /></button>
                </div>
              ))}
            </div>}
          </>}

          {step === 'review' && <>
            <span className="challenge-kicker">Nueva materia · paso 3 de 3</span>
            <h1>Todo listo para {name.trim()}</h1>
            <p className="lead">Encontramos {slideCount} diapositivas en {ready.length} {ready.length === 1 ? 'archivo' : 'archivos'}. Con ellas armaremos módulos, lecciones, casos, tarjetas y un simulacro.</p>
            <div className="slide-preview">
              {ready.flatMap((f) => f.result.slides.slice(0, 6).map((s) => (
                <div key={`${f.key}-${s.page}`}><small>{f.result.fileName} · diapositiva {s.page}</small><p>{s.text}</p></div>
              )))}
            </div>
          </>}

          {step === 'generate' && gen.status === 'working' && <div className="gen-state">
            <img src={studyImg} alt="" />
            <h2>Creando tus lecciones</h2>
            <p>{gen.progress?.phase === 'modules'
              ? `Escribiendo retos: ${gen.progress.done} de ${gen.progress.total} módulos listos.`
              : `Leyendo ${slideCount} diapositivas y organizando los temas…`}</p>
            {gen.progress?.phase === 'modules' && <div className="progress" style={{ width: '100%', maxWidth: 360 }}>
              <i style={{ width: `${Math.max(6, (gen.progress.done / gen.progress.total) * 100)}%` }} />
            </div>}
            <span className="dots"><i /><i /><i /></span>
            <small className="eyebrow">Puede tardar 1–2 minutos</small>
          </div>}

          {step === 'generate' && gen.status === 'unavailable' && <div className="gen-state">
            <img src={emptyImg} alt="" />
            <h2>Tus diapositivas están listas</h2>
            <p>Ya leímos {slideCount} diapositivas, pero el generador con IA todavía no está activado en este servidor.</p>
            <div className="contract">
              Para activarlo agrega <code>ANTHROPIC_API_KEY</code> en las variables de entorno (Netlify o <code>.env</code> en local) y vuelve a desplegar.
              Endpoint: <code>POST {GENERATE_ENDPOINT}</code>.
            </div>
          </div>}

          {step === 'generate' && gen.status === 'error' && <div className="gen-state">
            <img src={doubtImg} alt="" />
            <h2>No pudimos crear el repaso</h2>
            <p>{gen.message}</p>
            <button className="btn btn-outline" onClick={generate}>Intentar de nuevo</button>
          </div>}

          {step === 'generate' && gen.status === 'done' && <div className="gen-state">
            <img src={celebrateImg} alt="" />
            <h2>¡Tu materia está lista!</h2>
            <p>{gen.course.data.modules.length} módulos y {Object.values(gen.course.data.lesson_defs).flat().length} lecciones creadas desde tus diapositivas.</p>
            {gen.skipped?.length > 0 && <p className="alert info">No pudimos crear retos para: {gen.skipped.join(', ')}.</p>}
          </div>}
        </div>
      </main>

      {footer && <footer className="lesson-foot">
        <div className="lesson-foot-inner">
          <span className="foot-hint">{step === 'files' && slideCount ? `${slideCount} diapositivas leídas` : ''}</span>
          {footer}
        </div>
      </footer>}
    </div>
  );
}
