"use client"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="container" style={{ padding: "64px 0 24px" }}>
      <div className="grid" style={{ gridTemplateColumns: "1.3fr 1fr", alignItems: "center", gap: 24 }}>
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="badge">Post‑Covid Hybrid Office Platform</div>
            <h1 style={{ margin: "16px 0 12px", fontSize: 48, lineHeight: 1.1 }}>
              Book smarter. Collaborate better. Optimize your workspace.
            </h1>
            <p style={{ color: "var(--muted)", fontSize: 18 }}>
              An interactive floor map with click‑to‑book seats, animated live availability, unified colleague/room
              search, and real‑time updates via WebSockets. Built‑in utilization insights help you right‑size office
              space without guesswork.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <a className="btn" href="#features" aria-label="Explore product features">
                Explore Features
              </a>
              <a className="btn secondary" href="/dashboard" aria-label="Open live dashboard">
                Open Dashboard
              </a>
            </div>

            <div style={{ marginTop: 28 }}>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 10, letterSpacing: 0.3 }}>
                Trusted by modern teams
              </div>
              <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
                <img src="/logos/partner-1.png" alt="Partner 1 logo" width="112" height="28" />
                <img src="/logos/partner-2.png" alt="Partner 2 logo" width="112" height="28" />
                <img src="/logos/partner-3.png" alt="Partner 3 logo" width="112" height="28" />
                <img src="/logos/partner-4.png" alt="Partner 4 logo" width="112" height="28" />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <div className="card" style={{ padding: 16 }}>
            <img
              src="/images/hero-floor-map.png"
              alt="Interactive floor map preview with live availability"
              width="560"
              height="440"
              style={{ width: "100%", borderRadius: 12 }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
