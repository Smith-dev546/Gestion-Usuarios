import './Input.css';

const Input = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  touched,
  disabled = false,
  required = false,
  className = '',
  ...props
}) => {
  const hasValue = value && value.length > 0;
  const isValid = touched && !error && hasValue;
  
  const inputClasses = [
    'input-field',
    error && touched && 'input-field--error',
    isValid && 'input-field--success',
    hasValue && 'input-field--filled',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className="input-container">
      {label && (
        <label htmlFor={name} className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}
      
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        className={inputClasses}
        {...props}
      />

      {error && touched && (
        <span className="input-error">{error}</span>
      )}
    </div>
  );
};

export default Input;
