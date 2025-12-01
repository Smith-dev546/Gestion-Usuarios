// Configuración de la API
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
  TOKEN_EXPIRATION: 5 * 60 * 1000, // 5 minutos en milisegundos
  REFRESH_TOKEN_THRESHOLD: 60 * 1000, // Refrescar 1 minuto antes de expirar
};

export const API_ENDPOINTS = {
  // Autenticación
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
  // Usuarios
  USERS: {
    BASE: '/users',
    BY_ID: (id) => `/users/${id}`,
    SEARCH: '/users/search',
  },
  // Estadísticas
  STATISTICS: {
    DAILY: '/statistics/daily',
    WEEKLY: '/statistics/weekly',
    MONTHLY: '/statistics/monthly',
  },
};
