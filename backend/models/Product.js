import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    hindiName: { type: String, default: "" },
    description: { type: String, default: "" },
    weight: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    color: { type: String, default: "#E8A020" },
    bgColor: { type: String, default: "#FFF8E8" },
    featured: { type: Boolean, default: false },
    benefits: { type: [String], default: [] },
    image: { type: String, default: "" },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
