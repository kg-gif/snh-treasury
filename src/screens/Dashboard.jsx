import { useState } from 'react';
import Button from '../components/primitives/Button';
import ExposureSummary from '../components/domain/ExposureSummary';
import RecommendedHedgeCard from '../components/domain/RecommendedHedgeCard';
import ExposureTable from '../components/domain/ExposureTable';
import AlertCard from '../components/domain/AlertCard';
import CounterpartiesCard from '../components/domain/CounterpartiesCard';
import ActivityCard from '../components/domain/ActivityCard';
import HedgeDrawer from '../components/domain/HedgeDrawer';
import styles from './Screen.module.css';

export default function Dashboard() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [executed, setExecuted] = useState(false);

  function handleExecute() {
    setDrawerOpen(false);
    setExecuted(true);
  }

  return (
    <div className={styles.screen}>
      <div className={styles.pageHeader}>
        <div>
          <p className={styles.context}>Northwind Industries · 90-day forward window · last refresh 09:42 CET</p>
          <h1 className={styles.pageTitle}>FX exposure overview</h1>
        </div>
        <div className={styles.headerActions}>
          <Button kind="secondary" size="md" iconLeft="download">Export brief</Button>
          <Button kind="primary"   size="md" iconLeft="shield" onClick={() => setDrawerOpen(true)}>New hedge</Button>
        </div>
      </div>

      {executed && (
        <div className={styles.toast}>
          <span>EUR/USD hedge logged · DRAFT — PENDING REVIEW</span>
          <button onClick={() => setExecuted(false)} className={styles.toastClose}>
            &#x2715;
          </button>
        </div>
      )}

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          <ExposureSummary />
          <RecommendedHedgeCard onExecute={() => setDrawerOpen(true)} />
          <ExposureTable onSelectPair={() => {}} />
        </div>
        <div className={styles.sideCol}>
          <AlertCard />
          <CounterpartiesCard />
          <ActivityCard />
        </div>
      </div>

      <HedgeDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onConfirm={handleExecute}
      />
    </div>
  );
}
