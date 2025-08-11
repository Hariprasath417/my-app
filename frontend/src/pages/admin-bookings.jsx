"use client"

import { useEffect, useState } from "react"
import { api } from "../utils/api.js"

export default function AdminBookings() {
  const [rows, setRows] = useState([])
  const [type, setType] = useState("")
  const [date, setDate] = useState("")

  const load = async () => {
    const params = new URLSearchParams()
    if (type) params.set("type", type)
    if (date) params.set("date", date)
    const { data } = await api.get(`/api/bookings/all?${params.toString()}`)
    setRows(data)
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <h2>Booking Oversight</h2>
      <div className="card" style={{ padding: 16, marginBottom: 12 }}>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 140px", gap: 12 }}>
          <select className="select" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">All types</option>
            <option value="desk">Desk</option>
            <option value="room">Room</option>
          </select>
          <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <button className="btn" onClick={load}>
            Filter
          </button>
        </div>
      </div>
      <div className="grid" style={{ gap: 8 }}>
        {rows.map((b) => (
          <div key={b._id} className="card" style={{ padding: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>{b.type === "desk" ? b?.desk?.label : b?.room?.name}</strong>
                <div style={{ color: "var(--muted)", fontSize: 13 }}>
                  {b.date} · {b.startTime}-{b.endTime}
                </div>
                <div style={{ color: "var(--muted)", fontSize: 12 }}>
                  {b?.user?.name} · {b?.user?.team}
                </div>
              </div>
              <div className="badge">{b.type}</div>
            </div>
          </div>
        ))}
        {rows.length === 0 && <div style={{ color: "var(--muted)" }}>No bookings</div>}
      </div>
    </section>
  )
}
