import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import styles from './Chart.module.css';

const W = 480, H = 220, PL = 70, PR = 16, PT = 16, PB = 48;
const chartW = W - PL - PR;
const chartH = H - PT - PB;

const items = [
  { label: 'Opening P&L',  value: 0,       running: 0,       total: 180000,  isTotal: false, isBridge: false },
  { label: 'EUR/USD gain', value: 142000,   running: 0,       total: 142000,  isTotal: false, isBridge: true  },
  { label: 'EUR/GBP loss', value: -38000,   running: 142000,  total: 104000,  isTotal: false, isBridge: true  },
  { label: 'USD/JPY loss', value: -91000,   running: 104000,  total: 13000,   isTotal: false, isBridge: true  },
  { label: 'Net hedging',  value: 113000,   running: 0,       total: 113000,  isTotal: false, isBridge: false },
  { label: 'Total P&L',   value: 113000,   running: 0,       total: 113000,  isTotal: true,  isBridge: false },
];

const allVals = [0, 180000, 142000, 104000, 13000, 113000];
const minV = Math.min(...allVals) - 20000;
const maxV = Math.max(...allVals) + 20000;

function scaleY(v) { return PT + chartH - ((v - minV) / (maxV - minV)) * chartH; }
const barW = chartW / items.length - 8;

function fmt(v) {
  const abs = Math.abs(v);
  if (abs === 0) return '—';
  return (v > 0 ? '+' : '−') + 'EUR ' + Math.round(abs / 1000) + 'k';
}

export default function WaterfallChart() {
  const waterfall = [];
  let running = 0;
  items.forEach((item, i) => {
    const x = PL + i * (barW + 8);
    let y, h, color;
    if (item.isTotal) {
      y = scaleY(item.total);
      h = scaleY(0) - y;
      color = 'var(--snh-navy)';
    } else if (!item.isBridge) {
      running = 0;
      y = scaleY(item.total);
      h = Math.abs(scaleY(0) - y);
      color = item.total >= 0 ? 'var(--snh-success)' : 'var(--snh-danger)';
    } else {
      const base = running;
      const top = base + item.value;
      y = scaleY(Math.max(base, top));
      h = Math.abs(scaleY(base) - scaleY(top));
      running = top;
      color = item.value >= 0 ? 'var(--snh-success)' : 'var(--snh-danger)';
    }
    waterfall.push({ ...item, x, y, h, color, barW });
  });

  const zeroY = scaleY(0);

  return (
    <Card className={styles.chartCard}>
      <Eyebrow>P&amp;L attribution</Eyebrow>
      <h3 className={styles.chartTitle}>Waterfall · hedging contribution</h3>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', overflow: 'visible' }}>
        {/* Zero line */}
        <line x1={PL} y1={zeroY} x2={W - PR} y2={zeroY} stroke="var(--border-2)" strokeWidth="1" />
        <text x={PL - 6} y={zeroY + 4} textAnchor="end" fontSize="10" fill="var(--snh-slate)" fontFamily="var(--font-mono)">0</text>

        {waterfall.map((bar, i) => (
          <g key={i}>
            <rect x={bar.x} y={bar.y} width={bar.barW} height={Math.max(bar.h, 2)} fill={bar.color} />
            {/* Connector line to next */}
            {i < waterfall.length - 1 && bar.isBridge && (
              <line
                x1={bar.x + bar.barW} y1={bar.y + (bar.color === 'var(--snh-success)' ? 0 : bar.h)}
                x2={waterfall[i+1].x} y2={bar.y + (bar.color === 'var(--snh-success)' ? 0 : bar.h)}
                stroke="var(--border-2)" strokeWidth="1" strokeDasharray="2 2"
              />
            )}
            {/* Value label */}
            <text x={bar.x + bar.barW / 2} y={bar.y - 4}
              textAnchor="middle" fontSize="9" fill={bar.color}
              fontFamily="var(--font-mono)" fontVariantNumeric="tabular-nums">
              {fmt(bar.value)}
            </text>
            {/* X label */}
            <text x={bar.x + bar.barW / 2} y={H - PB + 16}
              textAnchor="middle" fontSize="9.5" fill="var(--fg-2)"
              fontFamily="var(--font-body)">
              {bar.label.length > 9 ? bar.label.replace(' ', '\n') : bar.label}
            </text>
          </g>
        ))}
      </svg>
    </Card>
  );
}
