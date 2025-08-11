import mongoose from "mongoose"

const DeskSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    floor: { type: Number, default: 1 },
    status: {
      type: String,
      enum: ["available", "reserved", "occupied"],
      default: "available",
    },
  },
  { timestamps: true },
)

export default mongoose.model("Desk", DeskSchema)
