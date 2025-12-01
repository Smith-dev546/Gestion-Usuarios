import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../config/api.config';

/**
 * Servicio de Estadísticas
 */
export const statisticsService = {
  /**
   * Obtener estadísticas diarias
   * @returns {Promise}
   */
  getDailyStats: async () => {
    try {
      const response = await axiosInstance.get(API_ENDPOINTS.STATISTICS.DAILY);
      return response.data;
    } catch (error) {
      throw statisticsService.handleError(error);
    }
  },

  /**
   * Obtener estadísticas semanales
   * @returns {Promise}
   */
  getWeeklyStats: async () => {
    try {
      const response = await axiosInstance.get(API_ENDPOINTS.STATISTICS.WEEKLY);
      return response.data;
    } catch (error) {
      throw statisticsService.handleError(error);
    }
  },

  /**
   * Obtener estadísticas mensuales
   * @returns {Promise}
   */
  getMonthlyStats: async () => {
    try {
      const response = await axiosInstance.get(API_ENDPOINTS.STATISTICS.MONTHLY);
      return response.data;
    } catch (error) {
      throw statisticsService.handleError(error);
    }
  },

  /**
   * Obtener todas las estadísticas
   * @returns {Promise}
   */
  getAllStats: async () => {
    try {
      const [daily, weekly, monthly] = await Promise.all([
        statisticsService.getDailyStats(),
        statisticsService.getWeeklyStats(),
        statisticsService.getMonthlyStats(),
      ]);

      return {
        daily: daily.data,
        weekly: weekly.data,
        monthly: monthly.data,
      };
    } catch (error) {
      throw statisticsService.handleError(error);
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
