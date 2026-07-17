import mongoose from "mongoose";

let connectionPromise = null;

export function connectDB() {
  if (mongoose.connection.readyState === 1) return Promise.resolve();
  if (connectionPromise) return connectionPromise;

  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is not set in .env");

  connectionPromise = mongoose
    .connect(uri, { bufferCommands: false })
    .then(() => console.log("MongoDB connected"))
    .catch((err) => {
      connectionPromise = null;
      throw err;
    });

  return connectionPromise;
}
