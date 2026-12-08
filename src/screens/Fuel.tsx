// Figma: "05 · Fuel" (145:1053) and "05 · Fuel · Fleet collapsed" in file Ah0GNHKU7tNXkfRbK0AgeR.
// Static data. Marker and overlay positions are the frame's, in px from the map's top-left,
// for the 1192 × 698 map the frame draws at 1440px.
import { useState } from 'react'
import chevronRight from '../assets/icons/chevron-right.svg'
import close from '../assets/icons/close-20.svg'
import fuelIcon from '../assets/icons/kpi-fuel.svg'
import location from '../assets/icons/location.svg'
import minus from '../assets/icons/minus.svg'
import invoiceIcon from '../assets/icons/nav-invoices.svg'
import plusPrimary from '../assets/icons/plus-primary.svg'
import plus from '../assets/icons/plus-secondary.svg'
import vehicleIcon from '../assets/icons/vehicle.svg'
import mapArt from '../assets/map-lyon-fuel.svg'
import { Button } from '../components/Button'
import { FilterChip } from '../components/FilterChip'
import { FleetFuelRow } from '../components/FleetFuelRow'
import { KpiCompact } from '../components/KpiCompact'
import { ListItem } from '../components/ListItem'
import { StationMarker, VehicleMarker, type StationState, type VehicleState } from '../components/MapMarkers'
import { PageHeader } from '../components/PageHeader'

type FuelType = 'diesel' | 'petrol' | 'ev'

type Station = {
  name: string
  address: string
  /** Tip of the marker's tail. */
  x: number
  y: number
  diesel: number
  petrol: number
  adblue: number
  /** CHF per kWh, for stations with chargers. */
  ev?: number
}

const stations: Station[] = [
  { name: 'Esso Berthelot', address: '120 avenue Berthelot', x: 330, y: 170, diesel: 1.86, petrol: 1.94, adblue: 0.92 },
  { name: 'BP Jean Macé', address: '3 place Jean Macé', x: 560, y: 120, diesel: 1.89, petrol: 1.97, adblue: 0.95, ev: 0.49 },
  { name: 'Shell Monplaisir', address: '48 avenue des Frères Lumière', x: 730, y: 265, diesel: 1.92, petrol: 1.99, adblue: 0.96 },
  { name: 'Intermarché Gerland', address: '15 rue de Gerland', x: 610, y: 440, diesel: 1.79, petrol: 1.87, adblue: 0.85, ev: 0.39 },
  { name: 'TotalEnergies Gerland', address: '62 avenue Jean Jaurès', x: 440, y: 410, diesel: 1.84, petrol: 1.92, adblue: 0.89 },
  { name: 'Avia Saint-Fons', address: '9 boulevard Yves Farge', x: 700, y: 570, diesel: 1.88, petrol: 1.95, adblue: 0.9 },
  { name: 'Carrefour Market Gerland', address: '210 avenue Jean Jaurès', x: 520, y: 300, diesel: 1.85, petrol: 1.9, adblue: 0.88, ev: 0.42 },
  { name: 'Total Access États-Unis', address: '75 boulevard des États-Unis', x: 760, y: 470, diesel: 1.91, petrol: 1.98, adblue: 0.93 },
]

type Vehicle = {
  model: string
  plate: string
  driver: string
  level: number
  range: number
  electric: boolean
  /** Centre of the map marker. Vehicles at other sites are not on this map. */
  position?: { x: number; y: number }
}

// Lowest level first, as the panel says.
const vehicles: Vehicle[] = [
  { model: 'Iveco Daily 35S', plate: 'FR-233-MN', driver: 'Marc Rochat', level: 15, range: 95, electric: false, position: { x: 520, y: 570 } },
  { model: 'Renault Master L3H2', plate: 'GE-517-ZA', driver: 'Lucas Perrin', level: 22, range: 160, electric: false, position: { x: 690, y: 360 } },
  { model: 'Toyota Proace City', plate: 'VS-071-AB', driver: 'Unassigned', level: 33, range: 250, electric: false, position: { x: 620, y: 190 } },
  { model: 'Citroën Berlingo', plate: 'GE-905-LP', driver: 'Sarah Vuilleumier', level: 45, range: 360, electric: false, position: { x: 250, y: 245 } },
  { model: 'Renault Kangoo E-Tech', plate: 'VD-640-HC', driver: 'Inès Favre', level: 57, range: 170, electric: true },
  { model: 'Renault Master L2H2', plate: 'GE-482-KT', driver: 'Camille Bertin', level: 68, range: 540, electric: false, position: { x: 440, y: 335 } },
  { model: 'Peugeot e-Expert', plate: 'VD-118-RS', driver: 'Yanis Haddad', level: 81, range: 230, electric: true },
  { model: 'Ford Transit Custom', plate: 'NE-302-GT', driver: 'Thomas Girard', level: 90, range: 780, electric: false },
]

