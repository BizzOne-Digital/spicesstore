import "dotenv/config";
import { connectDB } from "../config/db.js";
import Product from "../models/Product.js";
import { productsData } from "./products.data.js";
import mongoose from "mongoose";

async function run() {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(productsData);
  console.log(`Seeded ${productsData.length} products.`);
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
