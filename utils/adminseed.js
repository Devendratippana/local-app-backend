import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/User.js";

const ADMIN_EMAIL = "admin@demo.com";
const ADMIN_PASSWORD = "Admin@123";

async function seedAdmin() {
  await mongoose.connect(
    "mongodb+srv://devendranaga143_db_user:Devendra%40595@cluster1.z5hojkz.mongodb.net/guide-db"
  );

  const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (existing) {
    console.log("✅ Admin user already exists:", ADMIN_EMAIL);
    await mongoose.disconnect();
    return;
  }

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);

  await User.create({
    name: "Admin",
    email: ADMIN_EMAIL.toLowerCase(),
    passwordHash,
    role: "admin",
  });

  console.log("🎉 Admin user created:");
  console.log("Email:", ADMIN_EMAIL);
  console.log("Password:", ADMIN_PASSWORD);

  await mongoose.disconnect();
}

seedAdmin();