const fuelTypes: { id: FuelType; label: string }[] = [
  { id: 'diesel', label: 'Diesel' },
  { id: 'petrol', label: 'Petrol 95' },
  { id: 'ev', label: 'EV charging' },
]

const fleetFilters = {
  all: { label: 'All', test: () => true },
  low: { label: 'Low fuel', test: (v: Vehicle) => v.level < 25 },
  electric: { label: 'Electric', test: (v: Vehicle) => v.electric },
}
type FleetFilter = keyof typeof fleetFilters

const price = (s: Station, type: FuelType) => (type === 'ev' ? s.ev : s[type])
const chf = (n: number) => n.toFixed(2)

// The map's centre at 1440px, which zoom scales around.
const center = { x: 596, y: 349 }
const zoomSteps = [0.75, 1, 1.25, 1.5, 2]
// ponytail: a flat scale for the schematic map; distances are not real. 16 m per px puts
// TotalEnergies Gerland 1.2 km from GE-482-KT, as in the frame.
const metresPerPx = 16

const overlay =
  'absolute rounded-[var(--radius-300)] border-[length:var(--border-width-100)] border-[var(--color-border-default)] bg-[var(--color-bg-default)] shadow-[0_4px_12px_0_rgba(15,23,41,0.10)]'
const caption = 'type-caption-regular text-[color:var(--color-fg-secondary)]'
const iconButton = 'flex size-9 cursor-pointer items-center justify-center'

function distance(station: Station, vehicle?: Vehicle) {
  if (!vehicle?.position) return null
  const km = (Math.hypot(station.x - vehicle.position.x, station.y - vehicle.position.y) * metresPerPx) / 1000
  // ponytail: about 18 km/h in town.
  return `${km.toFixed(1)} km · ${Math.max(1, Math.round(km * 3.3))} min from ${vehicle.plate}`
}

