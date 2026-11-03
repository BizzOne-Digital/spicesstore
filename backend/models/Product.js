import mongoose from "mongoose";

const variantSchema = new mongoose.Schema(
  {
    weight: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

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
    variants: { type: [variantSchema], default: [] },
    benefits: { type: [String], default: [] },
    image: { type: String, default: "" },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Keep top-level weight/price in sync with the smallest size so older code paths still work
productSchema.pre("validate", function (next) {
  if (this.variants?.length) {
    this.weight = this.variants[0].weight;
    this.price = this.variants[0].price;
  }
  next();
});

export default mongoose.model("Product", productSchema);
