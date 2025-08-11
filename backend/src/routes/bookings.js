import express from "express"
import Booking from "../models/booking.js"
import Desk from "../models/desk.js"
import Room from "../models/room.js"
import { auth } from "../middleware/auth.js"

const router = express.Router()

const bookingsRoutes = (io) => {
  // My bookings
  router.get("/me", auth, async (req, res) => {
    const bookings = await Booking.find({ user: req.user.id, status: "active" })
      .populate("desk")
      .populate("room")
      .sort({ date: 1 })
    res.json(bookings)
  })

  // Utilization summary
  router.get("/utilization", async (req, res) => {
    const byDay = await Booking.aggregate([
      { $match: { status: "active" } },
      { $group: { _id: "$date", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ])
    const desksCount = await Desk.countDocuments({})
    res.json({ byDay, capacity: desksCount })
  })

  // Create booking (enforce 1 active per user per day)
  router.post("/", auth, async (req, res) => {
    try {
      const { type, deskId, roomId, date, startTime = "09:00", endTime = "18:00" } = req.body
      if (!type || !date) return res.status(400).json({ message: "Type and date are required" })

      // One active booking per day per user (across desk and room)
      const existingForDay = await Booking.findOne({ user: req.user.id, date, status: "active" })
      if (existingForDay) {
        return res.status(409).json({ message: "Only one active booking per day is allowed" })
      }

      const payload = { user: req.user.id, type, date, startTime, endTime }

      if (type === "desk") {
        if (!deskId) return res.status(400).json({ message: "deskId required" })
        const desk = await Desk.findById(deskId)
        if (!desk) return res.status(404).json({ message: "Desk not found" })
        const conflict = await Booking.findOne({ type: "desk", desk: deskId, date, status: "active" })
        if (conflict) return res.status(409).json({ message: "Desk already booked for this date" })
        payload.desk = deskId
        await Desk.findByIdAndUpdate(deskId, { status: "reserved" })
      } else if (type === "room") {
        if (!roomId) return res.status(400).json({ message: "roomId required" })
        const room = await Room.findById(roomId)
        if (!room) return res.status(404).json({ message: "Room not found" })
        const conflict = await Booking.findOne({ type: "room", room: roomId, date, status: "active" })
        if (conflict) return res.status(409).json({ message: "Room already booked for this date" })
        payload.room = roomId
      } else {
        return res.status(400).json({ message: "Invalid type" })
      }

      try {
        const booking = await Booking.create(payload)
        const populated = await Booking.findById(booking._id).populate("desk").populate("room")
        io.emit("booking:created", { booking: populated })
        return res.status(201).json(populated)
      } catch (err) {
        if (err && err.code === 11000) {
          // Unique index violation (one active booking per day)
          return res.status(409).json({ message: "Only one active booking per day is allowed" })
        }
        throw err
      }
    } catch (e) {
      console.error(e)
      res.status(500).json({ message: "Could not create booking" })
    }
  })

  // Cancel booking
  router.put("/:id/cancel", auth, async (req, res) => {
    const bk = await Booking.findOne({ _id: req.params.id, user: req.user.id })
    if (!bk) return res.status(404).json({ message: "Booking not found" })
    bk.status = "cancelled"
    await bk.save()
    if (bk.type === "desk" && bk.desk) {
      await Desk.findByIdAndUpdate(bk.desk, { status: "available" })
    }
    io.emit("booking:cancelled", { id: bk._id })
    res.json({ ok: true })
  })

  // All bookings for manager/admin oversight with optional query filters
  router.get("/all", auth, async (req, res) => {
    if (!["manager", "admin"].includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" })
    }
    const { date, type, team } = req.query
    const q = {}
    if (type) q.type = type
    if (date) q.date = date
    if (team) {
      // join with users
      const users = await (await import("../models/user.js")).default.find({ team }).select("_id")
      q.user = { $in: users.map((u) => u._id) }
    }
    const rows = await Booking.find(q).populate("desk").populate("room").populate("user", "name email team")
    res.json(rows)
  })

  return router
}

export default bookingsRoutes
