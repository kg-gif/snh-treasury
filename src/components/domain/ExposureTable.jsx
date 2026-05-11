import { useState } from 'react';
import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import Pill from '../primitives/Pill';
import Button from '../primitives/Button';
import Icon from '../primitives/Icon';
import styles from './ExposureTable.module.css';

const rows = [
  { pair: 'EUR/USD', notional: '18,432,000', delta: '+0.42%', deltaUp: true,  cover: 68,  maturity: '6 Aug 2026',  status: 'Elevated', tone: 'warning' },
  { pair: 'EUR/GBP', notional:  '9,120,500', delta: '−0.18%', deltaUp: false, cover: 92,  maturity: '14 Jul 2026', status: 'On track', tone: 'success' },
  { pair: 'USD/JPY', notional:  '4,260,000', delta: '+0.61%', deltaUp: true,  cover: 12,  maturity: '28 Jul 2026', status: 'Breach',   tone: 'danger'  },
];

export default function ExposureTable({ onSelectPair }) {
  const [selected, setSelected] = useState(null);

  function handleRow(pair) {
    setSelected(pair);
    onSelectPair?.(pair);
  }

  return (
    <Card padded={false}>
      <div className={styles.header}>
        <div>
          <Eyebrow>Exposure by pair</Eyebrow>
          <h3 className={styles.title}>Open positions</h3>
        </div>
        <Button kind="tertiary" size="sm" iconRight="chevron-right">View all</Button>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Pair</th>
            <th className={styles.right}>Notional (EUR)</th>
            <th className={styles.right}>Δ 24h</th>
            <th className={styles.right}>Cover</th>
            <th>Maturity</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr
              key={row.pair}
              className={[styles.row, selected === row.pair && styles.selected].filter(Boolean).join(' ')}
              onClick={() => handleRow(row.pair)}
            >
              <td className={styles.pair}>{row.pair}</td>
              <td className={[styles.right, styles.mono].join(' ')}>{row.notional}</td>
              <td className={[styles.right, styles.mono, row.deltaUp ? styles.up : styles.down].join(' ')}>{row.delta}</td>
              <td className={styles.right}>
                <div className={styles.coverCell}>
                  <div className={styles.coverBar}>
                    <div className={styles.coverFill} style={{ width: `${row.cover}%`, background: row.tone === 'danger' ? 'var(--snh-danger)' : row.tone === 'warning' ? 'var(--snh-gold)' : 'var(--snh-success)' }} />
                  </div>
                  <span className={styles.mono}>{row.cover}%</span>
                </div>
              </td>
              <td className={styles.mono}>{row.maturity}</td>
              <td><Pill tone={row.tone}>{row.status}</Pill></td>
              <td className={styles.chevron}><Icon name="chevron-right" size={14} color="var(--fg-3)" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
