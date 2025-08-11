import axios from "axios"

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000",
})

api.interceptors.request.use((config) => {
  const t = localStorage.getItem("sw_token")
  if (t) config.headers.Authorization = `Bearer ${t}`
  return config
})
