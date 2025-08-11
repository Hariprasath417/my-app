"use client"

import UtilizationChart from "../components/charts/utilization-chart.jsx"

export default function AnalyticsPage() {
  const exportCSV = () => {
    // Simple client-side CSV example (fake rows for demo)
    const rows = [
      ["Date", "Bookings", "Capacity"],
      ["2025-08-01", "12", "40"],
      ["2025-08-02", "18", "40"],
      ["2025-08-03", "22", "40"],
    ]
    const csv = rows.map((r) => r.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "utilization.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ margin: 0 }}>Analytics & Reports</h2>
          <p style={{ color: "var(--muted)" }}>Utilization, peak times, and heatmaps</p>
        </div>
        <button className="btn" onClick={exportCSV}>
          Export CSV
        </button>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "1.5fr 1fr", gap: 16 }}>
        <UtilizationChart />
        <div className="card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Heatmap</h3>
          <img
            src="/images/analytics-heatmap.png"
            alt="Utilization heatmap"
            width="560"
            height="360"
            style={{ width: "100%", borderRadius: 12 }}
          />
        </div>
      </div>
    </section>
  )
}
