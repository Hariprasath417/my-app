import express from "express"
import User from "../models/user.js"
import { auth } from "../middleware/auth.js"

const router = express.Router()

router.get("/", auth, async (req, res) => {
  const search = (req.query.search || "").trim()
  const q = search ? { name: { $regex: search, $options: "i" } } : {}
  const users = await User.find(q).select("name email team role")
  res.json(users)
})

export default router
