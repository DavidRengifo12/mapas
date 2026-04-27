import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';
import './DashboardLayout.css';

const pageTitles: Record<string, string> = {
  '/elections': 'Elecciones Activas',
  '/elections/create': 'Crear Nueva Elección',
  '/elections/list': 'Elecciones',
  '/candidates': 'Gestión de Candidatos',
  '/upload': 'Subir Aprendices',
  '/files': 'Ver Archivos',
};

export default function DashboardLayout() {
  const location = useLocation();

  const getPageTitle = () => {
    if (location.pathname.includes('/results')) return 'Panel de Métricas y Resultados';
    return pageTitles[location.pathname] || 'SIGEVA';
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-layout__main">
        <header className="dashboard-layout__header">
          <h1 className="dashboard-layout__page-title">{getPageTitle()}</h1>
          <div className="dashboard-layout__user">
            <div className="dashboard-layout__avatar">AD</div>
          </div>
        </header>
        <main className="dashboard-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
