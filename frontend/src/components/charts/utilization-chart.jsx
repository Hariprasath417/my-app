"use client"

import { useEffect, useState } from "react"
import { api } from "../../utils/api.js"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export default function UtilizationChart() {
  const [data, setData] = useState([])
  const [capacity, setCapacity] = useState(0)

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/api/bookings/utilization")
      const formatted = data.byDay.map((d) => ({
        date: d._id,
        bookings: d.count,
        rate: data.capacity ? Math.round((d.count / data.capacity) * 100) : 0,
      }))
      setData(formatted)
      setCapacity(data.capacity)
    }
    load()
  }, [])

  return (
    <div className="card" style={{ padding: 16 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <h4 style={{ margin: 0 }}>Utilization Over Time</h4>
        <div style={{ color: "var(--muted)", fontSize: 12 }}>Desks capacity: {capacity}</div>
      </div>
      <div style={{ height: 240 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#223" />
            <XAxis dataKey="date" stroke="#8ea3b0" />
            <YAxis stroke="#8ea3b0" />
            <Tooltip />
            <Area type="monotone" dataKey="bookings" stroke="#22c55e" fillOpacity={1} fill="url(#colorBookings)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
