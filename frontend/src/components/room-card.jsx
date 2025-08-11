"use client"

import { useState } from "react"
import { api } from "../utils/api.js"

export default function RoomCard({ room, onBooked }) {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [loading, setLoading] = useState(false)

  const bookRoom = async () => {
    try {
      setLoading(true)
      const { data } = await api.post("/api/bookings", {
        type: "room",
        roomId: room._id,
        date,
      })
      onBooked?.(data)
    } catch (e) {
      alert(e.response?.data?.message || "Booking failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card" style={{ padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div className="badge">Floor {room.floor}</div>
        <h4 style={{ margin: 0 }}>{room.name}</h4>
      </div>
      <div style={{ color: "var(--muted)", fontSize: 14, marginTop: 6 }}>Capacity: {room.capacity}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
        {room.amenities?.map((a) => (
          <span
            key={a}
            className="badge"
            style={{ background: "rgba(34,197,94,.12)", borderColor: "rgba(34,197,94,.3)", color: "#bbf7d0" }}
          >
            {a}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12 }}>
        <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button className="btn" onClick={bookRoom} disabled={loading}>
          {loading ? "Booking..." : "Book"}
        </button>
      </div>
    </div>
  )
}
