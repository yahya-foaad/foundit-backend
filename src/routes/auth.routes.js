import { Router } from "express";
import { register, login } from "../controllers/auth.controller.js";
import Upload from "../middleware/upload.middleware.js";
const router = Router();
router.post("/register", Upload.single("image"), register);
router.post("/login", login);

export default router;
