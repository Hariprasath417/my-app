import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet.heat'

export default function HeatmapLayer({ points, radius = 25, maxZoom = 19 }) {
  const map = useMap()

  useEffect(() => {
    if (!map) return
    const heat = L.heatLayer(points, { radius, maxZoom })
    heat.addTo(map)
    return () => {
      heat.remove()
    }
  }, [map, points, radius, maxZoom])

  return null
}