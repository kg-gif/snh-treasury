import Icon from '../primitives/Icon';
import styles from './Sidebar.module.css';

const navItems = [
  { id: 'dashboard', label: 'Exposure',       icon: 'gauge'       },
  { id: 'hedging',   label: 'Hedges',          icon: 'shield'      },
  { id: 'reports',   label: 'P&L',             icon: 'bar-chart'   },
  { id: 'execution', label: 'Execution',       icon: 'arrow-right' },
  { id: 'counterparties', label: 'Counterparties', icon: 'users'  },
  { id: 'documents', label: 'Documents',       icon: 'file'        },
];

export default function Sidebar({ activeScreen, onNavigate }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoArea}>
        <SvgMonogram />
        <div className={styles.wordmark}>
          <span className={styles.wordmarkText}>+&nbsp;&nbsp;−&nbsp;&nbsp;=</span>
          <span className={styles.tagline}>Protecting margins.</span>
        </div>
      </div>

      <nav className={styles.nav}>
        {navItems.map(item => (
          <button
            key={item.id}
            className={[styles.navItem, activeScreen === item.id && styles.active].filter(Boolean).join(' ')}
            onClick={() => onNavigate(item.id)}
          >
            <Icon name={item.icon} size={18} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className={styles.footer}>
        <span className={styles.badge}>Pre-authorisation · NO</span>
        <p className={styles.footerText}>Sum No How AS</p>
      </div>
    </aside>
  );
}

function SvgMonogram() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="42" height="42" rx="5" stroke="#C9A86C" strokeWidth="1" fill="#1A2744"/>
      <text x="8" y="16" fontFamily="'KaTeX_Typewriter', monospace" fontSize="9" fill="#C9A86C" fontWeight="400">sum +</text>
      <text x="8" y="27" fontFamily="'KaTeX_Typewriter', monospace" fontSize="9" fill="#C9A86C" fontWeight="400">no  −</text>
      <text x="8" y="38" fontFamily="'KaTeX_Typewriter', monospace" fontSize="9" fill="#C9A86C" fontWeight="400">how =</text>
    </svg>
  );
}
