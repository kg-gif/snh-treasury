import styles from './Eyebrow.module.css';

export default function Eyebrow({ children, color = 'gold' }) {
  return <span className={[styles.eyebrow, styles[color]].join(' ')}>{children}</span>;
}
