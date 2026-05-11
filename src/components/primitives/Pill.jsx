import styles from './Pill.module.css';

export default function Pill({ children, tone = 'slate', dot = false }) {
  return (
    <span className={[styles.pill, styles[tone]].join(' ')}>
      {dot && <span className={[styles.dot, styles[`dot-${tone}`]].join(' ')} />}
      {children}
    </span>
  );
}
