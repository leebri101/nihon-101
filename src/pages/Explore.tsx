import { useMemo, useState } from 'react'
import MapView from '../components/MapView'
import { samplePlaces } from '../data'
import type { Category } from '../types'

const filters: Category[] = ['badminton', 'kitchenware', 'food', 'anime']

export default function Explore() {
  const [active, setActive] = useState<Category | null>(null)
  const places = useMemo(() => samplePlaces.filter((p) => !active || p.category === active), [active])

  return (
    <>
      <h1>Explore Tokyo</h1>
      <div className="chips">
        {filters.map((f) => (
          <button key={f} aria-pressed={active === f} onClick={() => setActive(active === f ? null : f)}>{f}</button>
        ))}
      </div>
      <MapView places={places} />
      {/* TODO: place details, photo pin (camera + geolocation) */}
    </>
  )
}
