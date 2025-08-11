"use client"

import { useEffect, useMemo, useState } from "react"
import { api } from "../utils/api.js"

export default function PeopleDirectory() {
  const [users, setUsers] = useState([])
  const [q, setQ] = useState("")
  const [team, setTeam] = useState("")

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/api/users")
      setUsers(data)
    }
    load()
  }, [])

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchQ = q
        ? u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase())
        : true
      const matchTeam = team ? u.team === team : true
      return matchQ && matchTeam
    })
  }, [users, q, team])

  const uniqueTeams = useMemo(() => Array.from(new Set(users.map((u) => u.team))).filter(Boolean), [users])

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <h2>People Directory</h2>
      <div className="card" style={{ padding: 16, marginBottom: 12 }}>
        <div className="grid" style={{ gridTemplateColumns: "1fr 200px", gap: 12 }}>
          <input
            className="input"
            placeholder="Search name or email"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select className="select" value={team} onChange={(e) => setTeam(e.target.value)}>
            <option value="">All teams</option>
            {uniqueTeams.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {filtered.map((u) => (
          <div key={u.email} className="card" style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img src="/logo.png" alt="" width="36" height="36" style={{ borderRadius: 8, opacity: 0.8 }} />
              <div>
                <strong>{u.name}</strong>
                <div style={{ color: "var(--muted)", fontSize: 13 }}>{u.email}</div>
              </div>
            </div>
            <div style={{ marginTop: 8 }} className="badge">
              {u.team} · {u.role}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
