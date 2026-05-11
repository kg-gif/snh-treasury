import { useState } from 'react';
import Button from '../components/primitives/Button';
import Card from '../components/primitives/Card';
import Eyebrow from '../components/primitives/Eyebrow';
import Pill from '../components/primitives/Pill';
import Stat from '../components/primitives/Stat';
import Icon from '../components/primitives/Icon';
import HedgeDrawer from '../components/domain/HedgeDrawer';
import CoverageTiles from '../components/charts/CoverageTiles';
import MaturityTimeline from '../components/charts/MaturityTimeline';
import styles from './Screen.module.css';
import hedgeStyles from './Hedging.module.css';

const hedges = [
  {
    id: 1,
    pair: 'EUR/USD',
    type: 'Forward',
    notional: '18,432,000',
    rate: '1.0847',
    maturity: '6 Aug 2026',
    cover: 68,
    status: 'Active',
    statusTone: 'success',
    priority: 'HIGH PRIORITY',
    priorityTone: 'danger',
    ref: 'FWD-EURUSD-2026Q3',
  },
  {
    id: 2,
    pair: 'EUR/GBP',
    type: 'Forward',
    notional: '9,120,500',
    rate: '0.8521',
    maturity: '14 Jul 2026',
    cover: 92,
    status: 'Confirmed',
    statusTone: 'success',
    priority: 'LOW PRIORITY',
    priorityTone: 'slate',
    ref: 'FWD-EURGBP-2026Q3',
  },
  {
    id: 3,
    pair: 'USD/JPY',
    type: 'Forward (Partial)',
    notional: '4,260,000',
    rate: '149.72',
    maturity: '28 Jul 2026',
    cover: 12,
    status: 'Breach',
    statusTone: 'danger',
    priority: 'HIGH PRIORITY',
    priorityTone: 'danger',
    ref: 'FWD-USDJPY-2026Q3',
  },
];

export default function Hedging() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('portfolio');

  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div>
          <p className={styles.context}>Northwind Industries · hedge portfolio · 7 May 2026</p>
          <h1 className={styles.pageTitle}>Hedge portfolio</h1>
        </div>
        <div className={styles.headerActions}>
          <Button kind="secondary" size="md" iconLeft="download">Export schedule</Button>
          <Button kind="primary" size="md" iconLeft="plus" onClick={() => setDrawerOpen(true)}>New hedge</Button>
        </div>
      </div>

      {/* Stat strip */}
      <div className={styles.statStrip}>
        <div className={styles.statStripItem}>
          <span className={styles.statStripLabel}>Total hedged</span>
          <span className={[styles.statStripVal, styles.gold].join(' ')}>EUR 27.7M</span>
        </div>
        <div className={styles.statStripItem}>
          <span className={styles.statStripLabel}>Coverage</span>
          <span className={styles.statStripVal}>63%</span>
        </div>
        <div className={styles.statStripItem}>
          <span className={styles.statStripLabel}>Active forwards</span>
          <span className={styles.statStripVal}>3</span>
        </div>
        <div className={styles.statStripItem}>
          <span className={styles.statStripLabel}>Next maturity</span>
          <span className={styles.statStripVal}>14 Jul 2026</span>
        </div>
        <div className={styles.statStripItem}>
          <span className={styles.statStripLabel}>P&amp;L protection</span>
          <span className={[styles.statStripVal, styles.success].join(' ')}>+EUR 142k</span>
        </div>
      </div>

      {/* Tabs */}
      <div className={hedgeStyles.tabRow}>
        {['portfolio', 'recommendations', 'coverage'].map(tab => (
          <button
            key={tab}
            className={[hedgeStyles.tab, activeTab === tab && hedgeStyles.tabActive].filter(Boolean).join(' ')}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'portfolio' && (
        <div className={styles.fullWidth}>
          {hedges.map(h => (
            <HedgeRow key={h.id} hedge={h} onOpen={() => setDrawerOpen(true)} />
          ))}
        </div>
      )}

      {activeTab === 'recommendations' && (
        <div className={styles.fullWidth}>
          <RecommendationCard onExecute={() => setDrawerOpen(true)} />
        </div>
      )}

      {activeTab === 'coverage' && (
        <div className={styles.chartGrid}>
          <CoverageTiles />
          <MaturityTimeline />
        </div>
      )}

      <HedgeDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onConfirm={() => setDrawerOpen(false)} />
    </div>
  );
}

function HedgeRow({ hedge, onOpen }) {
  return (
    <Card padded={false} className={hedgeStyles.hedgeCard}>
      <div className={hedgeStyles.hedgeHeader}>
        <div className={hedgeStyles.hedgeLeft}>
          <Eyebrow color={hedge.priorityTone === 'danger' ? 'danger' : 'slate'}>{hedge.priority}</Eyebrow>
          <div className={hedgeStyles.hedgeTitle}>
            <span className={hedgeStyles.hedgePair}>{hedge.pair}</span>
            <span className={hedgeStyles.hedgeType}>{hedge.type}</span>
          </div>
        </div>
        <div className={hedgeStyles.hedgeRight}>
          <Pill tone={hedge.statusTone}>{hedge.status}</Pill>
          <Button kind="tertiary" size="sm" iconRight="chevron-right" onClick={onOpen}>Details</Button>
        </div>
      </div>

      <div className={hedgeStyles.hedgeStats}>
        <Stat label="Notional (EUR)" value={hedge.notional} valueMono />
        <Stat label="Rate" value={hedge.rate} valueMono />
        <Stat label="Maturity" value={hedge.maturity} valueMono />
        <Stat label="Cover" value={`${hedge.cover}%`} valueMono
          valueColor={hedge.cover < 25 ? 'var(--snh-danger)' : hedge.cover < 70 ? 'var(--snh-warning)' : 'var(--snh-success)'} />
        <Stat label="Reference" value={hedge.ref} valueMono />
      </div>
    </Card>
  );
}

function RecommendationCard({ onExecute }) {
  return (
    <Card className={hedgeStyles.recCard}>
      <div className={hedgeStyles.recHeader}>
        <div>
          <Eyebrow color="warning">USD/JPY · ACTION REQUIRED</Eyebrow>
          <h3 className={hedgeStyles.recTitle}>Increase USD/JPY cover from 12% to at least 25%</h3>
        </div>
        <Pill tone="danger" dot>At risk</Pill>
      </div>
      <p className={hedgeStyles.recBody}>
        The USD/JPY position is below the 25% floor defined in your risk framework. Unhedged tail risk on this pair is EUR 3,749,000. We recommend adding a partial forward of EUR 2,000,000 notional to bring cover to 59%.
      </p>
      <div className={hedgeStyles.recStats}>
        <Stat label="Current cover" value="12%" valueColor="var(--snh-danger)" valueMono />
        <Stat label="Target cover" value="25%+" valueMono />
        <Stat label="Recommended notional" value="EUR 2,000,000" valueMono />
        <Stat label="Tail risk reduction" value="EUR 1,650,000" valueMono valueColor="var(--snh-success)" />
      </div>
      <div className={hedgeStyles.recActions}>
        <Button kind="accent" iconLeft="shield" onClick={onExecute}>Execute recommended hedge</Button>
        <Button kind="secondary">Adjust parameters</Button>
        <Button kind="tertiary">Dismiss</Button>
      </div>
    </Card>
  );
}
