import { Router } from "express";
import Booking from "../models/Booking.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import dotenv from "dotenv";
import twilio from "twilio";

dotenv.config();

const accountSid = "ACa37f54a93f4ccca08e98b83486552abb";
const authToken = "780676d8d934c0d84f9ca416f98d6f6e";

const router = Router();
router.use(requireAuth, requireRole("admin", "editor"));

const client = twilio(accountSid, authToken);

// GET all bookings
router.get("/", async (req, res) => {
  const list = await Booking.find().populate("guide").sort({ createdAt: -1 });
  res.json({ list });
});

// PATCH update status
// router.patch("/:id", async (req, res) => {
//   const { status } = req.body;
//   const updated = await Booking.findByIdAndUpdate(
//     req.params.id,
//     { status },
//     { new: true }
//   );
//   res.json({ success: true, updated });
// });

router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("guide");

    // Send SMS  when approved
    // if (status === "approved") {
    //   await client.messages.create({
    //     body: `Hello ${booking.customerName}, Your booking with guide ${booking.guide.name} on ${booking.date} has been approved!`,
    //     from: process.env.TWILIO_PHONE_NUMBER,
    //     to: +916301619673, // Must include country code: +91xxxxxxxxxx
    //   });
    // }
    // //Send sms when rejected

    // if (status === "rejected") {
    //   await client.messages.create({
    //     body: `Hello ${booking.customerName}, ❗ Your booking with guide ${booking.guide.name} on ${booking.date} has been REJECTED. Please contact support.`,
    //     from: process.env.TWILIO_PHONE_NUMBER,
    //     to: +916301619673,
    //   });
    // }

    let phone = booking.customerPhone.toString().replace(/\D/g, ""); // remove spaces/non-digits

    if (phone.length === 10) {
      phone = `+91${phone}`; // add country code correctly
    }

    // ✅ Validate format strictly
    if (!phone.match(/^\+91[6-9]\d{9}$/)) {
      console.log("❌ Invalid Phone:", phone);
      return res.status(400).json({
        success: false,
        message:
          "Invalid phone number stored (must be 10-digit Indian number).",
      });
    }

    // ✅ Send Approved SMS
    if (status === "approved") {
      await client.messages.create({
        body: `✅ Hello ${booking.customerName}, your booking with ${booking.guide.name} on ${booking.date} has been APPROVED.`,
        from: "+18783780614", // Your Twilio number
        to: phone,
      });
    }

    // ❌ Send Rejected SMS
    if (status === "rejected") {
      await client.messages.create({
        body: `❌ Hello ${booking.customerName}, your booking with ${booking.guide.name} on ${booking.date} has been REJECTED.`,
        from: "+18783780614", // Your Twilio number
        to: phone,
      });
    }
    res.json({ success: true, booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
