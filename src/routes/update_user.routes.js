import { Router } from "express";
import { update_user } from "../controllers/update_user.controller.js";
import upload from "../middleware/upload.middleware.js";
const router = Router();

// PATCH /api/v1/profile/settings
router.patch("/settings", upload.single("image"), update_user);
export default router;