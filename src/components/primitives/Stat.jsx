import styles from './Stat.module.css';

export default function Stat({ label, value, sub, valueColor, valueMono = false, valueDisplay = false, large = false }) {
  const valueClass = [
    styles.value,
    valueMono && styles.mono,
    valueDisplay && styles.display,
    large && styles.large,
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.stat}>
      <span className={styles.label}>{label}</span>
      <span className={valueClass} style={valueColor ? { color: valueColor } : {}}>
        {value}
      </span>
      {sub && <span className={styles.sub}>{sub}</span>}
    </div>
  );
}
