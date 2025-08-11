import express from "express"
import Desk from "../models/desk.js"
import { auth } from "../middleware/auth.js"

const router = express.Router()

// Get seats by floor
router.get("/", async (req, res) => {
  const floor = Number(req.query.floor || 1)
  const desks = await Desk.find({ floor }).sort({ label: 1 })
  res.json(desks)
})

// Seed layout (dev only)
router.post("/seed", async (req, res) => {
  const { floor = 1, cols = 8, rows = 5 } = req.body || {}
  await Desk.deleteMany({ floor })
  const bulk = []
  let index = 1
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      bulk.push({
        label: `D${index++}`,
        x,
        y,
        floor,
        status: "available",
      })
    }
  }
  const inserted = await Desk.insertMany(bulk)
  res.json({ inserted: inserted.length })
})

// Update a desk status (protected)
router.put("/:id/status", auth, async (req, res) => {
  const { status } = req.body
  if (!["available", "reserved", "occupied"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" })
  }
  const updated = await Desk.findByIdAndUpdate(req.params.id, { status }, { new: true })
  res.json(updated)
})

export default router
