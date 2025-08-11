const express = require('express');
const Event = require('../models/Event');

const router = express.Router();

router.get('/', async (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) {
    const events = await Event.find().limit(20);
    return res.json(events);
  }
  const events = await Event.find({ name: new RegExp(q, 'i') }).limit(20);
  res.json(events);
});

module.exports = router;