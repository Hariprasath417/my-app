"use client"

import { useEffect, useMemo, useState } from "react"
import { api } from "../utils/api.js"
import { Link } from "react-router-dom"

export default function RoomsPage() {
  const [rooms, setRooms] = useState([])
  const [q, setQ] = useState("")
  const [capacity, setCapacity] = useState(0)

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/api/rooms")
      setRooms(data)
    }
    load()
  }, [])

  const filtered = useMemo(() => {
    return rooms.filter((r) => {
      const matchesQ = q ? r.name.toLowerCase().includes(q.toLowerCase()) : true
      const matchesCap = capacity ? r.capacity >= capacity : true
      return matchesQ && matchesCap
    })
  }, [rooms, q, capacity])

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <h2>Meeting Rooms</h2>
      <div className="card" style={{ padding: 16, marginBottom: 12 }}>
        <div className="grid" style={{ gridTemplateColumns: "1fr 200px", gap: 12 }}>
          <input className="input" placeholder="Search rooms..." value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="select" value={capacity} onChange={(e) => setCapacity(Number(e.target.value))}>
            <option value="0">Any capacity</option>
            <option value="4">4+</option>
            <option value="6">6+</option>
            <option value="8">8+</option>
          </select>
        </div>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {filtered.map((r) => (
          <Link key={r._id} to={`/rooms/${r._id}`} className="card" style={{ padding: 16 }}>
            <img
              src="/images/room-default.jpg"
              alt={`${r.name} photo`}
              width="480"
              height="300"
              style={{ width: "100%", borderRadius: 12, marginBottom: 8 }}
            />
            <h4 style={{ margin: "4px 0" }}>{r.name}</h4>
            <div style={{ color: "var(--muted)", fontSize: 14 }}>
              Capacity: {r.capacity} · Floor {r.floor}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
