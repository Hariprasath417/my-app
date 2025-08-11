import express from "express"

const router = express.Router()

router.post("/ticket", async (req, res) => {
  const { name, email, subject, message } = req.body || {}
  if (!email || !subject || !message) return res.status(400).json({ message: "Missing fields" })
  // In a real app, store this in DB or forward to a helpdesk system.
  console.log("Support Ticket:", { name, email, subject, message })
  res.json({ ok: true })
})

export default router
