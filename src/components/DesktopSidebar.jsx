import Brand from './Brand';
import Icon from './Icon';
import { MyAvatar } from './Avatar';
import { navItems } from './navItems';
import CourseFlag from './CourseFlag';

export default function DesktopSidebar({ active, onChange, badges = {}, course, onCourseChange, onAccount, onImport }) {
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
          <MyAvatar size={38} />
          <span className="label">Perfil</span>
        </button>
      </nav>
      <div className="sidebar-bottom sidebar-nav">
        <button className="sidebar-link" onClick={onImport} title="Nueva materia desde PDF">
          <span className="nav-icon" style={{ color: 'var(--color-spark-blue)' }}><Icon name="upload" size={30} /></span>
          <span className="label">Subir PDF</span>
        </button>
        <button className="sidebar-link" onClick={onCourseChange} title={`Cambiar de curso. Ahora: ${course.shortName}`}>
          <CourseFlag course={course} size={18} style={{ width: 32, height: 28, borderRadius: 8 }} />
          <span className="label">Cursos</span>
        </button>
      </div>
    </aside>
  );
}
