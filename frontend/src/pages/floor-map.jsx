"use client"

import { useState } from "react"
import SeatMap from "../components/seat-map.jsx"

export default function FloorMapPage() {
  const [floor, setFloor] = useState(1)
  const [zoom, setZoom] = useState(1)

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <h2 style={{ margin: 0 }}>Interactive Floor Map</h2>
        <div className="badge">Color-coded availability</div>
      </div>
      <div className="card" style={{ padding: 16, marginTop: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <label>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>Floor</span>
            <select className="select" value={floor} onChange={(e) => setFloor(Number(e.target.value))}>
              <option value={1}>1</option>
              <option value={2}>2</option>
            </select>
          </label>
          <label>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>Zoom</span>
            <input
              type="range"
              min="0.8"
              max="1.6"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
            />
          </label>
        </div>
      </div>
      <div style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}>
        <SeatMap floor={floor} />
      </div>
    </section>
  )
}
