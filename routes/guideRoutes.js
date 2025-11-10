import express from "express";
import Guide from "../models/Guide.js";

const router = express.Router();

// GET all guides (Public Route)
router.get("/", async (req, res) => {
  try {
    const guides = await Guide.find();

    return res.json({
      success: true,
      guides,
    });
  } catch (error) {
    return res.json({
      success: false,
      error: "Something went wrong while fetching guides",
    });
  }
});

export default router;
