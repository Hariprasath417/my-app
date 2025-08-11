import mongoose from "mongoose"

const RoomSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    capacity: { type: Number, default: 4 },
    floor: { type: Number, default: 1 },
    amenities: [{ type: String }],
  },
  { timestamps: true },
)

export default mongoose.model("Room", RoomSchema)