import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import Pill from '../primitives/Pill';
import styles from './CounterpartiesCard.module.css';

const counterparties = [
  { name: 'Nordea',         utilisation: 62, tone: 'success' },
  { name: 'DNB',            utilisation: 41, tone: 'success' },
  { name: 'Handelsbanken',  utilisation: 88, tone: 'warning' },
];

export default function CounterpartiesCard() {
  return (
    <Card className={styles.card}>
      <Eyebrow>Counterparties</Eyebrow>
      <div className={styles.list}>
        {counterparties.map((cp, i) => (
          <div key={cp.name} className={[styles.row, i < counterparties.length - 1 && styles.divided].filter(Boolean).join(' ')}>
            <div className={styles.nameCol}>
              <span className={styles.name}>{cp.name}</span>
              <span className={styles.sub}>Limit utilisation</span>
            </div>
            <div className={styles.right}>
              <span className={[styles.util, 'mono'].join(' ')}>{cp.utilisation}%</span>
              <Pill tone={cp.tone}>{cp.utilisation < 50 ? 'Low' : cp.utilisation < 80 ? 'Medium' : 'High'}</Pill>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
