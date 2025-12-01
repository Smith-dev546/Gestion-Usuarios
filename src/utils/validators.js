/**
 * Validaciones para formularios
 */

export const validators = {
  required: (value) => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return 'Este campo es requerido';
    }
    return null;
  },

  email: (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value && !emailRegex.test(value)) {
      return 'Email inválido';
    }
    return null;
  },

  minLength: (min) => (value) => {
    if (value && value.length < min) {
      return `Debe tener al menos ${min} caracteres`;
    }
    return null;
  },

  maxLength: (max) => (value) => {
    if (value && value.length > max) {
      return `Debe tener máximo ${max} caracteres`;
    }
    return null;
  },

  password: (value) => {
    if (value && value.length < 8) {
      return 'La contraseña debe tener al menos 8 caracteres';
    }
    return null;
  },

  confirmPassword: (password) => (value) => {
    if (value !== password) {
      return 'Las contraseñas no coinciden';
    }
    return null;
  },
};

/**
 * Combinar múltiples validadores
 */
export const combineValidators = (...validators) => (value) => {
  for (const validator of validators) {
    const error = validator(value);
    if (error) return error;
  }
  return null;
};

/**
 * Validar formulario de login
 */
export const validateLoginForm = (values) => {
  const errors = {};

  const emailError = validators.required(values.email) || validators.email(values.email);
  if (emailError) errors.email = emailError;

  const passwordError = validators.required(values.password);
  if (passwordError) errors.password = passwordError;

  return errors;
};

/**
 * Validar formulario de registro
 */
export const validateRegisterForm = (values) => {
  const errors = {};

  const nameError = validators.required(values.name);
  if (nameError) errors.name = nameError;

  const emailError = validators.required(values.email) || validators.email(values.email);
  if (emailError) errors.email = emailError;

  const passwordError = validators.required(values.password) || validators.password(values.password);
  if (passwordError) errors.password = passwordError;

  return errors;
};

/**
 * Validar formulario de usuario
 */
export const validateUserForm = (values) => {
  const errors = {};

  const nameError = validators.required(values.name);
  if (nameError) errors.name = nameError;

  const emailError = validators.required(values.email) || validators.email(values.email);
  if (emailError) errors.email = emailError;

  // Solo validar password si se está creando un usuario nuevo o si se proporciona
  if (values.password) {
    const passwordError = validators.password(values.password);
    if (passwordError) errors.password = passwordError;
  }

  return errors;
};
