import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon';
import { MyAvatar, avatarLabel, normalizeAvatarKey } from './Avatar';
import { Banner } from '../features/shop/art';
import MedalStrip from '../features/medals/MedalStrip';
import { useWallet } from '../contexts/WalletContext';
import { AvatarPicker } from './Login';
import { useAuth } from '../contexts/AuthContext';
import { supabase, supabaseConfigured } from '../lib/supabaseClient';
import { ensureScopedProgress, readLocalProgress } from '../lib/progressSync';
import { countLessons } from '../lib/courseSchema';
import { levelInfo } from '../lib/level';
import { liveStreak } from '../lib/streak';
import streakIcon from '../assets/stats/streak.svg';
import CourseFlag from './CourseFlag';
import DeleteAccountDialog from './DeleteAccountDialog';
import TrophyShelf from '../features/certificate/TrophyShelf';
import { useBackClose } from '../hooks/useBackClose';

const Certificate = lazy(() => import('../features/certificate/Certificate'));

function localRows(userId, courseList) {
  return courseList.map((c) => {
    const s = readLocalProgress(ensureScopedProgress(c.progressKey, userId));
    return { course_id: c.id, xp: s.xp, streak: liveStreak(s.streak, s.lastDate), lesson_done: s.lessonDone, cert: s.seen?._cert };
  });
}

