"use client"

import { Link, useLocation, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { FaRegCompass, FaSearch, FaUserCircle } from "react-icons/fa"
import SearchBar from "./search-bar.jsx"
import { useAuth } from "../context/auth-context.jsx"

export default function Navbar() {
  const { user, logout } = useAuth()
  const nav = useNavigate()
  const { pathname } = useLocation()

  return (
    <header className="nav">
      <div className="container" style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 0" }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src="/logo.png" alt="Smart Workspace Logo" width="36" height="36" />
          <strong>Smart Workspace</strong>
        </Link>

        <nav style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
          <Link className="badge" to="/dashboard">
            <FaRegCompass /> Dashboard
          </Link>
          <Link className="badge" to="/floor-map">
            Floor Map
          </Link>
          <Link className="badge" to="/rooms">
            Rooms
          </Link>
          <Link className="badge" to="/people">
            People
          </Link>
          <Link className="badge" to="/analytics">
            Analytics
          </Link>
          <Link className="badge" to="/help">
            Help
          </Link>
          <SearchBar compact placeholder="Search colleagues or rooms..." icon={<FaSearch />} />
          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className="badge" title={user.email}>
                <FaUserCircle /> {user.name}
              </span>
              <button
                className="btn secondary"
                onClick={() => {
                  logout()
                  nav("/")
                }}
              >
                Logout
              </button>
            </div>
          ) : pathname === "/login" || pathname === "/signup" ? null : (
            <div style={{ display: "flex", gap: 8 }}>
              <Link className="btn secondary" to="/login">
                Login
              </Link>
              <Link className="btn" to="/signup">
                Sign up
              </Link>
            </div>
          )}
        </nav>
      </div>
      <motion.div
        layoutId="nav-underline"
        style={{ height: 1, background: "linear-gradient(90deg,#22c55e40,#22c55e,#22c55e40)" }}
      />
    </header>
  )
}
