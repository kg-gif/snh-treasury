import Icon from '../primitives/Icon';
import styles from './Topbar.module.css';

const breadcrumbs = {
  dashboard:       ['Console', 'Exposure', 'Overview'],
  hedging:         ['Console', 'Hedges', 'Portfolio'],
  execution:       ['Console', 'Execution'],
  counterparties:  ['Console', 'Counterparties'],
  documents:       ['Console', 'Documents'],
  reports:         ['Console', 'Reports', 'P&L'],
};

export default function Topbar({ activeScreen, density, onDensityChange, mode, onModeChange }) {
  const crumbs = breadcrumbs[activeScreen] || ['Console'];

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <nav className={styles.breadcrumb}>
          {crumbs.map((c, i) => (
            <span key={i} className={styles.crumbGroup}>
              {i > 0 && <Icon name="chevron-right" size={14} color="var(--snh-slate)" />}
              <span className={[styles.crumb, i === crumbs.length - 1 && styles.crumbActive].filter(Boolean).join(' ')}>{c}</span>
            </span>
          ))}
        </nav>
      </div>

      <div className={styles.right}>
        <div className={styles.searchBox}>
          <Icon name="search" size={14} color="var(--snh-slate)" />
          <input className={styles.searchInput} placeholder="Search exposures, counterparties…" />
        </div>

        <div className={styles.controls}>
          <select
            className={styles.select}
            value={density}
            onChange={e => onDensityChange(e.target.value)}
            title="Display density"
          >
            <option value="density-compact">Compact</option>
            <option value="">Regular</option>
            <option value="density-generous">Generous</option>
          </select>

          <select
            className={styles.select}
            value={mode}
            onChange={e => onModeChange(e.target.value)}
            title="Colour mode"
          >
            <option value="">Operator</option>
            <option value="mode-vault">Vault</option>
            <option value="mode-atelier">Atelier</option>
          </select>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.date}>7 May 2026</span>
          <div className={styles.avatar}>EH</div>
        </div>
      </div>
    </header>
  );
}
