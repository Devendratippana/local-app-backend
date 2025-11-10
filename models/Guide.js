import mongoose from "mongoose";

const guideSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    city: { type: String, required: true, index: true },
    experience: { type: Number, default: 1 },
    languages: { type: [String], default: [] },
    pricePerDay: { type: Number, required: true },
    phone: { type: String, required: true },
    rating: { type: Number, min: 0, max: 5, default: 4.5 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Guide", guideSchema);
