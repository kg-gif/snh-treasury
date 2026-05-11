import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import Pill from '../primitives/Pill';
import Stat from '../primitives/Stat';
import Icon from '../primitives/Icon';
import styles from './ExposureSummary.module.css';

export default function ExposureSummary() {
  return (
    <Card className={styles.card}>
      <Eyebrow>FX exposure</Eyebrow>
      <h1 className={styles.headline}>Total FX exposure · 90-day forward</h1>

      <div className={styles.heroRow}>
        <div className={styles.heroFigure}>
          <span className={styles.heroNum}>EUR 31,812,500</span>
          <span className={styles.heroCurrency}></span>
        </div>
        <Pill tone="warning" dot>Elevated tail risk</Pill>
      </div>

      <p className={styles.meta}>
        Across three pairs · two counterparties · last refresh 09:42 CET
      </p>

      <div className={styles.varRow}>
        <Icon name="alert" size={14} color="var(--snh-warning)" />
        <span className={styles.varLabel}>VaR<sub>95</sub></span>
        <span className={styles.varVal}>EUR 1,247,000</span>
      </div>

      <hr className={styles.divider} />

      <div className={styles.statsGrid}>
        <Stat label="Hedged" value="68%" valueMono />
        <Stat label="Unhedged notional" value="EUR 10,180,000" valueMono />
        <Stat label="Margin protected" value="+EUR 142,000" valueMono valueColor="var(--snh-success)" />
        <Stat label="Open recommendations" value="3" valueColor="var(--snh-gold)" />
      </div>
    </Card>
  );
}
