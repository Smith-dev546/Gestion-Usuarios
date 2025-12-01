import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../config/api.config';

/**
 * Servicio de Gestión de Usuarios
 */
export const userService = {
  /**
   * Obtener todos los usuarios
   * @returns {Promise}
   */
  getAllUsers: async () => {
    try {
      const response = await axiosInstance.get(API_ENDPOINTS.USERS.BASE);
      return response.data;
    } catch (error) {
      throw userService.handleError(error);
    }
  },

  /**
   * Obtener un usuario por ID
   * @param {number} id - ID del usuario
   * @returns {Promise}
   */
  getUserById: async (id) => {
    try {
      const response = await axiosInstance.get(API_ENDPOINTS.USERS.BY_ID(id));
      return response.data;
    } catch (error) {
      throw userService.handleError(error);
    }
  },

  /**
   * Crear nuevo usuario
   * @param {Object} userData - {name, email, password, role?, isActive?}
   * @returns {Promise}
   */
  createUser: async (userData) => {
    try {
      const response = await axiosInstance.post(API_ENDPOINTS.USERS.BASE, userData);
      return response.data;
    } catch (error) {
      throw userService.handleError(error);
    }
  },

  /**
   * Actualizar usuario existente
   * @param {number} id - ID del usuario
   * @param {Object} userData - Datos a actualizar
   * @returns {Promise}
   */
  updateUser: async (id, userData) => {
    try {
      const response = await axiosInstance.put(API_ENDPOINTS.USERS.BY_ID(id), userData);
      return response.data;
    } catch (error) {
      throw userService.handleError(error);
    }
  },

  /**
   * Eliminar usuario
   * @param {number} id - ID del usuario
   * @returns {Promise}
   */
  deleteUser: async (id) => {
    try {
      const response = await axiosInstance.delete(API_ENDPOINTS.USERS.BY_ID(id));
      return response.data;
    } catch (error) {
      throw userService.handleError(error);
    }
  },

  /**
   * Buscar usuarios por término
   * @param {string} term - Término de búsqueda
   * @returns {Promise}
   */
  searchUsers: async (term) => {
    try {
      const response = await axiosInstance.get(`${API_ENDPOINTS.USERS.SEARCH}?term=${encodeURIComponent(term)}`);
      return response.data;
    } catch (error) {
      throw userService.handleError(error);
    }
  },

  /**
   * Manejar errores de la API
   */
  handleError: (error) => {
    if (error.response) {
      return {
        message: error.response.data.message || 'Error en el servidor',
        errors: error.response.data.errors || {},
        status: error.response.status,
      };
    } else if (error.request) {
      return {
        message: 'No se pudo conectar con el servidor',
        errors: {},
        status: 0,
      };
    } else {
      return {
        message: error.message || 'Error desconocido',
        errors: {},
        status: 0,
      };
    }
  },
};
