import mongoose from "mongoose"

const BookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["desk", "room"], required: true },
    desk: { type: mongoose.Schema.Types.ObjectId, ref: "Desk" },
    room: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
    // Use string YYYY-MM-DD for easy per-day uniqueness
    date: { type: String, required: true },
    startTime: { type: String, default: "09:00" },
    endTime: { type: String, default: "18:00" },
    status: { type: String, enum: ["active", "cancelled"], default: "active" },
  },
  { timestamps: true },
)

// Unique partial index: 1 active booking per user per date
BookingSchema.index({ user: 1, date: 1, status: 1 }, { unique: true, partialFilterExpression: { status: "active" } })

export default mongoose.model("Booking", BookingSchema)
