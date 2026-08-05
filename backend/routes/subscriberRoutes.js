import { Router } from "express";
import Subscriber from "../models/Subscriber.js";
import { requireAdmin } from "../middleware/authMiddleware.js";
import { sendMail } from "../utils/sendMail.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, message: "Missing name or email" });
    }

    await Subscriber.findOneAndUpdate(
      { email: email.toLowerCase() },
      { name, email },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    await sendMail({
      to: process.env.OWNER_EMAIL || "akshayprashar6@gmail.com",
      subject: `New Lead: ${name} signed up for 10% discount`,
      text: `New subscriber:\nName: ${name}\nEmail: ${email}`,
    });

    await sendMail({
      to: email,
      subject: "Your 10% Discount — Original Spices",
      text: `Hi ${name}!\n\nThank you for joining Original Spices.\n\nYour 10% discount code: WELCOME10\n\nUse this on your first order. Just mention it in the order notes or contact us with your order.\n\nHappy cooking!\nOriginal Spices Team\n+1 437 243 7862`,
    });

    res.status(201).json({ success: true });
  } catch (err) {
    next(err);
  }
});

// Admin: list subscribers
router.get("/", requireAdmin, async (req, res, next) => {
  try {
    const subscribers = await Subscriber.find().sort({ createdAt: -1 });
    res.json({ success: true, subscribers });
  } catch (err) {
    next(err);
  }
});

export default router;
