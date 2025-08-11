"use client"

import { useEffect, useRef, useState } from "react"
import { api } from "../utils/api.js"

export default function SearchBar({ placeholder = "Search...", compact = false, icon = null }) {
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(false)
  const [results, setResults] = useState({ users: [], rooms: [] })
  const ref = useRef(null)

  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener("mousedown", onDoc)
    return () => document.removeEventListener("mousedown", onDoc)
  }, [])

  useEffect(() => {
    const id = setTimeout(async () => {
      if (q.trim().length === 0) {
        setResults({ users: [], rooms: [] })
        return
      }
      try {
        const { data } = await api.get(`/api/search?q=${encodeURIComponent(q)}`)
        setResults(data)
        setOpen(true)
      } catch (e) {
        /* ignore */
      }
    }, 250)
    return () => clearTimeout(id)
  }, [q])

  return (
    <div ref={ref} style={{ position: "relative", width: compact ? 340 : "100%" }}>
      <div style={{ position: "relative" }}>
        {icon && <div style={{ position: "absolute", left: 10, top: 10, opacity: 0.6 }}>{icon}</div>}
        <input
          className="input"
          style={{ paddingLeft: icon ? 36 : 14 }}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder}
          aria-label="Global search"
        />
        <div style={{ position: "absolute", right: 10, top: 10, color: "var(--muted)" }} className="kbd">
          /
        </div>
      </div>
      {open && (results.users.length > 0 || results.rooms.length > 0) && (
        <div className="card" style={{ position: "absolute", top: "110%", left: 0, right: 0, padding: 10, zIndex: 20 }}>
          <div style={{ fontSize: 12, letterSpacing: 0.3, color: "var(--muted)", padding: "4px 6px" }}>Users</div>
          {results.users.length === 0 ? (
            <div style={{ padding: 6, color: "var(--muted)" }}>No users</div>
          ) : (
            results.users.map((u) => (
              <div
                key={u._id}
                style={{ padding: 8, borderRadius: 8, display: "flex", justifyContent: "space-between" }}
              >
                <div>
                  <strong>{u.name}</strong>
                  <div style={{ color: "var(--muted)", fontSize: 13 }}>{u.email}</div>
                </div>
                <div className="badge">{u.team}</div>
              </div>
            ))
          )}
          <div style={{ fontSize: 12, letterSpacing: 0.3, color: "var(--muted)", padding: "8px 6px 4px" }}>Rooms</div>
          {results.rooms.length === 0 ? (
            <div style={{ padding: 6, color: "var(--muted)" }}>No rooms</div>
          ) : (
            results.rooms.map((r) => (
              <div
                key={r._id}
                style={{ padding: 8, borderRadius: 8, display: "flex", justifyContent: "space-between" }}
              >
                <div>
                  <strong>{r.name}</strong>
                  <div style={{ color: "var(--muted)", fontSize: 13 }}>Capacity: {r.capacity}</div>
                </div>
                <div className="badge">Floor {r.floor}</div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
