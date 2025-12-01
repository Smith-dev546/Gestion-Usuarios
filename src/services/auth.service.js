import axiosInstance from './axiosConfig';
import { API_ENDPOINTS, API_CONFIG } from '../config/api.config';

/**
 * Servicio de Autenticación
 */
export const authService = {
  /**
   * Registrar nuevo usuario
   * @param {Object} userData - {name, email, password}
   * @returns {Promise}
   */
  register: async (userData) => {
    try {
      const response = await axiosInstance.post(API_ENDPOINTS.AUTH.REGISTER, userData);
      
      if (response.data.success && response.data.data) {
        // Guardar token y datos del usuario
        const { token, user, expires_in } = response.data.data;
        authService.saveAuthData(token, user, expires_in);
      }
      
      return response.data;
    } catch (error) {
      throw authService.handleError(error);
    }
  },

  /**
   * Iniciar sesión
   * @param {Object} credentials - {email, password}
   * @returns {Promise}
   */
  login: async (credentials) => {
    try {
      const response = await axiosInstance.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
      
      if (response.data.success && response.data.data) {
        // Guardar token y datos del usuario
        const { token, user, expires_in } = response.data.data;
        authService.saveAuthData(token, user, expires_in);
      }
      
      return response.data;
    } catch (error) {
      throw authService.handleError(error);
    }
  },

  /**
   * Cerrar sesión
   * @returns {Promise}
   */
  logout: async () => {
    try {
      await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);
      authService.clearAuthData();
    } catch (error) {
      // Aunque falle, limpiamos los datos locales
      authService.clearAuthData();
      throw authService.handleError(error);
    }
  },

  /**
   * Refrescar token
   * @returns {Promise}
   */
  refreshToken: async () => {
    try {
      const response = await axiosInstance.post(API_ENDPOINTS.AUTH.REFRESH);
      
      if (response.data.success && response.data.data) {
        const { token, expires_in } = response.data.data;
        const user = JSON.parse(localStorage.getItem('user'));
        authService.saveAuthData(token, user, expires_in);
      }
      
      return response.data;
    } catch (error) {
      authService.clearAuthData();
      throw authService.handleError(error);
    }
  },

  /**
   * Guardar datos de autenticación en localStorage
   */
  saveAuthData: (token, user, expiresIn) => {
    const expirationTime = Date.now() + (expiresIn * 1000);
    
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('tokenExpiration', expirationTime.toString());
  },

  /**
   * Limpiar datos de autenticación
   */
  clearAuthData: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('tokenExpiration');
  },

  /**
   * Verificar si el usuario está autenticado
   */
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    const expiration = localStorage.getItem('tokenExpiration');
    
    if (!token || !expiration) {
      return false;
    }
    
    // Verificar si el token no ha expirado
    return Date.now() < parseInt(expiration);
  },

  /**
   * Verificar si el token necesita ser refrescado
   */
  shouldRefreshToken: () => {
    const expiration = localStorage.getItem('tokenExpiration');
    
    if (!expiration) {
      return false;
    }
    
    const expirationTime = parseInt(expiration);
    const timeUntilExpiration = expirationTime - Date.now();
    
    // Si falta menos de 1 minuto para expirar, refrescar
    return timeUntilExpiration < API_CONFIG.REFRESH_TOKEN_THRESHOLD;
  },

  /**
   * Obtener usuario actual
   */
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  /**
   * Manejar errores de la API
   */
  handleError: (error) => {
    if (error.response) {
      // El servidor respondió con un código de estado fuera del rango 2xx
      return {
        message: error.response.data.message || 'Error en el servidor',
        errors: error.response.data.errors || {},
        status: error.response.status,
      };
    } else if (error.request) {
      // La petición fue hecha pero no hubo respuesta
      return {
        message: 'No se pudo conectar con el servidor',
        errors: {},
        status: 0,
      };
    } else {
      // Algo sucedió al configurar la petición
      return {
        message: error.message || 'Error desconocido',
        errors: {},
        status: 0,
      };
    }
  },
};
