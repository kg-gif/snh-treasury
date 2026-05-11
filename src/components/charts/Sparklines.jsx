import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import styles from './Chart.module.css';

const seriesData = [
  {
    pair: 'EUR/USD',
    current: '1.0847',
    budget: 1.090,
    vals: [1.072, 1.078, 1.081, 1.076, 1.080, 1.083, 1.086, 1.082, 1.085, 1.084, 1.085, 1.0847],
  },
  {
    pair: 'EUR/GBP',
    current: '0.8521',
    budget: 0.860,
    vals: [0.845, 0.848, 0.853, 0.849, 0.851, 0.854, 0.856, 0.855, 0.853, 0.852, 0.852, 0.8521],
  },
  {
    pair: 'USD/JPY',
    current: '149.72',
    budget: 145.0,
    vals: [143.2, 144.8, 146.1, 147.5, 148.0, 148.6, 149.1, 148.8, 149.2, 149.5, 149.6, 149.72],
  },
];

function SparkSVG({ vals, budget }) {
  const W = 140, H = 52;
  const min = Math.min(...vals, budget) * 0.998;
  const max = Math.max(...vals, budget) * 1.002;
  const scaleY = v => H - ((v - min) / (max - min)) * H;
  const scaleX = i => (i / (vals.length - 1)) * W;

  const points = vals.map((v, i) => `${scaleX(i)},${scaleY(v)}`).join(' ');
  const budgetY = scaleY(budget);
  const lastX = scaleX(vals.length - 1);
  const lastY = scaleY(vals[vals.length - 1]);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', overflow: 'visible' }}>
      {/* Budget line (dashed gold) */}
      <line x1={0} y1={budgetY} x2={W} y2={budgetY}
        stroke="var(--snh-gold)" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Rate line */}
      <polyline points={points} fill="none" stroke="var(--snh-navy)" strokeWidth="1.5"
        strokeLinejoin="miter" strokeLinecap="square" />

      {/* Today marker disc */}
      <circle cx={lastX} cy={lastY} r="3" fill="var(--snh-navy)" />
    </svg>
  );
}

export default function Sparklines() {
  return (
    <Card className={styles.chartCard}>
      <Eyebrow>Spot rate vs budget</Eyebrow>
      <h3 className={styles.chartTitle}>30-day rate history</h3>
      <div className={styles.sparkGrid}>
        {seriesData.map(s => (
          <div key={s.pair} className={styles.sparkCell}>
            <span className={styles.sparkPair}>{s.pair}</span>
            <SparkSVG vals={s.vals} budget={s.budget} />
            <span className={styles.sparkVal}>{s.current}</span>
          </div>
        ))}
      </div>
      <div className={styles.legend}>
        <span className={styles.legendItem}>
          <svg width="16" height="2"><line x1="0" y1="1" x2="16" y2="1" stroke="var(--snh-navy)" strokeWidth="1.5"/></svg>
          Spot
        </span>
        <span className={styles.legendItem}>
          <svg width="16" height="2"><line x1="0" y1="1" x2="16" y2="1" stroke="var(--snh-gold)" strokeWidth="1.5" strokeDasharray="3 3"/></svg>
          Budget
        </span>
      </div>
    </Card>
  );
}
