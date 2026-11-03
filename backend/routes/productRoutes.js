import { Router } from "express";
import Product from "../models/Product.js";
import { requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

// Public: list products
router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: 1, _id: 1 }).lean();
    // Let Vercel's edge cache serve the list so visitors don't wait on a cold function + DB connect
    res.set("Cache-Control", "public, s-maxage=60, stale-while-revalidate=86400");
    res.json({ success: true, products });
  } catch (err) {
    next(err);
  }
});

// Public: get single product by slug
router.get("/:slug", async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, product });
  } catch (err) {
    next(err);
  }
});

// Admin: create product
router.post("/", requireAdmin, async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, product });
  } catch (err) {
    next(err);
  }
});

// Admin: update product
router.put("/:id", requireAdmin, async (req, res, next) => {
  try {
    const update = { ...req.body };
    // findByIdAndUpdate skips the schema's pre-validate hook, so sync weight/price here
    if (Array.isArray(update.variants) && update.variants.length) {
      update.weight = update.variants[0].weight;
      update.price = update.variants[0].price;
    }
    const product = await Product.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, product });
  } catch (err) {
    next(err);
  }
});

// Admin: delete product
router.delete("/:id", requireAdmin, async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    next(err);
  }
});

export default router;
