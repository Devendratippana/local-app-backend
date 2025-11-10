import "dotenv/config";
import mongoose from "mongoose";
import Guide from "../models/Guide.js";

const seed = [
  {
    name: "Rakesh Sharma",
    city: "Jaipur",
    experience: 6,
    languages: ["Hindi", "English"],
    pricePerDay: 1200,
    phone: "9876543210",
    rating: 4.7,
  },
  {
    name: "Maria D'Souza",
    city: "Goa",
    experience: 4,
    languages: ["English", "Konkani"],
    pricePerDay: 1500,
    phone: "9876540000",
    rating: 4.9,
  },
  {
    name: "Imran Khan",
    city: "Agra",
    experience: 5,
    languages: ["Hindi", "English", "Urdu"],
    pricePerDay: 1100,
    phone: "9898989898",
    rating: 4.6,
  },
  {
    name: "Ananya Verma",
    city: "Jaipur",
    experience: 3,
    languages: ["Hindi", "English"],
    pricePerDay: 900,
    phone: "9811122233",
    rating: 4.4,
  },
];

await mongoose.connect(
  "mongodb+srv://devendranaga143_db_user:Devendra%40595@cluster1.z5hojkz.mongodb.net/guide-db"
);
await Guide.deleteMany({});
await Guide.insertMany(seed);
console.log("Seeded guides:", seed.length);
await mongoose.disconnect();
