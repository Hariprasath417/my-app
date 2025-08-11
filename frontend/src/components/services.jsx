"use client"
import { motion } from "framer-motion"
import { FaChair, FaUsers, FaBolt, FaVideo } from "react-icons/fa"

const features = [
  {
    icon: <FaChair />,
    title: "Click‑to‑book Desks",
    desc: "Tap any seat on the map to reserve in seconds. Clear status colors and subtle pulses show live availability.",
  },
  {
    icon: <FaVideo />,
    title: "Rooms with Amenities",
    desc: "Filter by capacity and equipment (TV, whiteboard, mic), and book the right space without back‑and‑forth.",
  },
  {
    icon: <FaUsers />,
    title: "Team Visibility",
    desc: "See who’s on‑site and where they sit, so coordinating meetups and hybrid schedules is effortless.",
  },
  {
    icon: <FaBolt />,
    title: "Live Sync via WebSockets",
    desc: "Bookings broadcast instantly to all open dashboards to prevent collisions and keep everyone aligned.",
  },
]

export default function Services() {
  return (
    <section id="features" className="container" style={{ padding: "32px 0 64px" }}>
      <div className="grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            className="card"
            style={{ padding: 18 }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="badge" style={{ marginBottom: 10, fontWeight: 700 }}>
              {f.icon} {f.title}
            </div>
            <p style={{ color: "var(--muted)" }}>{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
