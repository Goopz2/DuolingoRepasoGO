import { useMemo, useState } from 'react';
import Icon from './Icon';
import Brand from './Brand';
import Mascot from './Mascot';
import panelShot from '../assets/panel.webp';
import Avatar, { avatarOptions, avatarBackgroundOptions, avatarLabel } from './Avatar';
import { useAuth } from '../contexts/AuthContext';

function friendlyError(error) {
  const code = String(error?.code || '').toLowerCase();
  const m = String(error?.message || error || '').toLowerCase();
  if (code === 'email_not_confirmed' || m.includes('email not confirmed')) return 'Tu cuenta existe, pero todavía falta confirmar el correo. Abre el mensaje de Supabase y pulsa el enlace de confirmación.';
  if (code === 'invalid_credentials' || m.includes('invalid login credentials')) return 'Correo o contraseña incorrectos. Si acabas de registrarte, confirma primero tu correo. Si ya lo confirmaste, revisa la contraseña o usa “¿Olvidaste tu contraseña?”.';
  if (code === 'email_exists' || m.includes('already registered') || m.includes('user already registered')) return 'Ya existe una cuenta con ese correo. Inicia sesión o recupera tu contraseña.';
  if (code === 'email_address_not_authorized') return 'Supabase no puede enviar correos a esta dirección con la configuración SMTP actual.';
  if (code === 'email_address_invalid') return 'Ese correo no puede usarse. Prueba con una dirección de correo real.';
  if (m.includes('failed to fetch') || m.includes('networkerror') || m.includes('load failed')) return 'No pudimos conectarnos con el servidor. Revisa tu internet e inténtalo otra vez en un momento.';
  if (m.includes('provider is not enabled')) return 'El ingreso con Google todavía no está activado. Usa tu correo y contraseña.';
  if (m.includes('password')) return 'Usa una contraseña de al menos 8 caracteres.';
  if (m.includes('rate limit')) return 'Hiciste varios intentos seguidos. Espera un momento y vuelve a probar.';
  if (m.includes('database error')) return 'No pudimos crear tu perfil. Revisa el trigger y las tablas de Supabase.';
  return error?.message || 'No se pudo completar la operación. Inténtalo nuevamente.';
}

function StudyHeroArt() {
  return <div className="hero-art" aria-hidden="true"><Mascot clip="wave" /></div>;
}

function AuthField({ label, type = 'text', value, onChange, placeholder, autoComplete, minLength, maxLength, hint }) {
  return <label className="field">
    <span>{label}</span>
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={autoComplete} minLength={minLength} maxLength={maxLength} required />
    {hint && <small>{hint}</small>}
  </label>;
}

function GoogleButton({ onClick, disabled, children }) {
  return <button type="button" className="btn btn-outline btn-wide btn-google" onClick={onClick} disabled={disabled}>
    <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.3 5.5-4.8 7.2l7.7 6C44.4 38 47 31.8 47 24.6z" />
      <path fill="#FBBC05" d="M10.5 28.6c-.5-1.5-.8-3-.8-4.6s.3-3.1.8-4.6l-8-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.2z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-8 6.2C6.5 42.6 14.6 48 24 48z" />
    </svg>
    {children}
  </button>;
}

function StepDots({ step }) {
  return <div className="steps-dots" aria-label={`Paso ${step} de 3`}>
    {[1, 2, 3].map((n) => <i key={n} className={n <= step ? 'on' : ''} />)}
  </div>;
}

export function AvatarPicker({ avatarKey, setAvatarKey, avatarBg, setAvatarBg, extra = [] }) {
  return <>
    <div className="field">
      <span>Elige tu avatar</span>
      <div className="avatar-grid">
        {[...extra, ...avatarOptions].map((key) => <button type="button" key={key} className={`avatar-option ${avatarKey === key ? 'is-selected' : ''}`} onClick={() => setAvatarKey(key)} aria-label={avatarLabel(key)}>
          <Avatar avatarKey={key} avatarBg={avatarBg} size={56} />
          {avatarKey === key && <i><Icon name="check" size={12} /></i>}
        </button>)}
      </div>
    </div>
    <div className="field">
      <span>Color de fondo</span>
      <div className="swatches">
        {avatarBackgroundOptions.map((color) => <button type="button" key={color} className={`swatch ${avatarBg === color ? 'is-selected' : ''}`} style={{ '--swatch': color }} onClick={() => setAvatarBg(color)} aria-label={`Fondo ${color}`}>{avatarBg === color && <Icon name="check" size={14} />}</button>)}
        <label className="swatch is-custom" title="Otro color"><input type="color" value={avatarBg} onChange={(e) => setAvatarBg(e.target.value.toUpperCase())} />+</label>
      </div>
    </div>
  </>;
}

