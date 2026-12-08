// Figma: "Station Marker" (146:311, State=Default / Cheapest / Selected) and
// "Vehicle Marker" (154:362, State=Default / Low fuel / Selected) in file Ah0GNHKU7tNXkfRbK0AgeR.
// Both are positioned by their parent: a station by the tip of its tail, a vehicle by its centre.
import batteryOnAccent from '../assets/icons/battery-charge-16-on-accent.svg'
import battery from '../assets/icons/battery-charge-16.svg'
import fuelOnAccent from '../assets/icons/fuel-16-on-accent.svg'
import fuel from '../assets/icons/fuel-16.svg'
import vehicleAccent from '../assets/icons/vehicle-accent.svg'
import vehicleDanger from '../assets/icons/vehicle-danger.svg'
import vehicleOnAccent from '../assets/icons/vehicle-on-accent.svg'

// The marker shadows have no Figma variable.
const markerShadow = 'shadow-[0_2px_6px_0_rgba(15,23,41,0.12)]'

const stationStates = {
  default: {
    pill: 'bg-[var(--color-bg-default)] text-[color:var(--color-fg-primary)] shadow-[inset_0_0_0_1px_var(--color-border-default)]',
    tail: 'bg-[var(--color-bg-default)]',
  },
  cheapest: {
    pill: 'bg-[var(--color-bg-success-subtle)] text-[color:var(--color-fg-success)] shadow-[inset_0_0_0_1px_var(--color-fg-success)]',
    tail: 'bg-[var(--color-fg-success)]',
  },
  selected: {
    pill: 'bg-[var(--color-bg-accent)] text-[color:var(--color-fg-on-accent)]',
    tail: 'bg-[var(--color-bg-accent)]',
  },
}

export type StationState = keyof typeof stationStates

export function StationMarker({
  price,
  state,
  electric = false,
  label,
  onClick,
}: {
  price: string
  state: StationState
  /** Shows the battery icon instead of the pump, for EV charging prices. */
  electric?: boolean
  /** Accessible name: the marker itself only shows the price. */
  label: string
  onClick: () => void
}) {
  const s = stationStates[state]
  const onAccent = state === 'selected'
  const icon = electric ? (onAccent ? batteryOnAccent : battery) : onAccent ? fuelOnAccent : fuel
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={onAccent}
      onClick={onClick}
      className="flex -translate-x-1/2 -translate-y-full cursor-pointer flex-col items-center"
    >
      <span
        className={`type-label-small flex items-center gap-[var(--space-100)] rounded-[var(--radius-full)] px-[var(--space-200)] py-[var(--space-100)] ${markerShadow} ${s.pill}`}
      >
        <img src={icon} alt="" width={16} height={16} />
        {price}
      </span>
      <span className={`-mt-px h-[6px] w-[10px] [clip-path:polygon(0_0,100%_0,50%_100%)] ${s.tail}`} />
    </button>
  )
}

const vehicleStates = {
  default: { badge: 'bg-[var(--color-bg-default)] border-[var(--color-fg-accent)]', icon: vehicleAccent },
  low: { badge: 'bg-[var(--color-bg-danger-subtle)] border-[var(--color-fg-danger)]', icon: vehicleDanger },
  selected: { badge: 'bg-[var(--color-bg-accent)] border-[var(--color-bg-accent)]', icon: vehicleOnAccent },
}

export type VehicleState = keyof typeof vehicleStates

export function VehicleMarker({
  state,
  label,
  onClick,
}: {
  state: VehicleState
  label: string
  onClick: () => void
}) {
  const s = vehicleStates[state]
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={state === 'selected'}
      title={label}
      onClick={onClick}
      className={`relative flex size-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[var(--radius-full)] border-2 ${markerShadow} ${s.badge}`}
    >
      <img src={s.icon} alt="" width={20} height={20} />
      {state === 'low' && (
        // Figma "Alert dot": 10px with a 2px outside stroke.
        <span className="absolute -top-[3px] -right-[3px] size-[14px] rounded-[var(--radius-full)] border-2 border-[var(--color-bg-default)] bg-[var(--color-fg-danger)]" />
      )}
    </button>
  )
}
