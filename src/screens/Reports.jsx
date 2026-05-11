import Button from '../components/primitives/Button';
import Card from '../components/primitives/Card';
import Eyebrow from '../components/primitives/Eyebrow';
import Stat from '../components/primitives/Stat';
import DivergentBar from '../components/charts/DivergentBar';
import WaterfallChart from '../components/charts/WaterfallChart';
import Sparklines from '../components/charts/Sparklines';
import FanChart from '../components/charts/FanChart';
import Gauge from '../components/charts/Gauge';
import styles from './Screen.module.css';

export default function Reports() {
  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div>
          <p className={styles.context}>Northwind Industries · 90-day forward window · reporting period 1 Feb – 7 May 2026</p>
          <h1 className={styles.pageTitle}>P&amp;L &amp; performance</h1>
        </div>
        <div className={styles.headerActions}>
          <Button kind="secondary" size="md" iconLeft="calendar">Period</Button>
          <Button kind="secondary" size="md" iconLeft="download">Export brief</Button>
        </div>
      </div>

      {/* Top KPI strip */}
      <div className={styles.statStrip}>
        <div className={styles.statStripItem}>
          <span className={styles.statStripLabel}>Total P&amp;L</span>
          <span className={[styles.statStripVal, styles.success].join(' ')}>+EUR 113,000</span>
        </div>
        <div className={styles.statStripItem}>
          <span className={styles.statStripLabel}>Margin protected</span>
          <span className={[styles.statStripVal, styles.gold].join(' ')}>EUR 142,000</span>
        </div>
        <div className={styles.statStripItem}>
          <span className={styles.statStripLabel}>Hedge cost</span>
          <span className={[styles.statStripVal, styles.danger].join(' ')}>−EUR 29,000</span>
        </div>
        <div className={styles.statStripItem}>
          <span className={styles.statStripLabel}>VaR₉₅</span>
          <span className={styles.statStripVal}>EUR 1.247M</span>
        </div>
        <div className={styles.statStripItem}>
          <span className={styles.statStripLabel}>Coverage</span>
          <span className={styles.statStripVal}>63%</span>
        </div>
      </div>

      {/* Row 1 */}
      <div className={styles.chartGrid}>
        <DivergentBar />
        <Gauge value={63} label="Hedge coverage" />
      </div>

      {/* Row 2 */}
      <div className={styles.chartGrid}>
        <WaterfallChart />
        <Sparklines />
      </div>

      {/* Fan chart — full width */}
      <FanChart />

      {/* P&L breakdown table */}
      <PLTable />
    </div>
  );
}

function PLTable() {
  const rows = [
    { pair: 'EUR/USD', notional: '18,432,000', pnl: '+142,000', cover: '68%', status: 'success' },
    { pair: 'EUR/GBP', notional:  '9,120,500', pnl:  '−38,000', cover: '92%', status: 'danger'  },
    { pair: 'USD/JPY', notional:  '4,260,000', pnl:  '−91,000', cover: '12%', status: 'danger'  },
    { pair: 'Net hedging gain', notional: '', pnl: '+100,000', cover: '', status: 'success' },
  ];

  return (
    <Card padded={false}>
      <div style={{ padding: 'var(--tc-card-pad, 24px) var(--tc-card-pad, 24px) 16px' }}>
        <Eyebrow>P&amp;L by pair</Eyebrow>
        <h3 style={{ margin: '4px 0 0', fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-bold)', color: 'var(--snh-navy)' }}>
          Hedging attribution
        </h3>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ borderTop: '1px solid var(--border-1)', borderBottom: '1px solid var(--border-1)', background: 'var(--bg-sunken)' }}>
            {['Pair', 'Notional (EUR)', 'P&L (EUR)', 'Cover'].map(h => (
              <th key={h} style={{ padding: '9px 12px', fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700, color: 'var(--fg-3)', textAlign: h !== 'Pair' ? 'right' : 'left', whiteSpace: 'nowrap', letterSpacing: '0.02em' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ borderBottom: i < rows.length - 1 ? '1px solid var(--border-1)' : 'none' }}>
              <td style={{ padding: '11px 12px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--snh-navy)' }}>{r.pair}</td>
              <td style={{ padding: '11px 12px', fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', textAlign: 'right', color: 'var(--fg-1)' }}>{r.notional}</td>
              <td style={{ padding: '11px 12px', fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', textAlign: 'right', color: r.status === 'success' ? 'var(--snh-success)' : 'var(--snh-danger)', fontWeight: 700 }}>{r.pnl}</td>
              <td style={{ padding: '11px 12px', fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums', textAlign: 'right', color: 'var(--fg-2)' }}>{r.cover}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
