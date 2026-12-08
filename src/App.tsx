import { useEffect, useSyncExternalStore, type ComponentType } from 'react'
import { Sidebar, type Page } from './components/Sidebar'
import { Dashboard } from './screens/Dashboard'
import { Fuel } from './screens/Fuel'
import { Landing } from './screens/Landing'
import { Settings } from './screens/Settings'
import { VehicleDetail, VehicleDetailV2 } from './screens/VehicleDetail'
import { VehicleList } from './screens/VehicleList'

const subscribe = (onChange: () => void) => {
  addEventListener('hashchange', onChange)
  return () => removeEventListener('hashchange', onChange)
}

// ponytail: hash routing for a handful of static screens; add a router library
// when URLs need parameters.
// The optional third value styles <main>, for frames that are not on the default background.
function route(hash: string): [Page, ComponentType, string?] {
  if (hash === '#/vehicles') return ['Vehicles', VehicleList]
  // Only GE-482-KT has a detail frame, and only its name links here.
  if (hash === '#/vehicles/GE-482-KT') return ['Vehicles', VehicleDetail]
  if (hash === '#/vehicles/GE-482-KT/v2') return ['Vehicles', VehicleDetailV2, 'self-stretch bg-[var(--color-bg-subtle)]']
  if (hash === '#/settings') return ['Settings', Settings]
  // The map runs to the sidebar, the right edge and the bottom: <main> keeps only its top padding.
  if (hash === '#/fuel') return ['Fuel', Fuel, 'h-screen px-0 pb-0']
  return ['Dashboard', Dashboard]
}

export function App() {
  const hash = useSyncExternalStore(subscribe, () => location.hash)
  const [page, Screen, mainClass = ''] = route(hash)

  useEffect(() => {
    // Braces matter: scrollTo can return a Promise, which React would call as cleanup.
    scrollTo(0, 0)
  }, [hash])

  // The landing page has no sidebar and no padded <main>.
  if (hash === '#/landing') return <Landing />

  return (
    <div className="flex min-h-screen items-start">
      <Sidebar current={page} />
      <main className={`flex min-w-0 flex-1 flex-col gap-[var(--space-600)] p-[var(--space-800)] ${mainClass}`}>
        <Screen />
      </main>
    </div>
  )
}
