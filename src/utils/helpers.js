/**
 * Formatear fecha a formato legible
 * @param {string} dateString - Fecha en formato ISO
 * @returns {string}
 */
export const formatDate = (dateString) => {
  if (!dateString) return '-';
  
  const date = new Date(dateString);
  const options = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  
  return date.toLocaleDateString('es-ES', options);
};

/**
 * Formatear fecha corta
 * @param {string} dateString - Fecha en formato ISO
 * @returns {string}
 */
export const formatDateShort = (dateString) => {
  if (!dateString) return '-';
  
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES');
};

/**
 * Formatear rol de usuario
 * @param {string} role - Rol del usuario
 * @returns {string}
 */
export const formatRole = (role) => {
  const roles = {
    admin: 'Administrador',
    user: 'Usuario',
  };
  
  return roles[role] || role;
};

/**
 * Obtener iniciales del nombre
 * @param {string} name - Nombre completo
 * @returns {string}
 */
export const getInitials = (name) => {
  if (!name) return '?';
  
  const parts = name.trim().split(' ');
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

/**
 * Capitalizar primera letra
 * @param {string} str - String a capitalizar
 * @returns {string}
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Truncar texto
 * @param {string} text - Texto a truncar
 * @param {number} maxLength - Longitud máxima
 * @returns {string}
 */
export const truncate = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
