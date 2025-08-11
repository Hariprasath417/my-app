"use client"

import { useEffect, useMemo, useState } from "react"
import { api } from "../utils/api.js"

export default function TeamSchedule() {
  const [users, setUsers] = useState([])
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    const load = async () => {
      const [{ data: usersData }, { data: allBookings }] = await Promise.all([
        api.get("/api/users"),
        api.get("/api/bookings/all").catch(() => ({ data: [] })),
      ])
      setUsers(usersData)
      setBookings(allBookings)
    }
    load()
  }, [])

  const byUserByDay = useMemo(() => {
    const map = {}
    bookings.forEach((b) => {
      const uid = b.user?._id || b.user
      map[uid] = map[uid] || {}
      map[uid][b.date] = b
    })
    return map
  }, [bookings])

  const days = useMemo(() => {
    const today = new Date()
    return Array.from({ length: 5 }).map((_, i) => {
      const d = new Date(today)
      d.setDate(today.getDate() + i)
      return d.toISOString().slice(0, 10)
    })
  }, [])

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <h2>Team Schedule</h2>
      <div className="card" style={{ padding: 16, overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 8 }}>
          <thead>
            <tr>
              <th align="left">Name</th>
              {days.map((d) => (
                <th key={d} align="left">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>
                  <strong>{u.name}</strong>
                  <div style={{ color: "var(--muted)", fontSize: 12 }}>{u.team}</div>
                </td>
                {days.map((d) => {
                  const bk = byUserByDay[u._id]?.[d]
                  return (
                    <td key={d}>
                      {bk ? (
                        <span className="badge">
                          {bk.type === "desk"
                            ? `On-site (Desk ${bk?.desk?.label || ""})`
                            : `Meeting (${bk?.room?.name || ""})`}
                        </span>
                      ) : (
                        <span style={{ color: "var(--muted)" }}>Remote / Free</span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
