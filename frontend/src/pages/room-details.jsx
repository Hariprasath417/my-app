"use client"

import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { api } from "../utils/api.js"

export default function RoomDetails() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState("")

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get(`/api/rooms/${id}`)
      setData(data)
    }
    load()
  }, [id])

  const book = async () => {
    try {
      setLoading(true)
      setMsg("")
      await api.post("/api/bookings", { type: "room", roomId: id, date })
      setMsg("Booked!")
    } catch (e) {
      setMsg(e.response?.data?.message || "Booking failed")
    } finally {
      setLoading(false)
    }
  }

  if (!data) return null

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <img
            src="/images/room-default.jpg"
            alt={`${data.room.name} photo`}
            width="640"
            height="420"
            style={{ width: "100%", borderRadius: 12 }}
          />
          <h2>{data.room.name}</h2>
          <div style={{ color: "var(--muted)" }}>
            Capacity: {data.room.capacity} · Floor {data.room.floor}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
            {data.room.amenities?.map((a) => (
              <span
                key={a}
                className="badge"
                style={{ background: "rgba(34,197,94,.12)", borderColor: "rgba(34,197,94,.3)", color: "#bbf7d0" }}
              >
                {a}
              </span>
            ))}
          </div>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Live availability</h3>
          <p style={{ color: "var(--muted)" }}>Pick a date to check and reserve.</p>
          <label>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Date</div>
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          {msg && (
            <div style={{ marginTop: 8, color: msg.includes("Booked") ? "#22c55e" : "var(--danger)" }}>{msg}</div>
          )}
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button className="btn" onClick={book} disabled={loading}>
              {loading ? "Booking..." : "Book Now"}
            </button>
          </div>
          <div style={{ marginTop: 16 }}>
            <h4>Recent bookings</h4>
            <div className="grid" style={{ gap: 8 }}>
              {data.bookings.map((b) => (
                <div key={b._id} className="card" style={{ padding: 10 }}>
                  <strong>{b.date}</strong>
                  <div style={{ color: "var(--muted)" }}>
                    {b.startTime} - {b.endTime}
                  </div>
                </div>
              ))}
              {data.bookings.length === 0 && <div style={{ color: "var(--muted)" }}>No recent bookings</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
