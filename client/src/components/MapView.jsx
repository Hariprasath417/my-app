import React, { useEffect, useMemo, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import HeatmapLayer from './HeatmapLayer'

const pinHtml = `<div class="pulse-marker"></div>`
const AlertIcon = new L.DivIcon({
  html: pinHtml,
  className: '',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
})

function FlyTo({ center }) {
  const map = useMap()
  const prev = useRef(center)
  useEffect(() => {
    if (!map || !center) return
    if (prev.current && (prev.current.lat !== center.lat || prev.current.lng !== center.lng)) {
      map.flyTo([center.lat, center.lng], Math.max(map.getZoom(), 14), { duration: 1.2 })
    }
    prev.current = center
  }, [map, center])
  return null
}

export default function MapView({ center, densityPoints, selectedEvent }) {
  const heatPoints = useMemo(() => {
    return densityPoints
      .filter((p) => p.center)
      .map((p) => [p.center.lat, p.center.lng, Math.min(1, p.density || 0)])
  }, [densityPoints])

  const alerts = useMemo(() => densityPoints.filter((p) => p.density >= 0.8), [densityPoints])

  return (
    <MapContainer center={[center.lat, center.lng]} zoom={13} style={{ height: '100%', width: '100%' }}>
      <FlyTo center={center} />
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <HeatmapLayer points={heatPoints} radius={30} />
      {alerts.map((a) => (
        <Marker key={a.areaId} position={[a.center.lat, a.center.lng]} icon={AlertIcon}>
          <Popup>
            <div>
              <div><strong>{a.areaName}</strong></div>
              <div>Density: {(a.density * 100).toFixed(0)}%</div>
              <div>Count: {a.currentCount} / {a.capacity}</div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}