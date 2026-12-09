import { Router } from "express";
import update_user ,{get_profile}  from "../controllers/user/update_user.controller.js";
import upload from "../middleware/upload.middleware.js";
const router = Router();

router.get("/", get_profile);
router.put("/settings", upload.single("avatar"), update_user);

export default router;
