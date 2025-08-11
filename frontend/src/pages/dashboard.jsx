"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import SeatMap from "../components/seat-map.jsx"
import RoomCard from "../components/room-card.jsx"
import UtilizationChart from "../components/charts/utilization-chart.jsx"
import { api } from "../utils/api.js"
import { useAuth } from "../context/auth-context.jsx"

export default function Dashboard() {
  const { user } = useAuth()
  const nav = useNavigate()
  const [rooms, setRooms] = useState([])
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    if (!user) nav("/login")
  }, [user])

  const load = async () => {
    const [{ data: roomsData }, { data: myBookings }] = await Promise.all([
      api.get("/api/rooms"),
      api.get("/api/bookings/me").catch(() => ({ data: [] })),
    ])
    setRooms(roomsData)
    setBookings(myBookings)
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
        <h2 style={{ margin: 0 }}>Welcome, {user?.name || "Guest"}</h2>
        <div className="badge">Team: {user?.team || "General"}</div>
      </div>
      <p style={{ color: "var(--muted)" }}>Reserve a seat or room. All changes sync in real-time.</p>

      <div className="grid" style={{ gridTemplateColumns: "1.6fr 1fr", alignItems: "start" }}>
        <div className="grid" style={{ gap: 16 }}>
          <SeatMap floor={1} onBooked={load} />
          <UtilizationChart />
        </div>
        <div className="grid" style={{ gap: 16 }}>
          <div className="card" style={{ padding: 16 }}>
            <h3 style={{ marginTop: 0 }}>Meeting Rooms</h3>
            <div className="grid" style={{ gridTemplateColumns: "1fr", gap: 12 }}>
              {rooms.map((r) => (
                <RoomCard key={r._id} room={r} onBooked={load} />
              ))}
            </div>
          </div>
          <div className="card" style={{ padding: 16 }}>
            <h3 style={{ marginTop: 0 }}>My Bookings</h3>
            {bookings.length === 0 ? (
              <div style={{ color: "var(--muted)" }}>No active bookings yet</div>
            ) : (
              <div className="grid" style={{ gap: 8 }}>
                {bookings.map((b) => (
                  <div key={b._id} className="card" style={{ padding: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div>
                        <strong>{b.type === "desk" ? b?.desk?.label : b?.room?.name}</strong>
                        <div style={{ color: "var(--muted)", fontSize: 13 }}>
                          {b.date} · {b.startTime} - {b.endTime}
                        </div>
                      </div>
                      <div className="badge">{b.type}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
