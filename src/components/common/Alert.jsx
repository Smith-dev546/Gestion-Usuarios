import './Alert.css';

const Alert = ({ 
  type = 'info', 
  message, 
  onClose,
  className = '',
}) => {
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div className={`alert alert--${type} ${className}`}>
      <span className="alert__icon">{icons[type]}</span>
      <span className="alert__message">{message}</span>
      {onClose && (
        <button className="alert__close" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
};

export default Alert;
