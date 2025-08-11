import dotenv from "dotenv"
import connectDB from "../src/config/db.js"
import Desk from "../src/models/desk.js"
import Room from "../src/models/room.js"

dotenv.config()

const run = async () => {
  await connectDB(process.env.MONGO_URI)
  // Desks
  await Desk.deleteMany({})
  const desks = []
  let i = 1
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 8; x++) {
      desks.push({ label: `D${i++}`, x, y, floor: 1, status: "available" })
    }
  }
  await Desk.insertMany(desks)
  // Rooms
  await Room.deleteMany({})
  await Room.insertMany([
    { name: "Atlas", capacity: 4, floor: 1, amenities: ["TV", "Whiteboard"] },
    { name: "Orion", capacity: 8, floor: 1, amenities: ["TV", "Mic", "Whiteboard"] },
    { name: "Sirius", capacity: 6, floor: 2, amenities: ["TV"] },
  ])
  console.log("Seed complete")
  process.exit(0)
}

run().catch((e) => {
  console.error(e)
  process.exit(1)
})
