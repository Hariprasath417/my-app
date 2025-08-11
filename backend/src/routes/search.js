import express from "express"
import User from "../models/user.js"
import Room from "../models/room.js"

const router = express.Router()

router.get("/", async (req, res) => {
  const q = (req.query.q || "").trim()
  if (!q) return res.json({ users: [], rooms: [] })
  const users = await User.find({ name: { $regex: q, $options: "i" } })
    .limit(8)
    .select("name email team")
  const rooms = await Room.find({ name: { $regex: q, $options: "i" } }).limit(8)
  res.json({ users, rooms })
})

export default router
