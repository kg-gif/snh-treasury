import styles from './Card.module.css';

export default function Card({ children, padded = true, className = '', onClick }) {
  return (
    <div
      className={[styles.card, padded && styles.padded, onClick && styles.clickable, className].filter(Boolean).join(' ')}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
