import { Router } from "express";
import Guide from "../models/Guide.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, requireRole("admin", "editor"));

router.post("/", async (req, res) => {
  const g = await Guide.create(req.body);
  res.json({ success: true, item: g });
});

router.get("/:id", async (req, res) => {
  const g = await Guide.findById(req.params.id);
  res.json({ item: g });
});

router.put("/:id", async (req, res) => {
  const g = await Guide.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json({ success: true, item: g });
});

router.delete("/:id", async (req, res) => {
  await Guide.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
