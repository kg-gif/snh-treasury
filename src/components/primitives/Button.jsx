import Icon from './Icon';
import styles from './Button.module.css';

export default function Button({
  children,
  kind = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={[styles.btn, styles[kind], styles[size], className].filter(Boolean).join(' ')}
    >
      {iconLeft && <Icon name={iconLeft} size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} />}
    </button>
  );
}
