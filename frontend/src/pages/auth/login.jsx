"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { api } from "../../utils/api.js"
import { useAuth } from "../../context/auth-context.jsx"

export default function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const onSubmit = async (e) => {
    e.preventDefault()
    setError("")
    if (!email || !password) {
      setError("Email and password are required")
      return
    }
    try {
      const { data } = await api.post("/api/auth/login", { email, password })
      login(data)
      nav("/dashboard")
    } catch (e) {
      setError(e.response?.data?.message || "Login failed")
    }
  }

  return (
    <section className="container" style={{ padding: "48px 0" }}>
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ marginTop: 0 }}>Welcome back</h2>
          <p style={{ color: "var(--muted)" }}>Login to manage your workspace</p>
          <form onSubmit={onSubmit} className="grid" style={{ gap: 12, marginTop: 12 }}>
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
              Login
            </button>
          </form>
          <div style={{ marginTop: 12, color: "var(--muted)", fontSize: 14 }}>
            No account? <Link to="/signup">Create one</Link>
          </div>
        </div>
        <div className="card" style={{ padding: 24 }}>
          <img
            src="/placeholder.svg?height=420&width=560"
            alt="Secure login"
            width="560"
            height="420"
            style={{ width: "100%", borderRadius: 12 }}
          />
        </div>
      </div>
    </section>
  )
}
