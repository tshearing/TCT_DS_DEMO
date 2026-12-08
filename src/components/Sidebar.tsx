// Figma: "Sidebar" (4:36), "Sidebar Item" (3:106), "Avatar" (3:104)
import dashboardCurrent from '../assets/icons/nav-dashboard-current.svg'
import dashboard from '../assets/icons/nav-dashboard.svg'
import drivers from '../assets/icons/nav-drivers.svg'
import fuelCurrent from '../assets/icons/nav-fuel-current.svg'
import fuel from '../assets/icons/nav-fuel.svg'
import invoices from '../assets/icons/nav-invoices.svg'
import maintenance from '../assets/icons/nav-maintenance.svg'
import settingsCurrent from '../assets/icons/nav-settings-current.svg'
import settings from '../assets/icons/nav-settings.svg'
import vehiclesCurrent from '../assets/icons/nav-vehicles-current.svg'
import vehicles from '../assets/icons/nav-vehicles.svg'

export type Page = 'Dashboard' | 'Vehicles' | 'Fuel' | 'Settings'

type Item = { label: string; icon: string; currentIcon?: string; href?: string }

// Items without an href have no screen in Figma. Icon colors are baked into the
// files, so every page that can be current needs its own export.
const items: Item[] = [
  { label: 'Dashboard', href: '#/', icon: dashboard, currentIcon: dashboardCurrent },
  { label: 'Vehicles', href: '#/vehicles', icon: vehicles, currentIcon: vehiclesCurrent },
  { label: 'Maintenance', icon: maintenance },
  { label: 'Drivers', icon: drivers },
  { label: 'Fuel', href: '#/fuel', icon: fuel, currentIcon: fuelCurrent },
  { label: 'Invoices', icon: invoices },
]

const settingsItem: Item = {
  label: 'Settings',
  href: '#/settings',
  icon: settings,
  currentIcon: settingsCurrent,
}

function SidebarItem({ label, icon, currentIcon, href, current }: Item & { current: Page }) {
  const isCurrent = label === current
  return (
    <a
      href={href}
      aria-current={isCurrent ? 'page' : undefined}
      className={`flex w-full items-center gap-[var(--space-300)] rounded-[var(--radius-200)] px-[var(--space-300)] py-[var(--space-200)] ${
        isCurrent
          ? 'type-body-semibold bg-[var(--color-bg-accent-subtle)] text-[color:var(--color-fg-accent)]'
          : 'type-body-medium text-[color:var(--color-fg-secondary)]'
      }`}
    >
      <img src={isCurrent ? currentIcon : icon} alt="" width={20} height={20} />
      {label}
    </a>
  )
}

export function Avatar({ initials }: { initials: string }) {
  return (
    <span className="type-label-small flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-bg-accent-subtle)] text-[color:var(--color-fg-accent)]">
      {initials}
    </span>
  )
}

export function Sidebar({ current }: { current: Page }) {
  return (
    <aside className="sticky top-0 flex h-screen w-[248px] shrink-0 flex-col gap-[var(--space-800)] overflow-y-auto border-r-[length:var(--border-width-100)] border-[var(--color-border-default)] bg-[var(--color-bg-default)] px-[var(--space-400)] py-[var(--space-600)]">
      <div className="flex items-center gap-[var(--space-300)] pl-[var(--space-200)]">
        <span className="type-heading-h3 flex size-8 items-center justify-center rounded-[var(--radius-200)] bg-[var(--color-bg-accent)] text-[color:var(--color-fg-on-accent)]">
          T
        </span>
        <span className="type-heading-h2">Trajexo</span>
      </div>

      <nav aria-label="Main" className="flex flex-col gap-[var(--space-100)]">
        {items.map((item) => (
          <SidebarItem key={item.label} {...item} current={current} />
        ))}
      </nav>

      <div className="mt-auto">
        <SidebarItem {...settingsItem} current={current} />
      </div>

      <div className="flex items-center gap-[var(--space-300)] border-t-[length:var(--border-width-100)] border-[var(--color-border-default)] pt-[var(--space-400)]">
        <Avatar initials="LM" />
        <div>
          <p className="type-body-semibold">Léa Moreau</p>
          <p className="type-caption-regular text-[color:var(--color-fg-secondary)]">Fleet manager</p>
        </div>
      </div>
    </aside>
  )
}
