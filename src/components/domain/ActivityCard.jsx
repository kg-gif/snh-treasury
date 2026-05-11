import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import Icon from '../primitives/Icon';
import styles from './ActivityCard.module.css';

const events = [
  { icon: 'check-circle', color: 'var(--snh-success)', label: 'EUR/GBP forward executed · EUR 4,200,000', date: '5 May 2026', sub: 'Counter-signed' },
  { icon: 'clock',        color: 'var(--snh-gold)',    label: 'Hedge framework reviewed', date: '2 May 2026', sub: 'Founder sign-off' },
  { icon: 'file',         color: 'var(--snh-slate)',   label: 'Quarterly exposure brief drafted', date: '30 Apr 2026', sub: 'DRAFT — PENDING REVIEW' },
];

export default function ActivityCard() {
  return (
    <Card className={styles.card}>
      <Eyebrow>Recent activity</Eyebrow>
      <div className={styles.list}>
        {events.map((e, i) => (
          <div key={i} className={[styles.row, i < events.length - 1 && styles.divided].filter(Boolean).join(' ')}>
            <div className={styles.iconWrap}>
              <Icon name={e.icon} size={16} color={e.color} />
            </div>
            <div className={styles.content}>
              <span className={styles.label}>{e.label}</span>
              <div className={styles.meta}>
                <span className={styles.date}>{e.date}</span>
                <span className={styles.sep}>·</span>
                <span className={styles.sub}>{e.sub}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
