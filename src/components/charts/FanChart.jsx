import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import styles from './Chart.module.css';

const W = 480, H = 200, PL = 56, PR = 16, PT = 16, PB = 32;
const chartW = W - PL - PR;
const chartH = H - PT - PB;

// Weeks 0-12, spot then fan bands
const weeks = [0,1,2,3,4,5,6,7,8,9,10,11,12];
const historical = [1.072, 1.075, 1.078, 1.076, 1.080, 1.083, 1.0847]; // weeks 0-6
const central = [1.0847, 1.086, 1.088, 1.087, 1.090, 1.091, 1.093];   // weeks 6-12
const upper90 = [1.0847, 1.095, 1.102, 1.108, 1.114, 1.119, 1.124];
const lower90 = [1.0847, 1.078, 1.073, 1.067, 1.062, 1.057, 1.053];
const upper68 = [1.0847, 1.091, 1.096, 1.099, 1.102, 1.105, 1.108];
const lower68 = [1.0847, 1.079, 1.077, 1.075, 1.073, 1.071, 1.069];
const budgetLine = 1.090;

const allVals = [...historical, ...upper90, ...lower90];
const minV = Math.min(...allVals) * 0.997;
const maxV = Math.max(...allVals) * 1.003;

function scaleX(i, offset = 0) { return PL + ((i + offset) / 12) * chartW; }
function scaleY(v) { return PT + chartH - ((v - minV) / (maxV - minV)) * chartH; }

function polyline(vArr, offsetWeeks = 0) {
  return vArr.map((v, i) => `${scaleX(i + offsetWeeks)},${scaleY(v)}`).join(' ');
}

function band(upper, lower, offsetWeeks = 0) {
  const fwd = upper.map((v, i) => `${scaleX(i + offsetWeeks)},${scaleY(v)}`).join(' ');
  const rev = [...lower].reverse().map((v, i) => `${scaleX(lower.length - 1 - i + offsetWeeks)},${scaleY(v)}`).join(' ');
  return `${fwd} ${rev}`;
}

const yTicks = [1.060, 1.070, 1.080, 1.090, 1.100, 1.110, 1.120];

export default function FanChart() {
  const todayX = scaleX(6);

  return (
    <Card className={styles.chartCard}>
      <Eyebrow>Rate forecast</Eyebrow>
      <h3 className={styles.chartTitle}>EUR/USD · scenario fan chart</h3>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', overflow: 'visible' }}>
        {/* Y axis ticks */}
        {yTicks.map(t => (
          <g key={t}>
            <line x1={PL - 4} y1={scaleY(t)} x2={PL} y2={scaleY(t)} stroke="var(--border-1)" strokeWidth="1" />
            <text x={PL - 6} y={scaleY(t) + 4} textAnchor="end" fontSize="9" fill="var(--snh-slate)"
              fontFamily="var(--font-mono)">{t.toFixed(3)}</text>
          </g>
        ))}

        {/* Budget line */}
        <line x1={PL} y1={scaleY(budgetLine)} x2={W - PR} y2={scaleY(budgetLine)}
          stroke="var(--snh-gold)" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* 90% fan band */}
        <polygon points={band(upper90, lower90, 6)} fill="rgba(26,39,68,0.06)" />

        {/* 68% fan band */}
        <polygon points={band(upper68, lower68, 6)} fill="rgba(26,39,68,0.10)" />

        {/* Central forecast */}
        <polyline points={polyline(central, 6)} fill="none" stroke="var(--snh-navy)"
          strokeWidth="1.5" strokeDasharray="5 3" strokeLinejoin="miter" />

        {/* Historical line */}
        <polyline points={polyline(historical)} fill="none" stroke="var(--snh-navy)"
          strokeWidth="2" strokeLinejoin="miter" strokeLinecap="square" />

        {/* Today marker */}
        <line x1={todayX} y1={PT} x2={todayX} y2={PT + chartH} stroke="var(--snh-navy-light)"
          strokeWidth="1" strokeDasharray="4 2" />
        <circle cx={todayX} cy={scaleY(1.0847)} r="3.5" fill="var(--snh-navy)" />
        <text x={todayX + 4} y={PT + 10} fontSize="10" fill="var(--snh-navy)"
          fontFamily="var(--font-body)" fontWeight="700">Today</text>

        {/* X axis labels */}
        {['Week 0', '', 'Week 3', '', 'Week 6', '', 'Week 9', '', 'Week 12'].map((lbl, i) => lbl && (
          <text key={i} x={scaleX(i * 1.5)} y={H - PB + 16} textAnchor="middle"
            fontSize="9" fill="var(--fg-3)" fontFamily="var(--font-body)">{lbl}</text>
        ))}
      </svg>

      <div className={styles.legend}>
        <span className={styles.legendItem}>
          <svg width="16" height="2"><line x1="0" y1="1" x2="16" y2="1" stroke="var(--snh-navy)" strokeWidth="2"/></svg>
          Historical
        </span>
        <span className={styles.legendItem}>
          <svg width="16" height="2"><line x1="0" y1="1" x2="16" y2="1" stroke="var(--snh-navy)" strokeWidth="1.5" strokeDasharray="4 2"/></svg>
          Central forecast
        </span>
        <span className={styles.legendItem}>
          <span style={{ width: 16, height: 8, background: 'rgba(26,39,68,0.10)', display: 'inline-block' }} />
          68% / 90% band
        </span>
        <span className={styles.legendItem}>
          <svg width="16" height="2"><line x1="0" y1="1" x2="16" y2="1" stroke="var(--snh-gold)" strokeWidth="1.5" strokeDasharray="3 3"/></svg>
          Budget rate
        </span>
      </div>
    </Card>
  );
}
