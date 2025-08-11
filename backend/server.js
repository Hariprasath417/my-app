import express from "express"
import http from "http"
import { Server as SocketIOServer } from "socket.io"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import dotenv from "dotenv"
import connectDB from "./src/config/db.js"
import authRoutes from "./src/routes/auth.js"
import seatRoutes from "./src/routes/seats.js"
import roomRoutes from "./src/routes/rooms.js"
import bookingRoutes from "./src/routes/bookings.js"
import searchRoutes from "./src/routes/search.js"
import userRoutes from "./src/routes/users.js"
import supportRoutes from "./src/routes/support.js"
import { registerSocketHandlers } from "./src/utils/socket.js"

dotenv.config()
const app = express()
const server = http.createServer(app)
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  },
})

// Middlewares
app.use(helmet())
app.use(morgan("dev"))
app.use(express.json())
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
)

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "API is healthy" })
})

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/seats", seatRoutes)
app.use("/api/rooms", roomRoutes)
app.use("/api/bookings", bookingRoutes(io))
app.use("/api/search", searchRoutes)
app.use("/api/users", userRoutes)
app.use("/api/support", supportRoutes)

// Sockets
registerSocketHandlers(io)

// DB and server start
const PORT = process.env.PORT || 4000
const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI)
    server.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  } catch (err) {
    console.error("Failed to start server:", err.message)
    process.exit(1)
  }
}
start()
