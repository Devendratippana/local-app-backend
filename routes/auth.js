import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = Router();

router.post("/login", async (req, res) => {
  let { email, password } = req.body;
  email = email.trim().toLowerCase();

  const user = await User.findOne({ email });
  if (!user)
    return res.status(401).json({ error: "Invalid email or password" });

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch)
    return res.status(401).json({ error: "Invalid email or password" });

  // Create JWT token
  const token = jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    "local-guide-token",
    { expiresIn: "30d" }
  );

  res.json({ token, user: { id: user._id, name: user.name, role: user.role } });
});

export default router;
