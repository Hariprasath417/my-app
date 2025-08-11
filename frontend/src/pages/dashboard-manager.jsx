"use client"

import { useEffect, useState } from "react"
import { api } from "../utils/api.js"
import UtilizationChart from "../components/charts/utilization-chart.jsx"

export default function DashboardManager() {
  const [rows, setRows] = useState([])

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/api/bookings/all")
      setRows(data)
    }
    load()
  }, [])

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <h2>Manager Dashboard</h2>
      <p style={{ color: "var(--muted)" }}>Utilization and booking oversight</p>
      <div className="grid" style={{ gridTemplateColumns: "1.6fr 1fr", alignItems: "start" }}>
        <UtilizationChart />
        <div className="card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Recent Bookings</h3>
          <div className="grid" style={{ gap: 8, maxHeight: 360, overflow: "auto" }}>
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
            {rows.length === 0 && <div style={{ color: "var(--muted)" }}>No data</div>}
          </div>
        </div>
      </div>
    </section>
  )
}
