import { Router } from "express";
// import { protect, authorize } from "../middleware/auth.middleware.js";
import { change_role } from './../controllers/change_role.controller.js';

const router = Router();


// router.use(protect, authorize("admin"));

router.patch("/users/:id/role", change_role);

export default router;