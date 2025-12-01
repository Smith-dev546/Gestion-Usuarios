import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const isActive = (path) => {
    return location.pathname === path ? 'navbar__link--active' : '';
  };

  if (!isAuthenticated) {
    return (
      <nav className="navbar">
        <div className="navbar__container">
          <Link to="/" className="navbar__brand">
            👥 Usuarios App
          </Link>
          
          <div className="navbar__menu">
            <Link to="/login" className={`navbar__link ${isActive('/login')}`}>
              Iniciar Sesión
            </Link>
            <Link to="/register" className={`navbar__link ${isActive('/register')}`}>
              Registrarse
            </Link>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="navbar">
      <div className="navbar__container">
        <Link to="/dashboard" className="navbar__brand">
          👥 Usuarios App
        </Link>
        
        <div className="navbar__menu">
          <Link to="/dashboard" className={`navbar__link ${isActive('/dashboard')}`}>
            Dashboard
          </Link>
          <Link to="/users" className={`navbar__link ${isActive('/users')}`}>
            Usuarios
          </Link>
          <Link to="/statistics" className={`navbar__link ${isActive('/statistics')}`}>
            Estadísticas
          </Link>
          
          <div className="navbar__user">
            <div className="navbar__user-info">
              <span className="navbar__user-name">{user?.name}</span>
              <span className="navbar__user-role">{user?.role}</span>
            </div>
            <button onClick={handleLogout} className="navbar__logout">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
