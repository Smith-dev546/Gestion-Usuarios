import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HiOutlineChartBar, HiOutlineUsers, HiOutlineTrendingUp, HiOutlineLogout, HiOutlineSparkles, HiOutlineX, HiOutlineMenu } from 'react-icons/hi';
import './Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Cerrar menú con tecla Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  // Prevenir scroll del body cuando el menú está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const menuItems = [
    { path: '/dashboard', icon: HiOutlineChartBar, label: 'Dashboard' },
    { path: '/users', icon: HiOutlineUsers, label: 'Usuarios' },
    { path: '/statistics', icon: HiOutlineTrendingUp, label: 'Estadísticas' },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Botón hamburguesa para móvil */}
      <button 
        className="sidebar__hamburger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menú"
      >
        {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
      </button>

      {/* Overlay para cerrar el menú */}
      {isOpen && (
        <div 
          className="sidebar__overlay" 
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <HiOutlineSparkles className="sidebar__logo-icon" />
          <span className="sidebar__logo-text">Usuarios</span>
        </div>
      </div>

      <nav className="sidebar__nav">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar__item ${isActive(item.path) ? 'sidebar__item--active' : ''}`}
              onClick={handleLinkClick}
            >
              <IconComponent className="sidebar__icon" />
              <span className="sidebar__label">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar__footer">
        <div className="sidebar__user">
          <div className="sidebar__user-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="sidebar__user-info">
            <div className="sidebar__user-name">{user?.name}</div>
            <div className="sidebar__user-role">{user?.role}</div>
          </div>
        </div>
        <button onClick={handleLogout} className="sidebar__logout" title="Cerrar sesión">
          <HiOutlineLogout className="sidebar__logout-icon" />
        </button>
      </div>
    </aside>
    </>
  );
};

export default Sidebar;
