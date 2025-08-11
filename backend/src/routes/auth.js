import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../models/user.js"

const router = express.Router()

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, team } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" })
    }
    const exists = await User.findOne({ email })
    if (exists) return res.status(409).json({ message: "Email already in use" })
    const hash = await bcrypt.hash(password, 10)
    const user = await User.create({
      name,
      email,
      password: hash,
      team: team || "General",
      role: req.body.role || "employee",
    })
    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name, team: user.team, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    )
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, team: user.team, role: user.role } })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: "Signup failed" })
  }
})

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: "Email and password are required" })
    const user = await User.findOne({ email })
    if (!user) return res.status(401).json({ message: "Invalid credentials" })
    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(401).json({ message: "Invalid credentials" })
    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name, team: user.team, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    )
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, team: user.team, role: user.role } })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: "Login failed" })
  }
})

router.post("/sso", async (req, res) => {
  try {
    const { provider, email, name, role = "employee" } = req.body
    if (!provider || !email) return res.status(400).json({ message: "provider and email are required" })
    let user = await User.findOne({ email })
    if (!user) {
      user = await User.create({ name: name || email.split("@")[0], email, password: "sso", team: "General", role })
    }
    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name, team: user.team, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    )
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, team: user.team, role: user.role } })
  } catch (e) {
    console.error(e)
    res.status(500).json({ message: "SSO failed" })
  }
})

export default router
