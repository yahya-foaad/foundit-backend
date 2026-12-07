import { Router } from "express";
// import { authorize } from "../middleware/authorize.middleware.js";
import { change_role } from "../controllers/change_role.controller.js";
import { change_status } from "../controllers/change_status.controller.js";
import {
  get_all_users,
  get_single_user,
  delete_user,
} from "../controllers/user.controller.js";
// import {
//   change_report_status,
// } from "../controllers/change_report_status.controller.js";
// import { get_all_reports } from "../controllers/get_all_reports.controller.js";

const router = Router();

// router.use( authorize("admin"));

router.get("/", get_all_users);
router.get("/users/:id", get_single_user);
// router.get("/reports", get_all_reports);
router.delete("/users/:id", delete_user);
router.patch("/users/:id/role", change_role);
router.patch("/users/:id/status", change_status);
// router.patch("/reports/:id/status", change_report_status);

export default router;