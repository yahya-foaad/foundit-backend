import { Router } from "express";
import { register, login } from "../controllers/auth.controller.js";
import Upload from "../middleware/upload.middleware.js";
import {
  loginLimiter,
  registerLimiter,
} from "../middleware/rateLimit.middleware.js";

const router = Router();

router.post("/register", registerLimiter, Upload.single("image"), register);
router.post("/login", loginLimiter, login);

export default router;
