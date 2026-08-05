import { Router } from "express";
import ContactMessage from "../models/ContactMessage.js";
import { requireAdmin } from "../middleware/authMiddleware.js";
import { sendMail } from "../utils/sendMail.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }
    const contact = await ContactMessage.create({ name, email, phone, message });

    await sendMail({
      to: process.env.OWNER_EMAIL || "akshayprashar6@gmail.com",
      subject: `Contact from ${name} — Original Spices Website`,
      text: `CONTACT MESSAGE — Original Spices\n==============================\nFrom: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\nMessage:\n${message}\n==============================`,
    });

    res.status(201).json({ success: true, contact });
  } catch (err) {
    next(err);
  }
});

// Admin: list messages
router.get("/", requireAdmin, async (req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ success: true, messages });
  } catch (err) {
    next(err);
  }
});

export default router;
