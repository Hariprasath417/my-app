"use client"

import { useEffect, useState } from "react"
import { api } from "../utils/api.js"

export default function Bookings() {
  const [bookings, setBookings] = useState([])
  const load = async () => {
    const { data } = await api.get("/api/bookings/me")
    setBookings(data)
  }
  useEffect(() => {
    load()
  }, [])

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <h2>My Bookings</h2>
      <div className="grid" style={{ gap: 12 }}>
        {bookings.map((b) => (
          <div className="card" style={{ padding: 14 }} key={b._id}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>{b.type === "desk" ? b?.desk?.label : b?.room?.name}</strong>
                <div style={{ color: "var(--muted)" }}>
                  {b.date} · {b.startTime} - {b.endTime}
                </div>
              </div>
              <button
                className="btn secondary"
                onClick={async () => {
                  await api.put(`/api/bookings/${b._id}/cancel`)
                  load()
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        ))}
        {bookings.length === 0 && <div style={{ color: "var(--muted)" }}>No bookings to show</div>}
      </div>
    </section>
  )
}
