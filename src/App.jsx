import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import Dashboard from './screens/Dashboard';
import Hedging from './screens/Hedging';
import Reports from './screens/Reports';
import styles from './App.module.css';

const SCREENS = {
  dashboard:      Dashboard,
  hedging:        Hedging,
  reports:        Reports,
  execution:      () => <Placeholder title="Execution" />,
  counterparties: () => <Placeholder title="Counterparties" />,
  documents:      () => <Placeholder title="Documents" />,
};

export default function App() {
  const [screen, setScreen] = useState('dashboard');
  const [density, setDensity] = useState('');
  const [mode, setMode] = useState('');

  const ScreenComponent = SCREENS[screen] || Dashboard;

  return (
    <div className={[styles.shell, density, mode].filter(Boolean).join(' ')}>
      <Sidebar activeScreen={screen} onNavigate={setScreen} />
      <div className={styles.main}>
        <Topbar
          activeScreen={screen}
          density={density}
          onDensityChange={setDensity}
          mode={mode}
          onModeChange={setMode}
        />
        <main className={styles.content}>
          <ScreenComponent />
        </main>
      </div>
    </div>
  );
}

function Placeholder({ title }) {
  return (
    <div style={{ padding: 'var(--tc-content-pad, 32px)' }}>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h1)', fontWeight: 700, color: 'var(--snh-navy)', margin: 0 }}>
        {title}
      </p>
      <p style={{ marginTop: 12, color: 'var(--fg-3)', fontSize: 'var(--fs-body-sm)' }}>
        This screen is not yet implemented.
      </p>
    </div>
  );
}
