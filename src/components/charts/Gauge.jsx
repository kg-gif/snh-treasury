import Card from '../primitives/Card';
import Eyebrow from '../primitives/Eyebrow';
import styles from './Chart.module.css';

const W = 280, CX = 140, CY = 148, R = 100, SW = 18;

function arc(cx, cy, r, startDeg, endDeg) {
  const s = (startDeg - 180) * Math.PI / 180;
  const e = (endDeg - 180) * Math.PI / 180;
  const x1 = cx + r * Math.cos(s);
  const y1 = cy + r * Math.sin(s);
  const x2 = cx + r * Math.cos(e);
  const y2 = cy + r * Math.sin(e);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

function needle(cx, cy, r, deg) {
  const rad = (deg - 180) * Math.PI / 180;
  const tip = { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  return `M ${cx} ${cy} L ${tip.x} ${tip.y}`;
}

export default function Gauge({ value = 63, label = 'Hedge coverage', unit = '%' }) {
  const angleDeg = value * 1.8; // 0→0°, 100→180°

  return (
    <Card className={styles.chartCard}>
      <Eyebrow>Coverage</Eyebrow>
      <h3 className={styles.chartTitle}>{label}</h3>
      <svg width="100%" viewBox={`0 0 ${W} 160`} style={{ display: 'block' }}>
        {/* Zone tracks */}
        <path d={arc(CX, CY, R, 0, 45)}   fill="none" stroke="var(--snh-danger)"  strokeWidth={SW} strokeLinecap="butt" />
        <path d={arc(CX, CY, R, 45, 90)}  fill="none" stroke="var(--snh-warning)" strokeWidth={SW} strokeLinecap="butt" />
        <path d={arc(CX, CY, R, 90, 180)} fill="none" stroke="var(--snh-success)" strokeWidth={SW} strokeLinecap="butt" />

        {/* Needle */}
        <path d={needle(CX, CY, R - SW / 2 - 4, angleDeg)} stroke="var(--snh-navy)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx={CX} cy={CY} r="5" fill="var(--snh-navy)" />

        {/* Center value */}
        <text x={CX} y={CY - 14} textAnchor="middle" fontSize="32" fontWeight="700"
          fill="var(--snh-navy)" fontFamily="var(--font-display)">{value}{unit}</text>
        <text x={CX} y={CY + 6} textAnchor="middle" fontSize="11" fill="var(--snh-slate)" fontFamily="var(--font-body)">of notional hedged</text>

        {/* Zone labels */}
        <text x={40}  y={CY + 26} textAnchor="middle" fontSize="10" fill="var(--snh-danger)"  fontFamily="var(--font-body)">Low</text>
        <text x={CX}  y={CY - R - 8} textAnchor="middle" fontSize="10" fill="var(--snh-success)" fontFamily="var(--font-body)">Strong</text>
        <text x={240} y={CY + 26} textAnchor="middle" fontSize="10" fill="var(--snh-success)" fontFamily="var(--font-body)">High</text>
      </svg>
    </Card>
  );
}
