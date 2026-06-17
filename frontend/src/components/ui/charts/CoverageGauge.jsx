// CoverageGauge.jsx — 180° gauge for hedge coverage / utilisation
//
// Brand rules (design system charts spec):
//   - Three coloured zones: danger (0-25%), gold (25-75%), success (75-100%)
//   - Navy needle, 3px filled disc at the value
//   - Big figure at gauge centre in KaTeX_Main 700
//   - Tabular numerals
//
// Sizing — SVG uses viewBox + width="100%" so the gauge fits any column width
// without clipping. Stroke width and padding scale with the viewBox.

import EyebrowLabel from '../EyebrowLabel'

// colour (optional) — when supplied, overrides the active arc and needle colour.
// Used by Counterparties to reflect the live at-risk threshold from RiskSettingsContext.
// Cipher F-03: prop was passed but not consumed.
export default function CoverageGauge({
  value = 68,
  label = 'Hedge coverage',
  caption = 'Across portfolio',
  colour = null,
}) {
  // Internal coordinate system — viewBox handles responsive scaling
  const VB = 240            // viewBox width
  const VBh = 160           // viewBox height (wider than tall, half-circle plus headroom)
  const cx = VB / 2
  const cy = VBh - 30       // baseline of gauge
  const r = 80              // arc radius
  const strokeW = 14
  const pad = strokeW       // extra padding so the arc cannot clip

  // Arc paths for three zones
  const arc = (startPct, endPct) => {
    const start = Math.PI + Math.PI * startPct
    const end = Math.PI + Math.PI * endPct
    const x1 = cx + r * Math.cos(start)
    const y1 = cy + r * Math.sin(start)
    const x2 = cx + r * Math.cos(end)
    const y2 = cy + r * Math.sin(end)
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`
  }

  // Needle position
  const angle = Math.PI + Math.PI * (Math.max(0, Math.min(100, value)) / 100)
  const nx = cx + r * Math.cos(angle)
  const ny = cy + r * Math.sin(angle)

  return (
    <div>
      <EyebrowLabel style={{ marginBottom: '8px' }}>{label}</EyebrowLabel>
      <svg
        viewBox={`0 0 ${VB} ${VBh}`}
        width="100%"
        height="auto"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`${label}: ${value}%`}
        style={{ maxWidth: 260 }}
      >
        {/* Zone arcs */}
        <path d={arc(0, 0.25)}    fill="none" stroke="var(--snh-danger)"  strokeWidth={strokeW} strokeLinecap="butt" />
        <path d={arc(0.25, 0.75)} fill="none" stroke="var(--snh-gold)"    strokeWidth={strokeW} strokeLinecap="butt" />
        <path d={arc(0.75, 1)}    fill="none" stroke="var(--snh-success)" strokeWidth={strokeW} strokeLinecap="butt" />

        {/* Needle — colour prop overrides navy when supplied (e.g. at-risk warning) */}
        <line
          x1={cx}
          y1={cy}
          x2={nx}
          y2={ny}
          stroke={colour || 'var(--snh-navy)'}
          strokeWidth="2"
          strokeLinecap="square"
        />
        {/* Centre disc */}
        <circle cx={cx} cy={cy} r="6" fill={colour || 'var(--snh-navy)'} />
        {/* Needle tip disc */}
        <circle cx={nx} cy={ny} r="5" fill={colour || 'var(--snh-navy)'} />

        {/* Centre figure */}
        <text
          x={cx}
          y={cy - 26}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="34"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fill="var(--snh-navy)"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {value}%
        </text>

        {/* Zone markers — 25 and 75 */}
        <text
          x={cx + (r + strokeW) * Math.cos(Math.PI + Math.PI * 0.25)}
          y={cy + (r + strokeW) * Math.sin(Math.PI + Math.PI * 0.25) - 4}
          textAnchor="middle"
          fontSize="10"
          fill="var(--snh-slate)"
          fontFamily="var(--font-mono)"
        >
          25
        </text>
        <text
          x={cx + (r + strokeW) * Math.cos(Math.PI + Math.PI * 0.75)}
          y={cy + (r + strokeW) * Math.sin(Math.PI + Math.PI * 0.75) - 4}
          textAnchor="middle"
          fontSize="10"
          fill="var(--snh-slate)"
          fontFamily="var(--font-mono)"
        >
          75
        </text>
      </svg>
      <div className="caption" style={{ textAlign: 'center', marginTop: '4px', color: 'var(--fg-2)' }}>{caption}</div>
    </div>
  )
}
