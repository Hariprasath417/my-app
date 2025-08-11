"use client"
import Hero from "../components/hero.jsx"
import Services from "../components/services.jsx"
import { motion } from "framer-motion"

export default function Landing() {
  return (
    <div>
      <Hero />
      <Services />
      <section className="container" style={{ padding: "12px 0 64px" }}>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", alignItems: "center" }}>
          <motion.div
            className="card"
            style={{ padding: 16 }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="/images/real-time-indicators.png"
              alt="Real-time booking indicators UI"
              width="560"
              height="420"
              style={{ width: "100%", borderRadius: 12 }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ padding: "0 8px" }}
          >
            <div className="badge">Why choose us</div>
            <h2>Smooth, delightful, and efficient</h2>
            <ul style={{ color: "var(--muted)" }}>
              <li>Intuitive floor maps with animated availability</li>
              <li>Search colleagues and rooms in one unified bar</li>
              <li>Clear validation during signup/login</li>
              <li>WebSocket-powered updates for instant feedback</li>
            </ul>
            <div style={{ display: "flex", gap: 12 }}>
              <a className="btn" href="/signup">
                Get Started
              </a>
              <a className="btn secondary" href="/dashboard">
                Live Demo
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
