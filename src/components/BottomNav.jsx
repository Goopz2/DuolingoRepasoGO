import Avatar from './Avatar';
import { navItems } from './navItems';
import { useAuth } from '../contexts/AuthContext';

export default function BottomNav({ active, onChange, badges = {}, onAccount }) {
  const { profile } = useAuth();
  return (
    <nav className="bottomnav" style={{ '--nav-count': navItems.length + 1 }} aria-label="Navegación principal">
      {navItems.map((item) => (
        <button key={item.id} className={active === item.id ? 'is-active' : ''} onClick={() => onChange(item.id)} aria-label={item.label}>
          <span className="nav-icon">
            <img src={item.icon} alt="" />
            {badges[item.id] > 0 && <i className="badge-dot">{badges[item.id]}</i>}
          </span>
        </button>
      ))}
      <button onClick={onAccount} aria-label="Perfil">
        <Avatar avatarKey={profile?.avatar_key} avatarBg={profile?.avatar_bg} size={32} />
      </button>
    </nav>
  );
}
