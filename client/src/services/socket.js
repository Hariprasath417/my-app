import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000'

export function connectSocket() {
  try {
    const socket = io(SOCKET_URL, { transports: ['websocket'], autoConnect: true })
    return socket
  } catch (e) {
    console.error('Socket connect error', e)
    return null
  }
}