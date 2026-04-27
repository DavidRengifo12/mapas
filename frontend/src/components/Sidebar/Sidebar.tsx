import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  LayoutGrid,
  Vote,
  Upload,
  FolderOpen,
  UserPlus,
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { path: '/elections', label: 'Home', icon: Home },
  { path: '/elections/create', label: 'Crear votación', icon: LayoutGrid },
  { path: '/elections/list', label: 'Elecciones', icon: Vote },
  { path: '/upload', label: 'Subir Aprendices', icon: Upload },
  { path: '/files', label: 'Ver archivos', icon: FolderOpen },
  { path: '/candidates', label: 'Agregar Candidato', icon: UserPlus },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar" id="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <text
              x="50%"
              y="55%"
              dominantBaseline="middle"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="white"
              fontFamily="Inter, sans-serif"
            >
              SENA
            </text>
          </svg>
        </div>
        <span className="sidebar__title">SIGEVA</span>
      </div>

      <nav className="sidebar__nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            location.pathname === item.path ||
            (item.path === '/elections' && location.pathname === '/elections') ||
            (item.path === '/elections/list' && location.pathname.startsWith('/elections/list'));

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
            >
              <span className="sidebar__link-icon">
                <Icon size={20} strokeWidth={2} />
              </span>
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
