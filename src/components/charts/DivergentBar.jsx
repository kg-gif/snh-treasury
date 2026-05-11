import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import styles from './Chart.module.css';

const data = [
  { pair: 'EUR/USD', actual: 142000,  budget: 120000 },
  { pair: 'EUR/GBP', actual: -38000,  budget: 0      },
  { pair: 'USD/JPY', actual: -91000,  budget: -20000 },
];

const W = 480, H = 200, PL = 80, PR = 16, PT = 24, PB = 32;
const chartW = W - PL - PR;
const chartH = H - PT - PB;

const maxAbs = Math.max(...data.flatMap(d => [Math.abs(d.actual), Math.abs(d.budget)])) * 1.15;
const barH = Math.min(22, (chartH / data.length) * 0.55);
const rowH = chartH / data.length;

function scaleX(v) { return PL + (v / maxAbs + 1) / 2 * chartW; }
const zeroX = scaleX(0);

function fmt(v) {
  const abs = Math.abs(v);
  return (v < 0 ? '−' : '+') + 'EUR ' + (abs >= 1000 ? Math.round(abs / 1000) + 'k' : abs);
}

export default function DivergentBar() {
  return (
    <Card className={styles.chartCard}>
      <Eyebrow>P&amp;L vs budget</Eyebrow>
      <h3 className={styles.chartTitle}>Pair performance · 90-day forward</h3>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', overflow: 'visible' }}>
        {/* Zero baseline */}
        <line x1={zeroX} y1={PT - 6} x2={zeroX} y2={H - PB + 6} stroke="var(--border-2)" strokeWidth="1" />
        <text x={zeroX} y={H - PB + 18} textAnchor="middle" fontSize="10" fill="var(--snh-slate)" fontFamily="var(--font-mono)">0</text>

        {data.map((d, i) => {
          const cy = PT + i * rowH + rowH / 2;
          const barColor = d.actual >= 0 ? 'var(--snh-success)' : 'var(--snh-danger)';
          const ax = scaleX(d.actual);
          const bx = scaleX(d.budget);
          const barX = Math.min(ax, zeroX);
          const barW = Math.abs(ax - zeroX);
          return (
            <g key={d.pair}>
              <text x={PL - 8} y={cy + 4} textAnchor="end" fontSize="11" fill="var(--snh-navy)"
                fontFamily="var(--font-mono)" fontWeight="700">{d.pair}</text>
              {/* Actual bar */}
              <rect x={barX} y={cy - barH / 2} width={barW} height={barH} fill={barColor} />
              {/* Budget marker */}
              <line x1={bx} y1={cy - barH / 2 - 3} x2={bx} y2={cy + barH / 2 + 3}
                stroke="var(--snh-gold)" strokeWidth="2" strokeDasharray="3 3" />
              {/* Label */}
              <text
                x={d.actual >= 0 ? ax + 5 : ax - 5}
                y={cy + 4}
                textAnchor={d.actual >= 0 ? 'start' : 'end'}
                fontSize="10" fill={barColor}
                fontFamily="var(--font-mono)" fontVariantNumeric="tabular-nums"
              >{fmt(d.actual)}</text>
            </g>
          );
        })}

        {/* Legend */}
        <rect x={PL} y={H - 10} width={12} height={3} fill="var(--snh-gold)" />
        <text x={PL + 16} y={H - 5} fontSize="10" fill="var(--snh-slate)" fontFamily="var(--font-body)">Budget</text>
      </svg>
    </Card>
  );
}
