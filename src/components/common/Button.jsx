import './Button.css';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  type = 'button',
  onClick,
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  className = '',
  ...props 
}) => {
  const buttonClasses = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth && 'btn--full-width',
    loading && 'btn--loading',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="btn__spinner"></span>}
      <span className={loading ? 'btn__content btn__content--loading' : 'btn__content'}>
        {icon && <span className="btn__icon">{icon}</span>}
        {children}
      </span>
    </button>
  );
};

export default Button;
