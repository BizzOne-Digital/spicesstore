import { Router } from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { requireAdmin } from "../middleware/authMiddleware.js";
import { sendMail } from "../utils/sendMail.js";

const router = Router();
const OWNER_EMAIL = () => process.env.OWNER_EMAIL || "akshayprashar6@gmail.com";

// Public: place an order
router.post("/", async (req, res, next) => {
  try {
    const { name, email, phone, address, notes, items } = req.body;
    if (!name || !email || !address || !Array.isArray(items) || !items.length) {
      return res.status(400).json({ success: false, message: "Missing required order fields" });
    }

    const resolvedItems = [];
    let subtotal = 0;
    for (const it of items) {
      const product = await Product.findById(it.productId || it.spiceId).catch(() => null);
      if (!product) continue;
      const quantity = Math.max(1, parseInt(it.quantity) || 1);
      const variant = product.variants?.find((v) => v.weight === it.weight) || product.variants?.[0];
      const price = variant ? variant.price : product.price;
      const name = variant ? `${product.name} (${variant.weight})` : product.name;
      resolvedItems.push({ product: product._id, name, price, quantity });
      subtotal += price * quantity;
    }
    if (!resolvedItems.length) {
      return res.status(400).json({ success: false, message: "No valid items in order" });
    }

    const discount = subtotal >= 100 ? subtotal * 0.15 : 0;
    const total = subtotal - discount;

    const order = await Order.create({
      name, email, phone, address, notes,
      items: resolvedItems, subtotal, discount, total,
    });

    const itemLines = resolvedItems
      .map((i) => `  - ${i.name} × ${i.quantity} = $${(i.price * i.quantity).toFixed(2)}`)
      .join("\n");
    const discountLine = discount > 0 ? `\n  Discount (15% on orders over $100): -$${discount.toFixed(2)}` : "";

    await sendMail({
      to: OWNER_EMAIL(),
      subject: `New Order from ${name} — $${total.toFixed(2)}`,
      text: `NEW ORDER RECEIVED — Original Spices\n================================\nCustomer: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nAddress: ${address}\n\nOrder Items:\n${itemLines}\n\nSubtotal: $${subtotal.toFixed(2)}${discountLine}\nTOTAL: $${total.toFixed(2)}\n\nNotes: ${notes || "None"}\n================================`,
    });

    await sendMail({
      to: email,
      subject: "Your Original Spices Order — We Received It!",
      text: `Hi ${name},\n\nThank you for your order! We have received it and will confirm payment details within 24 hours.\n\nYour Order:\n${itemLines}\n\nTotal: $${total.toFixed(2)}${discount > 0 ? "\n(15% discount applied for order over $100)" : ""}\n\nDelivery to: ${address}\n\nQuestions? Call us: +1 437 243 7862\n\nThank you,\nOriginal Spices Team`,
    });

    res.status(201).json({ success: true, order });
  } catch (err) {
    next(err);
  }
});

// Admin: list orders
router.get("/", requireAdmin, async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    next(err);
  }
});

// Admin: update order status
router.put("/:id/status", requireAdmin, async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, order });
  } catch (err) {
    next(err);
  }
});

export default router;
