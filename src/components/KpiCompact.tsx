// Figma: "KPI Compact" (154:336) in file Ah0GNHKU7tNXkfRbK0AgeR, variants Trend=Up / Trend=Down.
// The same content as KPI Card on one line, for strips above full-height content.
import trendDown from '../assets/icons/trend-down.svg'
import trendUp from '../assets/icons/trend-up.svg'
import type { KpiCardProps } from './KpiCard'

export function KpiCompact({ label, value, icon, trend, delta, period = 'vs last month' }: KpiCardProps) {
  return (
    // Fixed 60px tall in Figma, content centred.
    <article className="flex h-[60px] min-w-0 flex-1 items-center gap-[var(--space-300)] px-[var(--space-500)]">
      <img src={icon} alt="" width={20} height={20} />
      <div className="flex min-w-0 flex-1 flex-col">
        <h2 className="type-caption-regular text-[color:var(--color-fg-secondary)]">{label}</h2>
        <p className="flex items-baseline gap-[var(--space-200)] whitespace-nowrap">
          <span className="type-heading-h3">{value}</span>
          <span className="flex items-center gap-[var(--space-50)] self-center">
            <img src={trend === 'up' ? trendUp : trendDown} alt="" width={14} height={14} />
            <span
              className={`type-label-small ${trend === 'up' ? 'text-[color:var(--color-fg-success)]' : 'text-[color:var(--color-fg-danger)]'}`}
            >
              {delta}
            </span>
            <span className="type-caption-regular text-[color:var(--color-fg-secondary)]">{period}</span>
          </span>
        </p>
      </div>
    </article>
  )
}
