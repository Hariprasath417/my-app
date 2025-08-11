"use client"

import UtilizationChart from "../components/charts/utilization-chart.jsx"

export default function DashboardAdmin() {
  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <h2>Admin Dashboard</h2>
      <p style={{ color: "var(--muted)" }}>High-level insights and reports</p>
      <div className="grid" style={{ gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
        <UtilizationChart />
        <div className="card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Heatmap</h3>
          <img
            src="/images/analytics-heatmap.png"
            alt="Workspace heatmap"
            width="560"
            height="360"
            style={{ width: "100%", borderRadius: 12 }}
          />
        </div>
      </div>
    </section>
  )
}
