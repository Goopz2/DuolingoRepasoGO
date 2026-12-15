import Brand from './Brand';
import Icon from './Icon';
import Avatar from './Avatar';
import { navItems } from './navItems';
import { useAuth } from '../contexts/AuthContext';

export default function DesktopSidebar({ active, onChange, badges = {}, course, onCourseChange, onAccount, onImport }) {
  const { profile } = useAuth();
  return (
    <aside className="sidebar">
      <Brand onClick={() => onChange('route')} />
      <nav className="sidebar-nav" aria-label="Navegación principal">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-link ${active === item.id ? 'is-active' : ''}`}
            onClick={() => onChange(item.id)}
            title={item.label}
          >
            <span className="nav-icon">
              <img src={item.icon} alt="" />
              {badges[item.id] > 0 && <i className="badge-dot">{badges[item.id]}</i>}
            </span>
            <span className="label">{item.label}</span>
          </button>
        ))}
        <button className="sidebar-link" onClick={onAccount} title="Perfil">
          <Avatar avatarKey={profile?.avatar_key} avatarBg={profile?.avatar_bg} size={32} />
          <span className="label">Perfil</span>
        </button>
      </nav>
      <div className="sidebar-bottom sidebar-nav">
        <button className="sidebar-link" onClick={onImport} title="Nueva materia desde PDF">
          <span className="nav-icon" style={{ color: 'var(--color-spark-blue)' }}><Icon name="upload" size={30} /></span>
          <span className="label">Subir PDF</span>
        </button>
        <button className="sidebar-link" onClick={onCourseChange} title={`Materia: ${course.shortName}`}>
          <span className="course-flag" style={{ '--course': course.color, width: 32, height: 28, borderRadius: 8 }}>
            <Icon name={course.icon} size={18} />
          </span>
          <span className="label">Materias</span>
        </button>
      </div>
    </aside>
  );
}
