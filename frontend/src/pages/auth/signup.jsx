"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { api } from "../../utils/api.js"
import { useAuth } from "../../context/auth-context.jsx"

export default function Signup() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [name, setName] = useState("")
  const [team, setTeam] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("employee")
  const [error, setError] = useState("")

  const onSubmit = async (e) => {
    e.preventDefault()
    setError("")
    if (!name || !email || !password) {
      setError("Name, email and password are required")
      return
    }
    if (!/.+@.+/.test(email)) {
      setError("Enter a valid email address")
      return
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }
    try {
      const { data } = await api.post("/api/auth/signup", { name, email, password, team, role })
      login(data)
      nav("/dashboard")
    } catch (e) {
      setError(e.response?.data?.message || "Signup failed")
    }
  }

  return (
    <section className="container" style={{ padding: "48px 0" }}>
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ marginTop: 0 }}>Create your account</h2>
          <p style={{ color: "var(--muted)" }}>Join your team in Smart Workspace</p>
          <form onSubmit={onSubmit} className="grid" style={{ gap: 12, marginTop: 12 }}>
            <label>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Full name</div>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Team</div>
              <input
                className="input"
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                placeholder="e.g., Engineering"
              />
            </label>
            <label>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Role</div>
              <select className="select" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="employee">Employee</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            <label>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Email</div>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Password</div>
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>
            {error && <div style={{ color: "var(--danger)", fontSize: 14 }}>{error}</div>}
            <button className="btn" type="submit">
              Create account
            </button>
          </form>
          <div style={{ marginTop: 12, color: "var(--muted)", fontSize: 14 }}>
            Have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
        <div className="card" style={{ padding: 24 }}>
          <img
            src="/placeholder.svg?height=420&width=560"
            alt="Create account"
            width="560"
            height="420"
            style={{ width: "100%", borderRadius: 12 }}
          />
        </div>
      </div>
    </section>
  )
}