export function Fuel() {
  const [fuelType, setFuelType] = useState<FuelType>('diesel')
  const [selectedStation, setSelectedStation] = useState<string | null>('TotalEnergies Gerland')
  const [selectedPlate, setSelectedPlate] = useState('GE-482-KT')
  const [fleetOpen, setFleetOpen] = useState(true)
  const [fleetFilter, setFleetFilter] = useState<FleetFilter>('all')
  const [zoom, setZoom] = useState(1)

  const shown = stations.filter((s) => price(s, fuelType) !== undefined)
  const cheapest = Math.min(...shown.map((s) => price(s, fuelType)!))
  const station = shown.find((s) => s.name === selectedStation)
  const selectedVehicle = vehicles.find((v) => v.plate === selectedPlate)
  const lowCount = vehicles.filter(fleetFilters.low.test).length
  const at = (x: number, y: number) => ({
    left: center.x + (x - center.x) * zoom,
    top: center.y + (y - center.y) * zoom,
  })
  const zoomIndex = zoomSteps.indexOf(zoom)
  // The zoom controls sit 32px left of the fleet panel, or of the collapsed tab.
  const controlsRight = fleetOpen ? 32 + 340 + 32 : 32 + 226 + 32

  return (
    <>
      <div className="flex flex-col gap-[var(--space-600)] px-[var(--space-800)]">
        <PageHeader
          title="Fuel"
          subtitle={`${stations.length} stations within 5 km of Lyon Gerland site · Prices updated 12 min ago`}
        >
          <Button variant="secondary" icon={location}>
            Lyon Gerland site
          </Button>
          <Button icon={plusPrimary}>Plan refuel stop</Button>
        </PageHeader>

        <section aria-label="Key figures" className="card flex overflow-hidden">
          {[
            { label: 'Average fleet fuel level', icon: fuelIcon, value: '47%', delta: '-6 pts', period: 'since yesterday', trend: 'down' as const },
            { label: 'Vehicles below 25%', icon: vehicleIcon, value: `${lowCount} of ${vehicles.length}`, delta: '+1', period: 'since yesterday', trend: 'up' as const },
            { label: 'Cheapest diesel nearby', icon: location, value: `CHF ${chf(Math.min(...stations.map((s) => s.diesel)))}/L`, delta: '-0.03', period: 'this week', trend: 'down' as const },
            { label: 'Fuel spend this month', icon: invoiceIcon, value: 'CHF 8,940', delta: '-4.2%', period: 'vs Nov', trend: 'down' as const },
          ].map((kpi, i) => (
            <div key={kpi.label} className={`flex min-w-0 flex-1 ${i > 0 ? 'border-l-[length:var(--border-width-100)] border-[var(--color-border-default)]' : ''}`}>
              <KpiCompact {...kpi} />
            </div>
          ))}
        </section>
      </div>

      <section
        aria-label="Fuel stations map"
        className="relative min-h-[560px] flex-1 overflow-hidden border-t-[length:var(--border-width-100)] border-[var(--color-border-default)]"
      >
        <img
          src={mapArt}
          alt=""
          className="absolute top-0 left-0 h-[698px] w-[1192px] max-w-none origin-[596px_349px] transition-transform"
          style={{ transform: `scale(${zoom})` }}
        />

        {shown.map((s) => {
          const p = price(s, fuelType)!
          const state: StationState = s.name === selectedStation ? 'selected' : p === cheapest ? 'cheapest' : 'default'
          return (
            <div key={s.name} className="absolute" style={at(s.x, s.y)}>
              <StationMarker
                price={chf(p)}
                state={state}
                electric={fuelType === 'ev'}
                label={`${s.name}, CHF ${chf(p)} per ${fuelType === 'ev' ? 'kWh' : 'litre'}`}
                onClick={() => setSelectedStation(s.name)}
              />
            </div>
          )
        })}

        {vehicles.map(({ plate, level, position }) => {
          if (!position) return null
          const state: VehicleState = plate === selectedPlate ? 'selected' : level < 25 ? 'low' : 'default'
          return (
            <div key={plate} className="absolute" style={at(position.x, position.y)}>
              <VehicleMarker state={state} label={`${plate} · ${level}%`} onClick={() => setSelectedPlate(plate)} />
            </div>
          )
        })}

        <div role="group" aria-label="Fuel type" className={`${overlay} top-[var(--space-400)] left-[var(--space-800)] flex gap-[var(--space-100)] p-[var(--space-100)]`}>
          {fuelTypes.map(({ id, label }) => (
            <FilterChip
              key={id}
              label={label}
              count={String(stations.filter((s) => price(s, id) !== undefined).length)}
              selected={fuelType === id}
              onClick={() => setFuelType(id)}
            />
          ))}
        </div>

        <div className="absolute top-[var(--space-400)] flex gap-[var(--space-200)]" style={{ right: controlsRight }}>
          <div className="relative flex overflow-hidden rounded-[var(--radius-300)] border-[length:var(--border-width-100)] border-[var(--color-border-default)] bg-[var(--color-bg-default)] shadow-[0_4px_12px_0_rgba(15,23,41,0.10)]">
            <button type="button" aria-label="Zoom in" disabled={zoomIndex === zoomSteps.length - 1} onClick={() => setZoom(zoomSteps[zoomIndex + 1])} className={`${iconButton} disabled:opacity-40`}>
              <img src={plus} alt="" width={20} height={20} />
            </button>
            <span className="w-px bg-[var(--color-border-default)]" />
            <button type="button" aria-label="Zoom out" disabled={zoomIndex === 0} onClick={() => setZoom(zoomSteps[zoomIndex - 1])} className={`${iconButton} disabled:opacity-40`}>
              <img src={minus} alt="" width={20} height={20} />
            </button>
          </div>
          <button
            type="button"
            aria-label="Recenter map"
            onClick={() => setZoom(1)}
            className={`${iconButton} rounded-[var(--radius-300)] border-[length:var(--border-width-100)] border-[var(--color-border-default)] bg-[var(--color-bg-default)] shadow-[0_4px_12px_0_rgba(15,23,41,0.10)] size-[38px]`}
          >
            <img src={location} alt="" width={20} height={20} />
          </button>
        </div>

        <ul
          aria-label="Legend"
          className={`${overlay} right-[var(--space-800)] bottom-[var(--space-400)] flex items-center gap-[var(--space-400)] px-[var(--space-300)] py-[var(--space-200)]`}
        >
          {[
            ['Cheapest', 'size-2 bg-[var(--color-fg-success)]'],
            ['Selected', 'h-2 w-3 bg-[var(--color-bg-accent)]'],
            ['Vehicle', 'size-2 bg-[var(--color-bg-accent)]'],
            ['Low fuel', 'size-2 bg-[var(--color-fg-danger)]'],
          ].map(([label, dot]) => (
            <li key={label} className="flex items-center gap-[var(--space-100)]">
              <span className={`rounded-[var(--radius-full)] ${dot}`} />
              <span className={caption}>{label}</span>
            </li>
          ))}
        </ul>

        {station && (
          <aside
            aria-label="Station details"
            className={`${overlay} bottom-[var(--space-400)] left-[var(--space-800)] flex w-[300px] flex-col gap-[var(--space-400)] p-[var(--space-500)]`}
          >
            <div className="flex flex-col gap-[var(--space-50)]">
              <div className="flex items-center gap-[var(--space-200)]">
                <h2 className="type-body-semibold flex-1">{station.name}</h2>
                <button
                  type="button"
                  aria-label="Close station details"
                  onClick={() => setSelectedStation(null)}
                  className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-200)]"
                >
                  <img src={close} alt="" width={20} height={20} />
                </button>
              </div>
              <p className={caption}>{[station.address, distance(station, selectedVehicle)].filter(Boolean).join(' · ')}</p>
            </div>
            <ul className="flex flex-col gap-[var(--space-400)]">
              <ListItem icon={fuelIcon} title="Diesel" subtitle="Per litre · updated 12 min ago" amount={`CHF ${chf(station.diesel)}`} />
              <ListItem icon={fuelIcon} title="Petrol 95" subtitle="Per litre · updated 12 min ago" amount={`CHF ${chf(station.petrol)}`} />
              {station.ev !== undefined && (
                <ListItem icon={fuelIcon} title="EV charging" subtitle="Per kWh · updated 12 min ago" amount={`CHF ${chf(station.ev)}`} />
              )}
              <ListItem icon={fuelIcon} title="AdBlue" subtitle="Per litre · updated 2 h ago" amount={`CHF ${chf(station.adblue)}`} />
            </ul>
            {/* ponytail: not wired, like the other screens' action buttons. */}
            <div className="flex gap-[var(--space-200)]">
              <span className="flex flex-1 [&>button]:flex-1">
                <Button>Send to driver</Button>
              </span>
              <Button variant="secondary">Directions</Button>
            </div>
          </aside>
        )}

        {fleetOpen ? (
          <aside
            aria-label="Fleet"
            className={`${overlay} top-[var(--space-400)] right-[var(--space-800)] flex h-[615px] max-h-[calc(100%-var(--space-400)*2-48px)] w-[340px] flex-col overflow-hidden`}
          >
            <div className="flex flex-col gap-[var(--space-300)] border-b-[length:var(--border-width-100)] border-[var(--color-border-default)] p-[var(--space-500)]">
              <div className="flex items-center justify-between">
                <h2 className="type-heading-h3">Fleet</h2>
                <div className="flex items-center gap-[var(--space-200)]">
                  <p className={caption}>Lowest fuel first</p>
                  <button
                    type="button"
                    aria-label="Collapse fleet panel"
                    aria-expanded="true"
                    onClick={() => setFleetOpen(false)}
                    className="flex size-7 cursor-pointer items-center justify-center rounded-[var(--radius-200)] shadow-[inset_0_0_0_var(--border-width-100)_var(--color-border-default)]"
                  >
                    <img src={chevronRight} alt="" width={20} height={20} />
                  </button>
                </div>
              </div>
              <div className="flex gap-[var(--space-200)]">
                {(Object.keys(fleetFilters) as FleetFilter[]).map((id) => (
                  <FilterChip
                    key={id}
                    label={fleetFilters[id].label}
                    count={String(vehicles.filter(fleetFilters[id].test).length)}
                    selected={fleetFilter === id}
                    onClick={() => setFleetFilter(id)}
                  />
                ))}
              </div>
            </div>
            <ul className="min-h-0 flex-1 overflow-y-auto">
              {vehicles.filter(fleetFilters[fleetFilter].test).map((v) => (
                <FleetFuelRow key={v.plate} {...v} selected={v.plate === selectedPlate} onSelect={() => setSelectedPlate(v.plate)} />
              ))}
            </ul>
          </aside>
        ) : (
          <button
            type="button"
            aria-label="Expand fleet panel"
            aria-expanded="false"
            onClick={() => setFleetOpen(true)}
            className={`${overlay} top-[var(--space-400)] right-[var(--space-800)] flex w-[226px] cursor-pointer items-center gap-[var(--space-200)] py-[var(--space-200)] pr-[var(--space-400)] pl-[var(--space-300)]`}
          >
            <img src={chevronRight} alt="" width={20} height={20} className="rotate-180" />
            <img src={vehicleIcon} alt="" width={20} height={20} />
            <span className="type-body-semibold">Fleet</span>
            <span className={caption}>
              {vehicles.length} vehicles · {lowCount} low
            </span>
          </button>
        )}
      </section>
    </>
  )
}
