const mongoose = require('mongoose');

const AreaSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    polygon: {
      type: [[Number]], // [ [lat, lng], ... ]
      required: true,
    },
    capacity: { type: Number, required: true },
    currentCount: { type: Number, default: 0 },
  },
  { _id: true }
);

const EventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    description: { type: String },
    center: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    startTime: { type: Date },
    endTime: { type: Date },
    areas: [AreaSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', EventSchema);