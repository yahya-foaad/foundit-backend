import { Router } from "express";
// import { authorize } from "../middleware/authorize.middleware.js";
import { change_role } from "../controllers/change_role.controller.js";
import {
  get_all_users,
  get_single_user,
  delete_user,
} from "../controllers/user.controller.js";

const router = Router();

// router.use( authorize("admin"));

router.get("/", get_all_users);
router.get("/:id", get_single_user);
router.delete("/:id", delete_user);
router.patch("/:id/role", change_role);

export default router;