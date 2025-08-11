"use client"

import { useEffect, useMemo, useState } from "react"
import { api } from "../utils/api.js"
import LiveIndicator from "./live-indicator.jsx"
import { io } from "socket.io-client"

const socket = io(import.meta.env.VITE_API_URL || "http://localhost:4000", { transports: ["websocket"] })

export default function SeatMap({ floor = 1, onBooked }) {
  const [desks, setDesks] = useState([])
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)

  const cols = useMemo(() => Math.max(...desks.map((d) => d.x), 0) + 1, [desks])
  const rows = useMemo(() => Math.max(...desks.map((d) => d.y), 0) + 1, [desks])

  const load = async () => {
    const { data } = await api.get(`/api/seats?floor=${floor}`)
    setDesks(data)
  }

  useEffect(() => {
    load()
    socket.on("booking:created", ({ booking }) => {
      if (booking.type === "desk" && booking.desk) load()
    })
    socket.on("booking:cancelled", () => load())
    return () => {
      socket.off("booking:created")
      socket.off("booking:cancelled")
    }
  }, [floor])

  const onSeatClick = (desk) => {
    setSelected(desk)
  }

  const bookSeat = async () => {
    if (!selected) return
    try {
      setLoading(true)
      const { data } = await api.post("/api/bookings", {
        type: "desk",
        deskId: selected._id,
        date,
      })
      setSelected(null)
      onBooked?.(data)
    } catch (e) {
      alert(e.response?.data?.message || "Booking failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 12 }}>
        <h3 style={{ margin: 0 }}>Floor Map</h3>
        <div className="badge">Floor {floor}</div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <LiveIndicator status="available" /> <LiveIndicator status="reserved" /> <LiveIndicator status="occupied" />
        </div>
      </div>

      <div className="card" style={{ padding: 16, overflowX: "auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${cols}, 72px)`,
            gridTemplateRows: `repeat(${rows}, 72px)`,
            gap: 12,
            minHeight: 120,
          }}
        >
          {desks.map((desk) => (
            <button
              key={desk._id}
              onClick={() => onSeatClick(desk)}
              className={`card ${desk.status === "available" ? "pulse" : ""}`}
              style={{
                borderColor:
                  desk.status === "available"
                    ? "rgba(34,197,94,.6)"
                    : desk.status === "reserved"
                      ? "rgba(245,158,11,.6)"
                      : "rgba(239,68,68,.6)",
                background:
                  desk.status === "available"
                    ? "linear-gradient(180deg, rgba(34,197,94,.05), rgba(34,197,94,.02))"
                    : desk.status === "reserved"
                      ? "linear-gradient(180deg, rgba(245,158,11,.05), rgba(245,158,11,.02))"
                      : "linear-gradient(180deg, rgba(239,68,68,.05), rgba(239,68,68,.02))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                position: "relative",
              }}
              title={`${desk.label} (${desk.status})`}
              disabled={desk.status !== "available"}
            >
              <div style={{ textAlign: "center" }}>
                <div style={{ fontWeight: 700 }}>{desk.label}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{desk.status}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.5)",
            display: "grid",
            placeItems: "center",
            zIndex: 50,
          }}
          onClick={() => setSelected(null)}
        >
          <div className="card" style={{ width: 420, padding: 16 }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0 }}>Book {selected.label}</h3>
            <p style={{ color: "var(--muted)" }}>Pick a date and confirm your reservation.</p>
            <div style={{ display: "grid", gap: 12 }}>
              <label>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>Date</div>
                <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
              <button className="btn" onClick={bookSeat} disabled={loading}>
                {loading ? "Booking..." : "Confirm booking"}
              </button>
              <button className="btn secondary" onClick={() => setSelected(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
