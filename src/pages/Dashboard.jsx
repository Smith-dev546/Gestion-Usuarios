import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../hooks/useApi';
import { userService } from '../services/user.service';
import { statisticsService } from '../services/statistics.service';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { HiOutlineUsers, HiOutlineTrendingUp, HiOutlineKey, HiOutlineChartBar, HiOutlineUserGroup } from 'react-icons/hi';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const { data: usersData, loading: usersLoading, execute: fetchUsers } = useApi(userService.getAllUsers);
  const { data: statsData, loading: statsLoading, execute: fetchStats } = useApi(statisticsService.getDailyStats);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    // Obtener saludo según la hora
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Buenos días');
    else if (hour < 18) setGreeting('Buenas tardes');
    else setGreeting('Buenas noches');

    // Cargar datos
    fetchUsers();
    fetchStats();
  }, []);

  // Laravel devuelve datos paginados, acceder correctamente
  const totalUsers = usersData?.data?.data?.length || usersData?.data?.total || 0;
  const todayRegistrations = statsData?.data?.total || 0;

  return (
    <div className="dashboard">
      <div className="dashboard__stats">
        <Card className="stat-card stat-card--primary">
          <div className="stat-card__content">
            <HiOutlineUsers className="stat-card__icon" />
            <div className="stat-card__info">
              <h3 className="stat-card__title">Total Usuarios</h3>
              <p className="stat-card__value">
                {usersLoading ? '...' : totalUsers}
              </p>
            </div>
          </div>
        </Card>

        <Card className="stat-card stat-card--success">
          <div className="stat-card__content">
            <HiOutlineTrendingUp className="stat-card__icon" />
            <div className="stat-card__info">
              <h3 className="stat-card__title">Registros Hoy</h3>
              <p className="stat-card__value">
                {statsLoading ? '...' : todayRegistrations}
              </p>
            </div>
          </div>
        </Card>

        <Card className="stat-card stat-card--info">
          <div className="stat-card__content">
            <HiOutlineKey className="stat-card__icon" />
            <div className="stat-card__info">
              <h3 className="stat-card__title">Tu Rol</h3>
              <p className="stat-card__value">
                {user?.role === 'admin' ? 'Admin' : 'Usuario'}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="dashboard__actions">
        <Card title="Acciones Rápidas">
          <div className="quick-actions">
            <Link to="/users" className="quick-action">
              <HiOutlineUserGroup className="quick-action__icon" />
              <div className="quick-action__content">
                <h4 className="quick-action__title">Gestionar Usuarios</h4>
                <p className="quick-action__description">
                  Ver, crear, editar y eliminar usuarios
                </p>
              </div>
            </Link>

            <Link to="/statistics" className="quick-action">
              <HiOutlineChartBar className="quick-action__icon" />
              <div className="quick-action__content">
                <h4 className="quick-action__title">Ver Estadísticas</h4>
                <p className="quick-action__description">
                  Estadísticas diarias, semanales y mensuales
                </p>
              </div>
            </Link>
          </div>
        </Card>
      </div>

      <div className="dashboard__welcome">
        <Card>
          <h3 className="welcome__title">¡Bienvenido a Usuarios App! 🎉</h3>
          <p className="welcome__text">
            Esta aplicación te permite gestionar usuarios de manera eficiente.
            Puedes crear, editar, eliminar y buscar usuarios, además de ver
            estadísticas detalladas sobre los registros.
          </p>
          <div className="welcome__actions">
            <Link to="/users">
              <Button variant="primary">Comenzar</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