export default function Login() {
  const { signInWithPassword, signInWithGoogle, signUpWithEmail, resendSignupConfirmation, sendPasswordReset, configured } = useAuth();
  const [screen, setScreen] = useState('welcome');
  const [signupStep, setSignupStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [avatarKey, setAvatarKey] = useState('lion');
  const [avatarBg, setAvatarBg] = useState('#74A7D6');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [pendingEmail, setPendingEmail] = useState('');

  const usernameClean = useMemo(
    () => username.toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 22),
    [username]
  );

  function go(next) {
    setScreen(next);
    setError('');
    setNotice('');
    if (next === 'signup') setSignupStep(1);
  }

  async function login(e) {
    e.preventDefault();
    setBusy(true); setError(''); setNotice('');
    try {
      await signInWithPassword(email.trim().toLowerCase(), password);
    } catch (err) {
      setError(friendlyError(err));
      setBusy(false);
    }
  }

  async function google() {
    setBusy(true); setError(''); setNotice('');
    try {
      await signInWithGoogle(); // el navegador pasa a la página de Google
    } catch (err) {
      setError(friendlyError(err));
      setBusy(false);
    }
  }

  function nextSignupProfile(e) {
    e.preventDefault();
    setError('');
    if (displayName.trim().length < 2) return setError('Escribe un nombre de al menos 2 caracteres.');
    if (usernameClean.length < 3) return setError('Tu usuario debe tener al menos 3 caracteres.');
    setSignupStep(2);
  }

  function nextSignupAccount(e) {
    e.preventDefault();
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Escribe un correo válido.');
    if (password.length < 8) return setError('La contraseña debe tener al menos 8 caracteres.');
    setSignupStep(3);
  }

  async function signup() {
    setBusy(true); setError(''); setNotice('');
    try {
      const data = await signUpWithEmail({
        email: email.trim().toLowerCase(), password, displayName: displayName.trim(), username: usernameClean, avatarKey, avatarBg
      });
      if (data.existingAccount) {
        setError('Ese correo ya está asociado a una cuenta. No se creó una cuenta nueva. Inicia sesión o recupera tu contraseña.');
        setScreen('signin');
        setSignupStep(1);
        return;
      }
      if (data.session) {
        setNotice('Cuenta creada. Entrando a Repaso GO…');
      } else {
        setPendingEmail(data.normalizedEmail || email.trim().toLowerCase());
        setNotice('Cuenta creada. Falta confirmar tu correo antes de poder iniciar sesión.');
        setScreen('verify');
        setSignupStep(1);
      }
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  async function resendConfirmation() {
    const target = (pendingEmail || email).trim().toLowerCase();
    if (!target) return setError('No tenemos un correo para reenviar la confirmación.');
    setBusy(true); setError(''); setNotice('');
    try {
      await resendSignupConfirmation(target);
      setNotice('Correo de confirmación reenviado. Revisa también Spam o Promociones.');
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  async function verifyAndLogin() {
    const target = (pendingEmail || email).trim().toLowerCase();
    setBusy(true); setError(''); setNotice('');
    try {
      await signInWithPassword(target, password);
    } catch (err) {
      setError(friendlyError(err));
      setBusy(false);
    }
  }

  async function reset(e) {
    e.preventDefault();
    setBusy(true); setError(''); setNotice('');
    try {
      await sendPasswordReset(email.trim());
      setNotice('Te enviamos un enlace para crear una nueva contraseña.');
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  if (screen === 'welcome') {
    return <div className="app">
      <header className="site-head">
        <div className="site-head-inner">
          <Brand />
          <button type="button" className="pill" onClick={() => go('signin')}>Iniciar sesión</button>
        </div>
      </header>
      <main>
        <section className="landing-hero">
          <StudyHeroArt />
          <div style={{ display: 'grid', gap: 16, justifyItems: 'inherit' }}>
            <h1>¡La forma divertida, efectiva y gratis de aprender y repasar!</h1>
            <div className="actions">
              <button type="button" className="btn" onClick={() => go('signup')}>Empieza ahora</button>
              <button type="button" className="btn btn-outline" onClick={() => go('signin')}>Ya tengo una cuenta</button>
              <a className="btn btn-ghost" href="/?demo=alumno">Probar sin cuenta</a>
            </div>
          </div>
        </section>
        <section className="landing-section">
          <div style={{ display: 'grid', gap: 16 }}>
            <h2 className="display">cursos listos para empezar</h2>
            <p>Programación (Python, JavaScript, HTML y CSS, SQL), matemáticas, ajedrez e inglés, desde cero. En programación escribes código de verdad en cada lección: lees una explicación corta, ejecutas y revisas los casos de prueba.</p>
          </div>
          <Mascot clip="laptop" />
        </section>
        <section className="landing-section flip">
          <div style={{ display: 'grid', gap: 16 }}>
            <h2 className="display">o crea tus propias materias</h2>
            <p>¿Tienes examen? Sube los PDF de las diapositivas de tu clase y Repaso GO los convierte en lecciones cortas, casos y tarjetas, como en Duolingo.</p>
            <div className="landing-steps">
              <div><span className="step-num">1</span><span><b>Sube tus diapositivas</b><span>Uno o varios PDF de la materia.</span></span></div>
              <div><span className="step-num">2</span><span><b>Repaso GO arma tu ruta</b><span>Módulos, lecciones, casos y un simulacro.</span></span></div>
              <div><span className="step-num">3</span><span><b>Repasa como un juego</b><span>XP, rachas y errores que vuelven hasta dominarlos.</span></span></div>
            </div>
          </div>
          <Mascot clip="study" outfit="scholar" />
        </section>
        <div className="landing-teacher">
          <section className="landing-section">
            <div style={{ display: 'grid', gap: 20 }}>
              <h2 className="display">¿eres profe? mira qué no se entendió</h2>
              <ul>
                <li>Crea un salón y comparte un código.</li>
                <li>Revisa y corrige cada pregunta antes de abrirlo.</li>
                <li>Ve los aciertos por tema, las preguntas más falladas y quién necesita apoyo.</li>
              </ul>
              <a className="btn" href="/?demo=profesor">Ver un ejemplo</a>
            </div>
            <img className="landing-shot" src={panelShot} width="1240" height="860" alt="Panel del profesor con el tema por reforzar, los aciertos por tema y las preguntas más falladas" loading="lazy" />
          </section>
        </div>
        <section className="landing-section flip">
          <div style={{ display: 'grid', gap: 16 }}>
            <h2 className="display">respaldado por la práctica</h2>
            <p>Recuperación activa, repetición de errores y repaso adaptativo: cada sesión se enfoca en los temas que más te cuestan.</p>
          </div>
          <Mascot clip="exam" />
        </section>
        <section className="landing-section">
          <div style={{ display: 'grid', gap: 16 }}>
            <h2 className="display">mantén la motivación</h2>
            <p>Gana XP, sube de nivel, cuida tu racha diaria y llega al examen con un simulacro completo y un diagnóstico por tema.</p>
          </div>
          <Mascot clip="celebrate" outfit="grad" />
        </section>
        <section className="landing-section flip">
          <div style={{ display: 'grid', gap: 16 }}>
            <h2 className="display">en honor a punch</h2>
            <p>Nuestra mascota está inspirada en Punch (2025–2026), el macaco bebé de Japón que encontró consuelo abrazado a su orangután de peluche. Nos recuerda que se puede seguir adelante, un abrazo a la vez.</p>
          </div>
          <Mascot clip="hug" title="Un monito abrazando a su peluche de orangután" />
        </section>
      </main>
      <footer className="site-foot">
        <div className="site-foot-inner">
          <Mascot className="site-foot-toy" clip="toySkate" outfit="street" />
          <h2 className="display">repasa con repaso go</h2>
          <button type="button" className="btn btn-white" onClick={() => go('signup')}>Empieza ahora</button>
          <p>Progreso sincronizado · Repaso adaptativo · Cuenta privada</p>
          <small>Hecho para estudiantes que tienen examen pronto.</small>
          <a className="site-foot-link" href="/privacidad.html">Política de privacidad</a>
        </div>
      </footer>
    </div>;
  }

  const isSignup = screen === 'signup';
  const title = screen === 'signin' ? 'Iniciar sesión' : screen === 'reset' ? 'Recupera tu cuenta' : screen === 'verify' ? 'Confirma tu correo' : signupStep === 1 ? 'Crea tu perfil' : signupStep === 2 ? 'Configura tu cuenta' : 'Elige tu avatar';
  const subtitle = screen === 'signin' ? 'Continúa tu racha y vuelve exactamente donde lo dejaste.' : screen === 'reset' ? 'Te enviaremos un enlace seguro para crear una contraseña nueva.' : screen === 'verify' ? `Enviamos un enlace a ${pendingEmail || email}. Debes abrirlo antes de iniciar sesión.` : signupStep === 1 ? 'Primero dinos cómo quieres aparecer en Repaso GO.' : signupStep === 2 ? 'Tu correo y contraseña serán tus datos de acceso.' : 'Elige uno ahora. Podrás cambiarlo después.';

  const topAction = isSignup || screen === 'verify' ? ['signin', 'Iniciar sesión'] : ['signup', 'Registrarse'];
  const canGoBack = screen === 'signup' && signupStep > 1;

  return <main className="auth">
    <header className="auth-head">
      <button type="button" className="icon-btn" aria-label="Volver" onClick={() => {
        if (canGoBack) setSignupStep((s) => s - 1);
        else go('welcome');
      }}><Icon name={canGoBack ? 'chevronLeft' : 'close'} size={26} /></button>
      <button type="button" className="btn btn-outline btn-sm" onClick={() => go(topAction[0])}>{topAction[1]}</button>
    </header>

    <section className="auth-body">
      {isSignup && <StepDots step={signupStep} />}
      <h1>{title}</h1>
      <p className="lead">{subtitle}</p>

      {!configured && <p className="alert error">No se pudo conectar con Supabase. Revisa la configuración del proyecto.</p>}

      {(screen === 'signin' || (isSignup && signupStep === 1)) && <div className="auth-form">
        <GoogleButton onClick={google} disabled={busy || !configured}>Continuar con Google</GoogleButton>
        <span className="auth-or">o con tu correo</span>
      </div>}

      {screen === 'signin' && <form className="auth-form" onSubmit={login}>
        <AuthField label="Correo" type="email" value={email} onChange={setEmail} placeholder="tu@correo.com" autoComplete="email" />
        <AuthField label="Contraseña" type="password" value={password} onChange={setPassword} placeholder="Tu contraseña" autoComplete="current-password" />
        <button className="btn btn-wide" disabled={busy || !email || !password}>{busy ? 'Entrando…' : 'Ingresar'}</button>
        <button type="button" className="auth-link" onClick={() => go('reset')}>¿Olvidaste tu contraseña?</button>
        <p className="auth-switch">¿Todavía no tienes cuenta?<button type="button" onClick={() => go('signup')}>Créala gratis</button></p>
      </form>}

      {screen === 'verify' && <div className="auth-form">
        <span className="verify-mail"><Icon name="mail" size={32} /></span>
        <ol className="verify-list"><li>Abre el correo de confirmación que te enviamos.</li><li>Pulsa el enlace para verificar tu dirección.</li><li>Vuelve aquí y pulsa “Ya confirmé”.</li></ol>
        <button type="button" className="btn btn-wide" onClick={verifyAndLogin} disabled={busy}>{busy ? 'Comprobando…' : 'Ya confirmé'}</button>
        <button type="button" className="btn btn-outline btn-wide" onClick={resendConfirmation} disabled={busy}>Reenviar correo</button>
      </div>}

      {screen === 'reset' && <form className="auth-form" onSubmit={reset}>
        <AuthField label="Correo" type="email" value={email} onChange={setEmail} placeholder="tu@correo.com" autoComplete="email" />
        <button className="btn btn-wide" disabled={busy || !email}>{busy ? 'Enviando…' : 'Enviar enlace'}</button>
        <button type="button" className="auth-link" onClick={() => go('signin')}>Volver a iniciar sesión</button>
      </form>}

      {screen === 'signup' && signupStep === 1 && <form className="auth-form" onSubmit={nextSignupProfile}>
        <AuthField label="Nombre visible" value={displayName} onChange={setDisplayName} placeholder="Cómo quieres que te llamemos" autoComplete="name" maxLength={40} />
        <AuthField label="Usuario" value={usernameClean} onChange={setUsername} placeholder="tu_usuario" autoComplete="username" maxLength={22} hint="Letras, números, punto y guion bajo." />
        <button className="btn btn-wide" type="submit">Continuar</button>
      </form>}

      {screen === 'signup' && signupStep === 2 && <form className="auth-form" onSubmit={nextSignupAccount}>
        <AuthField label="Correo" type="email" value={email} onChange={setEmail} placeholder="tu@correo.com" autoComplete="email" />
        <AuthField label="Contraseña" type="password" value={password} onChange={setPassword} placeholder="Mínimo 8 caracteres" autoComplete="new-password" minLength={8} />
        <button className="btn btn-wide" type="submit">Continuar</button>
      </form>}

      {screen === 'signup' && signupStep === 3 && <div className="auth-form">
        <div className="avatar-preview"><Avatar avatarKey={avatarKey} avatarBg={avatarBg} size={72} label={avatarLabel(avatarKey)} /><div><b>{displayName}</b><span>@{usernameClean}</span></div></div>
        <AvatarPicker avatarKey={avatarKey} setAvatarKey={setAvatarKey} avatarBg={avatarBg} setAvatarBg={setAvatarBg} />
        <button type="button" className="btn btn-wide" onClick={signup} disabled={busy}>{busy ? 'Creando…' : 'Crear cuenta'}</button>
      </div>}

      {error && <p className="alert error">{error}</p>}
      {notice && <p className="alert success">{notice}</p>}
      <p className="auth-note"><Icon name="lock" size={14} /> Tu progreso es privado. Solo se comparte el de los salones a los que te unas.</p>
    </section>
  </main>;
}
