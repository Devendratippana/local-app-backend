import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    guide: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guide",
      required: true,
    },
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    date: { type: String, required: true }, // could use Date type too
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "completed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
