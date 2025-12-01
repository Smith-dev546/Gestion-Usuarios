import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';
import { validateRegisterForm } from '../utils/validators';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';
import { HiOutlineUser, HiOutlineMail, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setError(null);
      const response = await register(values);

      if (response.success) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      }
    } catch (err) {
      setError(err.message || 'Error al registrar usuario');
    }
  };

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit: onSubmit,
  } = useForm(
    { name: '', email: '', password: '' },
    handleSubmit,
    validateRegisterForm
  );

  return (
    <div className="register-page">
      <div className="register-brand">
        <div className="register-brand-content">
          <div className="register-brand-illustration">
            <div className="floating-shape shape-1"></div>
            <div className="floating-shape shape-2"></div>
            <div className="floating-shape shape-3"></div>
            <div className="floating-shape shape-4"></div>
            <div className="illustration-main">
              <div className="illustration-circle"></div>
              <div className="illustration-grid">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
          <h2 className="register-brand-title">Únete a nosotros</h2>
          <p className="register-brand-description">
            Crea tu cuenta y comienza a gestionar usuarios de forma eficiente y segura
          </p>
        </div>
      </div>

      <div className="register-content">
        <div className="register-container">
          <div className="register-header">
            <h1 className="register-title">Crear cuenta</h1>
            <p className="register-subtitle">Ingresa tus datos para comenzar</p>
          </div>

          {error && (
            <Alert
              type="error"
              message={error}
              onClose={() => setError(null)}
            />
          )}

          {success && (
            <Alert
              type="success"
              message="¡Registro exitoso! Redirigiendo..."
            />
          )}

          <form onSubmit={onSubmit} className="register-form" noValidate>
            <div className="input-group">
              <Input
                label="Nombre Completo"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.name}
                touched={touched.name}
                placeholder="Juan Pérez"
                required
              />
              <HiOutlineUser className="input-icon" />
            </div>

            <div className="input-group">
              <Input
                label="Correo Electrónico"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.email}
                touched={touched.email}
                placeholder="tu@email.com"
                required
              />
              <HiOutlineMail className="input-icon" />
            </div>

            <div className="input-group">
              <Input
                label="Contraseña"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.password}
                touched={touched.password}
                placeholder="Mínimo 8 caracteres"
                required
              />
              <HiOutlineLockClosed className="input-icon" />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? <HiOutlineEyeOff /> : <HiOutlineEye />}
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={isSubmitting}
              disabled={isSubmitting || success}
              className="register-submit"
            >
              {isSubmitting ? 'Creando cuenta...' : success ? '¡Cuenta creada!' : 'Crear Cuenta'}
            </Button>
          </form>

          <div className="register-footer">
            <p>
              ¿Ya tienes una cuenta?{' '}
              <Link to="/login" className="register-link">
                Inicia sesión aquí
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
