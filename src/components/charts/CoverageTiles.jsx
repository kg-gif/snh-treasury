import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import styles from './Chart.module.css';

const pairs = [
  { pair: 'EUR/USD', cover: 68, notional: '18.4M', tone: 'warning' },
  { pair: 'EUR/GBP', cover: 92, notional: '9.1M',  tone: 'success' },
  { pair: 'USD/JPY', cover: 12, notional: '4.3M',  tone: 'danger'  },
  { pair: 'GBP/USD', cover: 55, notional: '2.8M',  tone: 'warning' },
  { pair: 'EUR/CHF', cover: 78, notional: '1.5M',  tone: 'success' },
  { pair: 'USD/CHF', cover: 34, notional: '0.9M',  tone: 'danger'  },
];

const toneColors = {
  success: { bg: 'rgba(16,185,129,0.12)', fg: '#0A7A56', border: 'rgba(16,185,129,0.25)' },
  warning: { bg: 'rgba(245,158,11,0.12)', fg: '#9A6A00', border: 'rgba(245,158,11,0.25)' },
  danger:  { bg: 'rgba(239,68,68,0.12)',  fg: '#C41C1C', border: 'rgba(239,68,68,0.25)'  },
};

export default function CoverageTiles() {
  return (
    <Card className={styles.chartCard}>
      <Eyebrow>Coverage by pair</Eyebrow>
      <h3 className={styles.chartTitle}>Hedge coverage grid</h3>
      <div className={styles.tilesGrid}>
        {pairs.map(p => {
          const c = toneColors[p.tone];
          return (
            <div key={p.pair} className={styles.tile} style={{ background: c.bg, border: `1px solid ${c.border}` }}>
              <span className={styles.tilePair}>{p.pair}</span>
              <span className={styles.tileCover} style={{ color: c.fg }}>{p.cover}%</span>
              <span className={styles.tileNotional}>{p.notional}</span>
            </div>
          );
        })}
      </div>
      <div className={styles.legend}>
        <span className={styles.legendItem}><span className={styles.legendDot} style={{ background: 'var(--snh-danger)' }} /> &lt;25% Breach</span>
        <span className={styles.legendItem}><span className={styles.legendDot} style={{ background: 'var(--snh-warning)' }} /> 25–80% Acceptable</span>
        <span className={styles.legendItem}><span className={styles.legendDot} style={{ background: 'var(--snh-success)' }} /> &gt;80% Strong</span>
      </div>
    </Card>
  );
}
