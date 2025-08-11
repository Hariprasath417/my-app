import React, { useEffect, useMemo, useState } from 'react'
import SearchBar from './components/SearchBar'
import MapView from './components/MapView'
import { getEvents } from './services/api'
import { connectSocket } from './services/socket'

const DEFAULT_CENTER = { lat: 37.7749, lng: -122.4194 }

export default function App() {
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [densityPoints, setDensityPoints] = useState([])
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    getEvents().then(setEvents).catch(console.error)
  }, [])

  useEffect(() => {
    const socket = connectSocket()
    if (!socket) return

    function onDensityUpdate(update) {
      setDensityPoints((prev) => {
        const next = prev.filter((p) => !(p.eventId === update.eventId && p.areaId === update.areaId))
        next.push(update)
        return next
      })
    }

    function onAlert(alert) {
      setAlerts((prev) => [{ ...alert, id: `${alert.areaId}-${alert.timestamp}` }, ...prev].slice(0, 20))
    }

    socket.on('density_update', onDensityUpdate)
    socket.on('alert', onAlert)

    if (selectedEvent) {
      socket.emit('subscribe_event', selectedEvent._id)
    }

    return () => {
      socket.off('density_update', onDensityUpdate)
      socket.off('alert', onAlert)
      if (selectedEvent) socket.emit('unsubscribe_event', selectedEvent._id)
      socket.disconnect()
    }
  }, [selectedEvent])

  const initialCenter = useMemo(() => selectedEvent?.center || DEFAULT_CENTER, [selectedEvent])

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Smart Crowd</h1>
        <SearchBar onSelect={(ev) => setSelectedEvent(ev)} />
        <div className="event-list">
          <h2>Events</h2>
          {events.map((ev) => (
            <button
              key={ev._id}
              className={`event-item ${selectedEvent?._id === ev._id ? 'active' : ''}`}
              onClick={() => setSelectedEvent(ev)}
            >
              <div className="title">{ev.name}</div>
              <div className="subtitle">{ev.description || 'No description'}</div>
            </button>
          ))}
        </div>
        <div className="alerts">
          <h2>Alerts</h2>
          {alerts.map((a) => (
            <div key={a.id} className={`alert ${a.severity}`}>
              <span className="dot pulse" />
              <span>{a.message}</span>
            </div>
          ))}
        </div>
      </aside>
      <main className="map-container">
        <MapView
          center={initialCenter}
          densityPoints={densityPoints}
          selectedEvent={selectedEvent}
        />
      </main>
    </div>
  )
}