import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { statisticsService } from '../services/statistics.service';
import Card from '../components/common/Card';
import './Statistics.css';

const Statistics = () => {
  const [stats, setStats] = useState({ daily: null, weekly: null, monthly: null });
  const { data, loading, execute } = useApi(statisticsService.getAllStats);

  useEffect(() => {
    loadStatistics();
  }, []);

  useEffect(() => {
    if (data) {
      setStats(data);
    }
  }, [data]);

  const loadStatistics = async () => {
    try {
      await execute();
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    }
  };

  if (loading) {
    return (
      <div className="statistics">
        <div className="statistics__header">
          <h1 className="statistics__title">Estadísticas</h1>
        </div>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Cargando estadísticas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="statistics">
      <div className="statistics__header">
        <h1 className="statistics__title">📊 Estadísticas</h1>
        <p className="statistics__subtitle">
          Resumen de registros de usuarios por período
        </p>
      </div>

      <div className="statistics__grid">
        {/* Estadísticas Diarias */}
        <Card title="📅 Estadísticas Diarias" className="stats-card stats-card--daily">
          <div className="stats-content">
            <div className="stat-item stat-item--large">
              <span className="stat-label">Registros Hoy</span>
              <span className="stat-value">{stats.daily?.total || 0}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Activos</span>
              <span className="stat-value stat-value--success">
                {stats.daily?.active || 0}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Inactivos</span>
              <span className="stat-value stat-value--danger">
                {stats.daily?.inactive || 0}
              </span>
            </div>
          </div>
        </Card>

        {/* Estadísticas Semanales */}
        <Card title="📆 Estadísticas Semanales" className="stats-card stats-card--weekly">
          <div className="stats-content">
            <div className="stat-item stat-item--large">
              <span className="stat-label">Registros Esta Semana</span>
              <span className="stat-value">{stats.weekly?.total || 0}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Activos</span>
              <span className="stat-value stat-value--success">
                {stats.weekly?.active || 0}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Inactivos</span>
              <span className="stat-value stat-value--danger">
                {stats.weekly?.inactive || 0}
              </span>
            </div>
          </div>
        </Card>

        {/* Estadísticas Mensuales */}
        <Card title="📈 Estadísticas Mensuales" className="stats-card stats-card--monthly">
          <div className="stats-content">
            <div className="stat-item stat-item--large">
              <span className="stat-label">Registros Este Mes</span>
              <span className="stat-value">{stats.monthly?.total || 0}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Activos</span>
              <span className="stat-value stat-value--success">
                {stats.monthly?.active || 0}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Inactivos</span>
              <span className="stat-value stat-value--danger">
                {stats.monthly?.inactive || 0}
              </span>
            </div>
          </div>
        </Card>
      </div>

      <Card title="📋 Resumen General">
        <div className="summary">
          <div className="summary-item">
            <div className="summary-icon">📅</div>
            <div className="summary-content">
              <h4 className="summary-title">Hoy</h4>
              <p className="summary-text">
                Se registraron <strong>{stats.daily?.total || 0}</strong> usuarios hoy.
                {stats.daily?.active > 0 && ` ${stats.daily.active} están activos.`}
              </p>
            </div>
          </div>

          <div className="summary-item">
            <div className="summary-icon">📆</div>
            <div className="summary-content">
              <h4 className="summary-title">Esta Semana</h4>
              <p className="summary-text">
                Total de <strong>{stats.weekly?.total || 0}</strong> registros en los últimos 7 días.
                {stats.weekly?.active > 0 && ` ${stats.weekly.active} activos.`}
              </p>
            </div>
          </div>

          <div className="summary-item">
            <div className="summary-icon">📈</div>
            <div className="summary-content">
              <h4 className="summary-title">Este Mes</h4>
              <p className="summary-text">
                <strong>{stats.monthly?.total || 0}</strong> usuarios registrados este mes.
                {stats.monthly?.active > 0 && ` ${stats.monthly.active} permanecen activos.`}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Statistics;
