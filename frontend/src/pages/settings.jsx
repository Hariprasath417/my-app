"use client"

import { useEffect, useState } from "react"

export default function SettingsPage() {
  const [name, setName] = useState("")
  const [team, setTeam] = useState("")
  const [pref, setPref] = useState({ mon: "office", tue: "office", wed: "office", thu: "office", fri: "office" })
  const [notif, setNotif] = useState({ email: true, sms: false, inapp: true })
  const [theme, setTheme] = useState(() => localStorage.getItem("sw_theme") || "dark")

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme === "light" ? "light" : "")
    localStorage.setItem("sw_theme", theme)
  }, [theme])

  return (
    <section className="container" style={{ padding: "28px 0 48px" }}>
      <h2>Profile & Settings</h2>
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Profile</h3>
          <label>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Name</div>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Team</div>
            <input className="input" value={team} onChange={(e) => setTeam(e.target.value)} />
          </label>
          <button className="btn" style={{ marginTop: 12 }}>
            Save
          </button>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Theme</h3>
          <div style={{ display: "flex", gap: 8 }}>
            <button className={`btn ${theme === "dark" ? "" : "secondary"}`} onClick={() => setTheme("dark")}>
              Dark
            </button>
            <button className={`btn ${theme === "light" ? "" : "secondary"}`} onClick={() => setTheme("light")}>
              Light
            </button>
          </div>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Work Schedule Preferences</h3>
          {Object.entries(pref).map(([day, val]) => (
            <div key={day} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
              <div style={{ width: 80, textTransform: "capitalize" }}>{day}</div>
              <select
                className="select"
                value={val}
                onChange={(e) => setPref((p) => ({ ...p, [day]: e.target.value }))}
              >
                <option value="office">Office</option>
                <option value="wfh">WFH</option>
              </select>
            </div>
          ))}
          <button className="btn" style={{ marginTop: 12 }}>
            Save Preferences
          </button>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>Notifications</h3>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              type="checkbox"
              checked={notif.email}
              onChange={(e) => setNotif((n) => ({ ...n, email: e.target.checked }))}
            />{" "}
            Email
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              type="checkbox"
              checked={notif.sms}
              onChange={(e) => setNotif((n) => ({ ...n, sms: e.target.checked }))}
            />{" "}
            SMS
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              type="checkbox"
              checked={notif.inapp}
              onChange={(e) => setNotif((n) => ({ ...n, inapp: e.target.checked }))}
            />{" "}
            In-app
          </label>
          <button className="btn" style={{ marginTop: 12 }}>
            Save Notifications
          </button>
        </div>
      </div>
    </section>
  )
}
