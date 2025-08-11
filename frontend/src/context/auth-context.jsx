"use client"

import { createContext, useContext, useEffect, useState } from "react"
import axios from "axios"

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("sw_user")
    return saved ? JSON.parse(saved) : null
  })
  const [token, setToken] = useState(() => localStorage.getItem("sw_token"))

  useEffect(() => {
    if (user) localStorage.setItem("sw_user", JSON.stringify(user))
    else localStorage.removeItem("sw_user")
  }, [user])

  useEffect(() => {
    if (token) localStorage.setItem("sw_token", token)
    else localStorage.removeItem("sw_token")
    axios.defaults.baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000"
    axios.defaults.headers.common.Authorization = token ? `Bearer ${token}` : ""
  }, [token])

  const login = (data) => {
    setToken(data.token)
    setUser(data.user)
  }
  const logout = () => {
    setToken(null)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
