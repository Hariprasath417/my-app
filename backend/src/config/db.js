import mongoose from "mongoose"

const connectDB = async (uri) => {
  if (!uri) throw new Error("MONGO_URI is missing. Add it to backend/.env")
  mongoose.set("strictQuery", true)
  await mongoose.connect(uri, {
    dbName: "smart_workspace",
  })
  console.log("MongoDB connected")
}

export default connectDB