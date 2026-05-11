import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import Pill from '../primitives/Pill';
import Button from '../primitives/Button';
import Stat from '../primitives/Stat';
import styles from './RecommendedHedgeCard.module.css';

export default function RecommendedHedgeCard({ onExecute }) {
  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <Eyebrow>Recommended hedge</Eyebrow>
        <Pill tone="gold">Recommended</Pill>
      </div>

      <h2 className={styles.pairHeadline}>EUR/USD · 90-day forward</h2>

      <p className={styles.description}>
        Layer protection on the EUR/USD leg first. Current unhedged tail risk on this pair accounts for 73% of total portfolio VaR. A 90-day forward at current rate locks in margin on your largest exposure.
      </p>

      <div className={styles.statsGrid}>
        <Stat label="Notional" value="EUR 18,432,000" valueMono />
        <Stat label="Forward rate" value="1.0847" valueMono />
        <Stat label="Maturity" value="6 Aug 2026" valueMono />
        <Stat label="P&L protection" value="+EUR 142,000" valueMono valueColor="var(--snh-success)" />
      </div>

      <div className={styles.actions}>
        <Button kind="accent" size="md" iconLeft="shield" onClick={onExecute}>Execute hedge</Button>
        <Button kind="secondary" size="md">Review framework</Button>
        <Button kind="tertiary" size="md">Decline</Button>
      </div>
    </Card>
  );
}
