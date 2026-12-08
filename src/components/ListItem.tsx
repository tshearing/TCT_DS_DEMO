// Figma: "List Item" (3:191), Trailing=Badge / Trailing=Amount
import maintenance from '../assets/icons/maintenance.svg'
import { StatusBadge, type Status } from './StatusBadge'

export type ListItemProps = {
  title: string
  subtitle: string
  /** Leading 20px icon asset. Figma swaps the nested icon instance; maintenance by default. */
  icon?: string
} & ({ status: Status; amount?: never } | { amount: string; status?: never })

export function ListItem({ title, subtitle, icon = maintenance, status, amount }: ListItemProps) {
  return (
    // The Figma "Divider" shows under every item but the last one.
    <li className="group flex flex-col gap-[var(--space-300)]">
      <div className="flex items-center gap-[var(--space-300)]">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-200)] bg-[var(--color-bg-subtle)]">
          <img src={icon} alt="" width={20} height={20} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-50)]">
          <div className="flex items-center gap-[var(--space-300)]">
            <p className="type-body-medium min-w-0 flex-1">{title}</p>
            {status ? <StatusBadge status={status} /> : <p className="type-body-semibold whitespace-nowrap">{amount}</p>}
          </div>
          <p className="type-caption-regular text-[color:var(--color-fg-secondary)]">{subtitle}</p>
        </div>
      </div>
      <div className="h-px bg-[var(--color-border-default)] group-last:hidden" />
    </li>
  )
}
