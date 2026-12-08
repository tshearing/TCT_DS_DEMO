// Figma: "Fleet Fuel Row" (146:349) in file Ah0GNHKU7tNXkfRbK0AgeR, variants Level=High / Medium / Low.
// Level: High ≥ 50%, Medium 25–49%, Low < 25%.
import battery from '../assets/icons/battery-charge-16.svg'
import fuel from '../assets/icons/fuel-16.svg'

export type FleetFuelRowProps = {
  model: string
  plate: string
  driver: string
  /** Fuel or battery level, 0–100. */
  level: number
  /** Remaining range in km. */
  range: number
  electric: boolean
  selected?: boolean
  onSelect?: () => void
}

function levelColors(level: number) {
  if (level < 25) return { bar: 'bg-[var(--color-fg-danger)]', text: 'text-[color:var(--color-fg-danger)]' }
  if (level < 50) return { bar: 'bg-[var(--color-fg-warning)]', text: '' }
  return { bar: 'bg-[var(--color-fg-success)]', text: '' }
}

export function FleetFuelRow({ model, plate, driver, level, range, electric, selected = false, onSelect }: FleetFuelRowProps) {
  const colors = levelColors(level)
  return (
    // Fixed 60px in Figma, divider included, content centred.
    <li className="h-[60px] border-b-[length:var(--border-width-100)] border-[var(--color-border-default)] last:border-b-0">
      <button
        type="button"
        aria-pressed={selected}
        onClick={onSelect}
        className={`flex h-full w-full cursor-pointer items-center gap-[var(--space-300)] px-[var(--space-500)] text-left ${
          selected ? 'bg-[var(--color-bg-accent-subtle)]' : 'bg-[var(--color-bg-default)]'
        }`}
      >
        <span className="flex min-w-0 flex-1 flex-col gap-[var(--space-50)]">
          <span className="type-body-semibold truncate">{model}</span>
          <span className="type-caption-regular truncate text-[color:var(--color-fg-secondary)]">
            {plate} · {driver}
          </span>
        </span>
        <span className="flex w-[112px] shrink-0 flex-col gap-[var(--space-100)]">
          <span className="flex items-center justify-between">
            <span className="flex items-center gap-[var(--space-100)]">
              <img src={electric ? battery : fuel} alt={electric ? 'Battery' : 'Fuel'} width={16} height={16} />
              <span className={`type-label-medium ${colors.text}`}>{level}%</span>
            </span>
            <span className="type-caption-regular text-[color:var(--color-fg-secondary)]">≈ {range} km</span>
          </span>
          <span
            role="meter"
            aria-label={`${electric ? 'Battery' : 'Fuel'} level`}
            aria-valuenow={level}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-[6px] overflow-hidden rounded-[var(--radius-full)] bg-[var(--color-bg-muted)]"
          >
            <span className={`block h-full rounded-[var(--radius-full)] ${colors.bar}`} style={{ width: `${level}%` }} />
          </span>
        </span>
      </button>
    </li>
  )
}
