"use client"

import { useEffect, useState } from "react"
import { api } from "../utils/api.js"

export default function BookPage() {
  const [rooms, setRooms] = useState([])
  const [desks, setDesks] = useState([])
  const [type, setType] = useState("desk")
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [selected, setSelected] = useState("")
  const [msg, setMsg] = useState("")

  useEffect(() => {
    const load = async () => {
      const { data: roomsData } = await api.get("/api/rooms")
      const { data: desksData } = await api.get("/api/seats?floor=1")
      setRooms(roomsData)
      setDesks(desksData.filter((d) => d.status === "available"))
    }
    load()
  }, [])

  const submit = async () => {
    try {
      setMsg("")
      if (type === "desk" && !selected) return setMsg("Choose a desk")
      if (type === "room" && !selected) return setMsg("Choose a room")
      const payload = type === "desk" ? { type, deskId: selected, date } : { type, roomId: selected, date }
      await api.post("/api/bookings", payload)
      setMsg("Booked successfully!")
    } catch (e) {
      setMsg(e.response?.data?.message || "Booking failed")
    }
  }

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <h2>Book a {type === "desk" ? "Desk" : "Room"}</h2>
      <div className="card" style={{ padding: 16 }}>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div className="grid" style={{ gap: 12 }}>
            <label>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Type</div>
              <select
                className="select"
                value={type}
                onChange={(e) => {
                  setType(e.target.value)
                  setSelected("")
                }}
              >
                <option value="desk">Desk</option>
                <option value="room">Room</option>
              </select>
            </label>
            <label>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Date</div>
              <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            {msg && <div style={{ color: msg.includes("success") ? "#22c55e" : "var(--danger)" }}>{msg}</div>}
            <div>
              <button className="btn" onClick={submit}>
                Book Now
              </button>
            </div>
          </div>
          <div className="card" style={{ padding: 12 }}>
            <h4 style={{ marginTop: 0 }}>Select {type}</h4>
            <div className="grid" style={{ gridTemplateColumns: "1fr", gap: 8, maxHeight: 300, overflow: "auto" }}>
              {type === "desk"
                ? desks.map((d) => (
                    <label
                      key={d._id}
                      className="card"
                      style={{ padding: 10, display: "flex", gap: 10, alignItems: "center" }}
                    >
                      <input
                        type="radio"
                        name="resource"
                        checked={selected === d._id}
                        onChange={() => setSelected(d._id)}
                      />
                      {d.label} · Status: {d.status}
                    </label>
                  ))
                : rooms.map((r) => (
                    <label
                      key={r._id}
                      className="card"
                      style={{ padding: 10, display: "flex", gap: 10, alignItems: "center" }}
                    >
                      <input
                        type="radio"
                        name="resource"
                        checked={selected === r._id}
                        onChange={() => setSelected(r._id)}
                      />
                      {r.name} · Capacity: {r.capacity}
                    </label>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