// shelf: muestra también los trofeos sin ganar. Sin él, solo salen los ganados.
export default function AccountModal({ courseList, sound, shelf, onToggleSound, onRemoveCourse, onLeaveClass, onNews, onClose, onSignOut }) {
  const wallet = useWallet();
  const { user, profile, updateProfile, sendPasswordReset } = useAuth();
  const [rows, setRows] = useState(() => localRows(user.id, courseList));
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.display_name || '');
  const [username, setUsername] = useState(profile?.username || '');
  const [avatarKey, setAvatarKey] = useState(normalizeAvatarKey(profile?.avatar_key));
  const [avatarBg, setAvatarBg] = useState(profile?.avatar_bg || '#74A7D6');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const [leaving, setLeaving] = useState(false); // pregunta antes de borrar la cuenta
  useBackClose(leaving, () => setLeaving(false));
  const [diploma, setDiploma] = useState(null); // curso cuyo certificado se está viendo
  useBackClose(Boolean(diploma), () => setDiploma(null));
  const face = useRef(null); // adonde vuela la medalla al ponérsela

  useEffect(() => {
    if (!supabaseConfigured || !user?.id) return undefined;
    let live = true;
    supabase.from('progress').select('course_id,xp,streak,last_date,lesson_done,cert:seen->_cert').eq('user_id', user.id).then(({ data }) => {
      if (live && data) setRows((local) => local.map((r) => { const d = data.find((x) => x.course_id === r.course_id); return d ? { ...d, streak: liveStreak(d.streak, d.last_date) } : r; }));
    });
    return () => { live = false; };
  }, [user?.id]);

  useEffect(() => {
    setName(profile?.display_name || '');
    setUsername(profile?.username || '');
    setAvatarKey(normalizeAvatarKey(profile?.avatar_key));
    setAvatarBg(profile?.avatar_bg || '#74A7D6');
  }, [profile]);

  const stats = useMemo(() => ({
    bestStreak: rows.reduce((a, r) => Math.max(a, r.streak || 0), 0),
    completed: rows.reduce((a, r) => a + (Array.isArray(r.lesson_done) ? r.lesson_done.length : 0), 0)
  }), [rows]);
  const level = levelInfo(wallet.totalXp);
  const certs = courseList.filter((c) => !c.custom && !c.classId).map((c) => [c, rows.find((r) => r.course_id === c.id)?.cert]);
  const won = certs.filter(([, cert]) => cert).length;

  async function save() {
    setBusy(true);
    setMessage(null);
    const clean = username.toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 22);
    if (name.trim().length < 2) { setMessage({ type: 'error', text: 'Escribe un nombre válido.' }); setBusy(false); return; }
    if (clean.length < 3) { setMessage({ type: 'error', text: 'El usuario debe tener al menos 3 caracteres.' }); setBusy(false); return; }
    try {
      await updateProfile({ display_name: name.trim(), username: clean, avatar_key: avatarKey, avatar_bg: avatarBg });
      setEditing(false);
      setMessage({ type: 'success', text: 'Perfil actualizado.' });
    } catch (err) {
      setMessage({ type: 'error', text: err?.message || 'No pudimos guardar los cambios.' });
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword() {
    setMessage(null);
    try {
      await sendPasswordReset(user.email);
      setMessage({ type: 'success', text: 'Te enviamos un correo para cambiar tu contraseña.' });
    } catch {
      setMessage({ type: 'error', text: 'No pudimos enviar el correo de recuperación.' });
    }
  }

  function removeCourse(course) {
    if (window.confirm(`¿Eliminar "${course.name}" y su progreso en este dispositivo?`)) onRemoveCourse(course.id);
  }
  function leave(course) {
    if (window.confirm(`¿Salir de «${course.name}»? Tu profesor dejará de ver tus respuestas y se borrarán del salón.`)) onLeaveClass(course);
  }

  return <div className="layer-page">
    <header className="layer-head">
      <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={26} /></button>
      <div className="titles"><h2>Perfil</h2></div>
      <button className="btn btn-outline btn-sm" onClick={() => setEditing((v) => !v)}>{editing ? 'Cancelar' : 'Editar perfil'}</button>
    </header>

    <main className="layer-body">
      <section className={`profile-top ${wallet.equip.banner ? 'has-banner' : ''}`}>
        <Banner id={wallet.equip.banner} />
        <div ref={face} className="profile-face"><MyAvatar size={124} label={avatarLabel(profile?.avatar_key)} /></div>
        <div>
          <h1>{profile?.display_name || user.email}</h1>
          <p>@{profile?.username || user.email?.split('@')[0]}</p>
          <small>{user.email}</small>
        </div>
      </section>

      {editing && <section className="editor">
        <label className="field"><span>Nombre visible</span><input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} /></label>
        <label className="field"><span>Usuario</span><input value={username} onChange={(e) => setUsername(e.target.value)} maxLength={22} /></label>
        <AvatarPicker avatarKey={avatarKey} setAvatarKey={setAvatarKey} avatarBg={avatarBg} setAvatarBg={setAvatarBg} extra={wallet.owned.filter((id) => id.startsWith('x-'))} />
        <button className="btn btn-wide" onClick={save} disabled={busy}>{busy ? 'Guardando…' : 'Guardar cambios'}</button>
      </section>}

      <h2 className="section-label">Estadísticas</h2>
      <section className="stats-grid">
        <div><img src={streakIcon} alt="" /><b>{stats.bestStreak}</b><span>Mejor racha</span></div>
        <div><Icon name="bolt" size={28} /><b>{wallet.totalXp.toLocaleString('es')}</b><span>XP total</span></div>
        <div><Icon name="trophy" size={28} /><b>Nivel {level.level}</b><span>Entre todos tus cursos y materias</span></div>
        <div><Icon name="check" size={28} /><b>{stats.completed}</b><span>Lecciones</span></div>
      </section>

      <MedalStrip sound={sound} target={() => face.current} onStudy={onClose} />

      {(shelf || won > 0) && <>
        <h2 className="section-label shelf-title">Tus trofeos <span>{won} de {certs.length}</span></h2>
        <TrophyShelf items={shelf ? certs : certs.filter(([, cert]) => cert)} onOpen={(c, cert) => setDiploma([c, cert])} />
      </>}

      <h2 className="section-label">Tu progreso por curso</h2>
      <section className="course-progress-list">
        {courseList.map((c) => {
          const row = rows.find((r) => r.course_id === c.id);
          const done = row?.lesson_done?.length || 0;
          const total = countLessons(c.data);
          const pct = Math.round((done / Math.max(1, total)) * 100);
          return <div className="course-progress-row" key={c.id} style={{ '--course': c.color }}>
            <CourseFlag course={c} size={22} />
            <div>
              <b><span>{c.name}</span><span>{pct}%</span></b>
              <div className={`progress sm ${pct ? '' : 'is-empty'}`}><i style={{ width: `${pct}%` }} /></div>
              <small>
                {done} de {total} lecciones · {(row?.xp || 0).toLocaleString()} XP
                {c.custom && <> · <button className="auth-link" style={{ fontSize: 12, padding: 0 }} onClick={() => removeCourse(c)}>Eliminar</button></>}
                {c.classId && <> · <button className="auth-link" style={{ fontSize: 12, padding: 0 }} onClick={() => leave(c)}>Salir del salón</button></>}
              </small>
            </div>
          </div>;
        })}
      </section>

      <div className="settings-row">
        <div><b>Novedades</b><p>Lo último que llegó a Repaso GO.</p></div>
        <button className="btn btn-outline btn-sm" onClick={onNews}>Ver</button>
      </div>
      {/* El sonido se guarda en cada curso: desde la página inicial no hay uno que cambiar */}
      {onToggleSound && <div className="settings-row">
        <div><b>Efectos de sonido</b><p>Sonidos al acertar, fallar y terminar.</p></div>
        <button className={`btn btn-sm ${sound ? '' : 'btn-outline is-muted'}`} onClick={onToggleSound}>{sound ? 'Activado' : 'Apagado'}</button>
      </div>}
      <div className="settings-row">
        <div><b>Contraseña</b><p>Te enviamos un enlace seguro para cambiarla.</p></div>
        <button className="btn btn-outline btn-sm" onClick={resetPassword}>Cambiar</button>
      </div>
      {message && <p className={`alert ${message.type}`} style={{ marginBottom: 16 }}>{message.text}</p>}
      <button className="btn btn-outline btn-wide is-muted" onClick={onSignOut}><Icon name="logout" size={18} /> Cerrar sesión</button>
      <p className="account-end"><a href="/privacidad.html">Política de privacidad</a><button type="button" onClick={() => setLeaving(true)}>Borrar mi cuenta</button></p>
    </main>
    {diploma && <div className="layer"><Suspense fallback={null}><Certificate course={diploma[0]} cert={diploma[1]} profileName={profile?.display_name} sound={sound} onClose={() => setDiploma(null)} /></Suspense></div>}
    {leaving && <DeleteAccountDialog user={user} onKeep={() => setLeaving(false)} />}
  </div>;
}
