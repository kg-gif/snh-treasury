import { useEffect } from 'react';
import Button from '../primitives/Button';
import Eyebrow from '../primitives/Eyebrow';
import Icon from '../primitives/Icon';
import styles from './HedgeDrawer.module.css';

const fields = [
  { label: 'Counterparty',  value: 'Nordea',              mono: false },
  { label: 'Reference',     value: 'FWD-EURUSD-2026Q3',   mono: true  },
  { label: 'Notional (EUR)',value: '18,432,000',           mono: true  },
  { label: 'Forward rate',  value: '1.0847',               mono: true  },
  { label: 'Maturity',      value: '6 August 2026',        mono: false },
  { label: 'Settlement',    value: 'Gross physical',       mono: false },
];

const checks = [
  'Within 90-day forward window.',
  'Counterparty limit: 62% utilised after execution.',
  'Cover ratio raised to 84%.',
];

export default function HedgeDrawer({ open, onClose, onConfirm }) {
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose?.(); }
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div className={styles.scrim} onClick={onClose} />
      <aside className={styles.drawer}>
        <div className={styles.head}>
          <div>
            <Eyebrow>Execute hedge</Eyebrow>
            <h3 className={styles.title}>EUR/USD · 90-day forward</h3>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close drawer">
            <Icon name="x" size={18} />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.fieldGrid}>
            {fields.map(f => (
              <div key={f.label} className={styles.field}>
                <span className={styles.fieldLabel}>{f.label}</span>
                <span className={[styles.fieldValue, f.mono && styles.mono].filter(Boolean).join(' ')}>{f.value}</span>
              </div>
            ))}
          </div>

          <div className={styles.checkSection}>
            <span className={styles.checkTitle}>Risk framework check</span>
            <div className={styles.checkList}>
              {checks.map((c, i) => (
                <div key={i} className={styles.checkItem}>
                  <Icon name="check-circle" size={16} color="var(--snh-success)" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          <p className={styles.notice}>
            Execution is logged with a draft confirmation flagged <strong>DRAFT — PENDING REVIEW</strong> until counter-signed.
          </p>
        </div>

        <div className={styles.footer}>
          <Button kind="tertiary" onClick={onClose}>Cancel</Button>
          <Button kind="accent" iconLeft="check" onClick={onConfirm}>Approve &amp; execute</Button>
        </div>
      </aside>
    </>
  );
}
