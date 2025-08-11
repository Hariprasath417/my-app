"use client"

import { useState } from "react"
import { motion } from "framer-motion"

const steps = [
  { key: "welcome", title: "Welcome", desc: "Let’s get you set up in under a minute." },
  { key: "tour", title: "Quick Tour", desc: "Learn how to book desks and rooms from the floor map." },
  { key: "done", title: "You’re set!", desc: "You’re ready to start booking." },
]

export default function Onboarding() {
  const [step, setStep] = useState(0)

  return (
    <section className="container" style={{ padding: "40px 0" }}>
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ margin: 0 }}>{steps[step].title}</h2>
          <div className="badge">
            Step {step + 1} / {steps.length}
          </div>
        </div>
        <p style={{ color: "var(--muted)" }}>{steps[step].desc}</p>

        {steps[step].key === "welcome" && (
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <ul style={{ color: "var(--muted)" }}>
                <li>Choose your role and team</li>
                <li>Set your office/WFH preferences</li>
                <li>Take a 30-second product tour</li>
              </ul>
            </div>
            <motion.img
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              src="/images/onboarding-tour.png"
              alt="Onboarding preview"
              width="560"
              height="360"
              style={{ width: "100%", borderRadius: 12 }}
            />
          </div>
        )}

        {steps[step].key === "tour" && (
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div className="card" style={{ padding: 16 }}>
              <h4>Book a Desk</h4>
              <p style={{ color: "var(--muted)" }}>Click any available seat and confirm date/time.</p>
            </div>
            <div className="card" style={{ padding: 16 }}>
              <h4>Book a Room</h4>
              <p style={{ color: "var(--muted)" }}>Filter by capacity/amenities and tap Book.</p>
            </div>
          </div>
        )}

        {steps[step].key === "done" && (
          <div className="card" style={{ padding: 16, textAlign: "center" }}>
            <h4>All set 🎉</h4>
            <p style={{ color: "var(--muted)" }}>Head to the dashboard or floor map to start booking.</p>
          </div>
        )}

        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button className="btn secondary" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
            Back
          </button>
          <button className="btn" onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}>
            {step === steps.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </section>
  )
}
