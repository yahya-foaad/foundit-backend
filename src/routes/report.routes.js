import { Router } from "express";
import auth from "../middleware/auth.middleware.js";
import { get_my_reports } from "../controllers/user/get_my_reports.controller.js";

const router = Router();

router.get("/mine", auth, get_my_reports);

export default router;
