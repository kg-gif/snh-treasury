import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import styles from './Chart.module.css';

const W = 520, H = 120, PT = 20, PB = 36, PL = 16, PR = 16;
const chartW = W - PL - PR;

const maturities = [
  { pair: 'EUR/GBP', date: '14 Jul 2026', notional: 9120500,  offset: 0.15 },
  { pair: 'USD/JPY', date: '28 Jul 2026', notional: 4260000,  offset: 0.25 },
  { pair: 'EUR/USD', date: '6 Aug 2026',  notional: 18432000, offset: 0.45 },
  { pair: 'EUR/CHF', date: '12 Sep 2026', notional: 1500000,  offset: 0.70 },
  { pair: 'GBP/USD', date: '30 Sep 2026', notional: 2800000,  offset: 0.85 },
];

const today = 0.0; // relative position of today
const maxNotional = Math.max(...maturities.map(m => m.notional));
const axisY = H - PB;

function scaleR(n) { return 4 + (n / maxNotional) * 16; }

export default function MaturityTimeline() {
  return (
    <Card className={styles.chartCard}>
      <Eyebrow>Maturity schedule</Eyebrow>
      <h3 className={styles.chartTitle}>Forward maturities · 90-day window</h3>
      <div className={styles.timelineWrap}>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', minWidth: 360 }}>
          {/* Axis line */}
          <line x1={PL} y1={axisY} x2={W - PR} y2={axisY} stroke="var(--border-2)" strokeWidth="1" />

          {/* Today marker */}
          <line x1={PL + today * chartW} y1={PT} x2={PL + today * chartW} y2={axisY + 8}
            stroke="var(--snh-navy)" strokeWidth="1.5" strokeDasharray="4 2" />
          <text x={PL + today * chartW} y={axisY + 22} textAnchor="middle" fontSize="10"
            fill="var(--snh-navy)" fontFamily="var(--font-body)" fontWeight="700">Today</text>

          {maturities.map((m, i) => {
            const cx = PL + m.offset * chartW;
            const r = scaleR(m.notional);
            const labelAbove = i % 2 === 0;
            return (
              <g key={m.pair}>
                {/* Tick */}
                <line x1={cx} y1={axisY - 4} x2={cx} y2={axisY + 4} stroke="var(--snh-gold)" strokeWidth="1.5" />
                {/* Disc */}
                <circle cx={cx} cy={axisY - r - 6} r={r} fill="var(--snh-gold)" opacity="0.85" />
                {/* Pair label */}
                <text x={cx} y={labelAbove ? axisY - r - r - 10 : axisY - 4}
                  textAnchor="middle" fontSize="10" fill="var(--snh-navy)"
                  fontFamily="var(--font-mono)" fontWeight="700">{m.pair}</text>
                {/* Date label below axis */}
                <text x={cx} y={axisY + 22}
                  textAnchor="middle" fontSize="9" fill="var(--fg-3)"
                  fontFamily="var(--font-mono)">{m.date.replace(' 2026', '')}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className={styles.legend}>
        <span className={styles.legendItem}>
          <span className={styles.legendDot} style={{ background: 'var(--snh-gold)' }} />
          Disc size ∝ notional
        </span>
      </div>
    </Card>
  );
}
