import express from "express"
import Room from "../models/room.js"

const router = express.Router()

router.get("/", async (req, res) => {
  const rooms = await Room.find().sort({ name: 1 })
  res.json(rooms)
})

router.post("/seed", async (req, res) => {
  const items = [
    { name: "Atlas", capacity: 4, floor: 1, amenities: ["TV", "Whiteboard"] },
    { name: "Orion", capacity: 8, floor: 1, amenities: ["TV", "Mic", "Whiteboard"] },
    { name: "Sirius", capacity: 6, floor: 2, amenities: ["TV"] },
  ]
  await Room.deleteMany({})
  const result = await Room.insertMany(items)
  res.json({ inserted: result.length })
})

router.get("/:id", async (req, res) => {
  const room = await Room.findById(req.params.id)
  if (!room) return res.status(404).json({ message: "Room not found" })
  // simple history: last 10 active bookings for this room
  const Booking = (await import("../models/booking.js")).default
  const bookings = await Booking.find({ type: "room", room: room._id, status: "active" })
    .sort({ createdAt: -1 })
    .limit(10)
  res.json({ room, bookings })
})

export default router
