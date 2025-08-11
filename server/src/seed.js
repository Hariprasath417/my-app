const Event = require('./models/Event');

async function seedSampleData() {
  const count = await Event.countDocuments();
  if (count > 0) return;

  const sampleEvent = await Event.create({
    name: 'City Music Festival',
    description: 'Downtown multi-stage festival',
    center: { lat: 37.7749, lng: -122.4194 },
    startTime: new Date(Date.now() + 3600 * 1000),
    endTime: new Date(Date.now() + 6 * 3600 * 1000),
    areas: [
      {
        name: 'Main Stage',
        capacity: 800,
        polygon: [
          [37.7754, -122.4202],
          [37.7750, -122.4190],
          [37.7744, -122.4194],
          [37.7748, -122.4206],
        ],
        currentCount: 300,
      },
      {
        name: 'Food Court',
        capacity: 500,
        polygon: [
          [37.7757, -122.4188],
          [37.7752, -122.4180],
          [37.7747, -122.4184],
          [37.7751, -122.4192],
        ],
        currentCount: 120,
      },
      {
        name: 'VIP Lounge',
        capacity: 150,
        polygon: [
          [37.7742, -122.4208],
          [37.7739, -122.4200],
          [37.7735, -122.4203],
          [37.7738, -122.4211],
        ],
        currentCount: 60,
      },
    ],
  });

  return sampleEvent;
}

function centroid(polygon) {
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

function simulateDensityUpdates(io) {
  const INTERVAL_MS = 3000;
  setInterval(async () => {
    const events = await Event.find();
    for (const event of events) {
      for (const area of event.areas) {
        // Random walk for counts within [0, capacity]
        const delta = Math.floor(Math.random() * 60) - 30; // -30..+29
        const next = Math.max(0, Math.min(area.capacity, (area.currentCount || 0) + delta));
        area.currentCount = next;
        const density = Math.min(1, next / Math.max(1, area.capacity));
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
      }
      await event.save();
    }
  }, INTERVAL_MS);
}

module.exports = { seedSampleData, simulateDensityUpdates };