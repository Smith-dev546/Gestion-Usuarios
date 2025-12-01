import { useState, useEffect } from 'react';
import { useForm } from '../../hooks/useForm';
import { useApi } from '../../hooks/useApi';
import { userService } from '../../services/user.service';
import { validateUserForm } from '../../utils/validators';
import Input from '../common/Input';
import Button from '../common/Button';
import Alert from '../common/Alert';
import { HiOutlineUser, HiOutlineMail, HiOutlineLockClosed, HiOutlineShieldCheck } from 'react-icons/hi';
import './UserForm.css';

const UserForm = ({ user, onSuccess, onCancel }) => {
  const [error, setError] = useState(null);
  const isEditing = !!user;

  const { loading, execute } = useApi(
    isEditing ? userService.updateUser : userService.createUser
  );

  const initialValues = {
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    role: user?.role || 'user',
    isActive: user?.isActive !== undefined ? user.isActive : true,
  };

  const handleSubmit = async (values) => {
    try {
      setError(null);
      
      // Si es edición y no se cambió la contraseña, no enviarla
      const payload = { ...values };
      if (isEditing && !payload.password) {
        delete payload.password;
      }

      let response;
      if (isEditing) {
        response = await execute(user.id, payload);
      } else {
        response = await execute(payload);
      }

      if (response.success) {
        onSuccess();
      }
    } catch (err) {
      setError(err.message || 'Error al guardar el usuario');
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
  } = useForm(initialValues, handleSubmit, validateUserForm);

  return (
    <form onSubmit={onSubmit} className="user-form">
      {error && (
        <Alert 
          type="error" 
          message={error} 
          onClose={() => setError(null)} 
        />
      )}

      <div className="form-section">
        <div className="input-with-icon">
          <HiOutlineUser className="input-icon-form" />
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
            disabled={loading}
          />
        </div>

        <div className="input-with-icon">
          <HiOutlineMail className="input-icon-form" />
          <Input
            label="Correo Electrónico"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.email}
            touched={touched.email}
            placeholder="juan@example.com"
            required
            disabled={loading}
          />
        </div>

        <div className="input-with-icon">
          <HiOutlineLockClosed className="input-icon-form" />
          <Input
            label={isEditing ? 'Contraseña (opcional)' : 'Contraseña'}
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.password}
            touched={touched.password}
            placeholder={isEditing ? 'Dejar vacío para mantener' : 'Mínimo 8 caracteres'}
            required={!isEditing}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <HiOutlineShieldCheck className="label-icon" />
            Rol
          </label>
          <select
            name="role"
            value={values.role}
            onChange={handleChange}
            className="form-select"
            disabled={loading}
          >
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-checkbox">
            <input
              type="checkbox"
              name="isActive"
              checked={values.isActive}
              onChange={handleChange}
              disabled={loading}
              className="form-checkbox-input"
            />
            <span className="form-checkbox__content">
              <span className="form-checkbox__title">Usuario Activo</span>
              <span className="form-checkbox__description">El usuario podrá acceder al sistema</span>
            </span>
          </label>
        </div>
      </div>

      <div className="form-actions">
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          disabled={loading}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={loading}
          disabled={loading}
        >
          {isEditing ? 'Actualizar' : 'Crear'} Usuario
        </Button>
      </div>
    </form>
  );
};

export default UserForm;
