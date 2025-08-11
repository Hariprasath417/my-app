"use client"

import { useState } from "react"
import { api } from "../utils/api.js"

export default function HelpCenter() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
  const [msg, setMsg] = useState("")

  const submit = async (e) => {
    e.preventDefault()
    try {
      setMsg("")
      await api.post("/api/support/ticket", form)
      setMsg("Ticket submitted. We’ll get back to you soon.")
      setForm({ name: "", email: "", subject: "", message: "" })
    } catch (e) {
      setMsg(e.response?.data?.message || "Failed to submit")
    }
  }

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <img
            src="/images/help-hero.png"
            alt="Help center"
            width="640"
            height="420"
            style={{ width: "100%", borderRadius: 12 }}
          />
          <h2>Help Center</h2>
          <div className="card" style={{ padding: 16 }}>
            <h3>FAQs</h3>
            <details>
              <summary>How do I book a desk?</summary>
              <p style={{ color: "var(--muted)" }}>Open Floor Map, pick a green seat, confirm date, and book.</p>
            </details>
            <details>
              <summary>Why can’t I book two items in one day?</summary>
              <p style={{ color: "var(--muted)" }}>We enforce one active booking per day to prevent conflicts.</p>
            </details>
          </div>
          <div className="card" style={{ padding: 16, marginTop: 12 }}>
            <h3>How-to Video</h3>
            <div style={{ position: "relative", paddingTop: "56.25%" }}>
              <iframe
                title="How to book"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, borderRadius: 12 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <h3>Contact Support</h3>
          <form onSubmit={submit} className="grid" style={{ gap: 10 }}>
            <input
              className="input"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <input
              className="input"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
            <input
              className="input"
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
            />
            <textarea
              className="input"
              rows={6}
              placeholder="Message"
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            />
            {msg && <div style={{ color: msg.includes("submitted") ? "#22c55e" : "var(--danger)" }}>{msg}</div>}
            <button className="btn" type="submit">
              Submit Ticket
            </button>
          </form>
          <div style={{ marginTop: 12, color: "var(--muted)" }}>Live chat: Coming soon</div>
        </div>
      </div>
    </section>
  )
}
