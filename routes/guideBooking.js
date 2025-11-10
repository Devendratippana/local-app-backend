import { Router } from "express";
import Booking from "../models/Booking.js";

const router = Router();

// POST /api/bookings (customer writes request)
router.post("/", async (req, res) => {
  const { guide, customerName, customerPhone, date } = req.body;
  if (!guide || !customerName || !customerPhone || !date) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const booking = await Booking.create({
    guide,
    customerName,
    customerPhone,
    date,
  });
  res.json({ success: true, booking });
});

export default router;
