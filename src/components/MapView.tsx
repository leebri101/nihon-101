import { useEffect, useRef } from 'react'
import * as maplibregl from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import type { Place } from '../types'

maplibregl.setWorkerUrl(workerUrl)

export default function MapView({ places }: { places: Place[] }) {
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<maplibregl.Map | null>(null)

  useEffect(() => {
    map.current = new maplibregl.Map({
      container: box.current!,
      // Demo style with little street detail. Swap for a tile provider.
      style: 'https://demotiles.maplibre.org/style.json',
      center: [139.7005, 35.661],
      zoom: 14,
    })
    return () => map.current?.remove()
  }, [])

  useEffect(() => {
    const markers = places.map((p) =>
      new maplibregl.Marker()
        .setLngLat([p.lng, p.lat])
        .setPopup(new maplibregl.Popup().setText(p.name))
        .addTo(map.current!),
    )
    return () => markers.forEach((m) => m.remove())
  }, [places])

  return <div ref={box} className="map" />
}
