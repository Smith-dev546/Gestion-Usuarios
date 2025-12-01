import { Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from './Sidebar';
import { HiOutlineHand } from 'react-icons/hi';
import './DashboardLayout.css';

const DashboardLayout = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <div className="dashboard-layout__main">
        <header className="dashboard-header">
          <div className="dashboard-header__content">
            <div className="dashboard-header__greeting">
              <h1 className="dashboard-header__title">
                Hola, {user?.name}
              </h1>
              <p className="dashboard-header__subtitle">
                {new Date().toLocaleDateString('es-ES', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </header>

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
