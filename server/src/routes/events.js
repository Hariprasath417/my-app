const express = require('express');
const Event = require('../models/Event');

const router = express.Router();

// List all events
router.get('/', async (req, res) => {
  const events = await Event.find().sort({ createdAt: -1 });
  res.json(events);
});

// Create a new event
router.post('/', async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get event by id
router.get('/:eventId', async (req, res) => {
  const { eventId } = req.params;
  const event = await Event.findById(eventId);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json(event);
});

// Update area count and emit update
router.post('/:eventId/areas/:areaId/count', async (req, res) => {
  const { eventId, areaId } = req.params;
  const { count } = req.body;
  const io = req.app.get('io');
  try {
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    const area = event.areas.id(areaId);
    if (!area) return res.status(404).json({ error: 'Area not found' });

    area.currentCount = typeof count === 'number' ? count : area.currentCount;
    await event.save();

    const density = Math.min(1, area.currentCount / Math.max(1, area.capacity));
    const payload = {
      eventId: event.id,
      areaId: area.id,
      areaName: area.name,
      center: centroid(area.polygon),
      capacity: area.capacity,
      currentCount: area.currentCount,
      density,
      timestamp: Date.now(),
    };

    io.to(event.id).emit('density_update', payload);

    if (density >= 0.8) {
      io.to(event.id).emit('alert', {
        type: 'HIGH_DENSITY',
        severity: 'high',
        message: `${area.name} is at ${(density * 100).toFixed(0)}% capacity`,
        areaId: area.id,
        center: payload.center,
        density,
        timestamp: Date.now(),
      });
    }

    res.json(payload);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

function centroid(polygon) {
  // Simple average of points; adequate for small areas
  const n = polygon.length;
  if (!n) return { lat: 0, lng: 0 };
  let lat = 0;
  let lng = 0;
  for (const [plat, plng] of polygon) {
    lat += plat;
    lng += plng;
  }
  return { lat: lat / n, lng: lng / n };
}

module.exports = router;