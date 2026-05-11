import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import Button from '../primitives/Button';
import Icon from '../primitives/Icon';
import styles from './AlertCard.module.css';

export default function AlertCard({ pair = 'USD/JPY', type = 'BREACH', headline, body, onOpen }) {
  return (
    <Card className={styles.card}>
      <div className={styles.iconRow}>
        <Icon name="alert" size={20} color="var(--snh-warning)" />
        <Eyebrow color="warning">{pair} · {type}</Eyebrow>
      </div>
      <h4 className={styles.headline}>{headline || 'Cover ratio fell below the 25% floor.'}</h4>
      <p className={styles.body}>
        {body || `The ${pair} position is now 12% covered against a 25% floor in your risk framework. We recommend partial cover within 48 hours.`}
      </p>
      <Button kind="secondary" size="sm" onClick={onOpen}>Open position</Button>
    </Card>
  );
}
