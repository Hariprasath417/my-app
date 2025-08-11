import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

const api = axios.create({ baseURL: `${API_BASE}/api` })

export async function getEvents() {
  const { data } = await api.get('/events')
  return data
}

export async function getEvent(eventId) {
  const { data } = await api.get(`/events/${eventId}`)
  return data
}

export async function searchEvents(q) {
  const { data } = await api.get('/search', { params: { q } })
  return data
}

export async function updateAreaCount(eventId, areaId, count) {
  const { data } = await api.post(`/events/${eventId}/areas/${areaId}/count`, { count })
  return data
}

export default api