
import { Router } from "express";

import auth from "../middleware/auth.middleware.js";
import authorize from "../middleware/authorize.middleware.js";

import { change_role } from "../controllers/admin/change_role.controller.js";
import { change_status } from "../controllers/admin/change_status.controller.js";

import {
  get_all_users,
  get_single_user,
  delete_user,
} from "../controllers/admin/user.controller.js";

import {
  get_all_fakeitems,
  get_single_fakeitem,
  change_fakeitem_status,
} from "../controllers/admin/admin_fakeitem.controller.js";

import { get_all_reports } from "../controllers/admin/get_all_reports.controller.js";
import { change_report_status } from "../controllers/admin/change_report_status.controller.js";
import { get_single_report } from "../controllers/admin/get_single_report.controller.js";

const router = Router();

// Authentication + Admin Authorization
router.use(auth, authorize("admin"));

// USERS
router.get("/users", get_all_users);
router.get("/users/:id", get_single_user);
router.delete("/users/:id", delete_user);
router.patch("/users/:id/role", change_role);
router.patch("/users/:id/status", change_status);

// REPORTS
router.patch("/reports/:id/status", change_report_status);
router.get("/reports/:id", get_single_report);
router.get("/reports", get_all_reports);

// FAKE ITEMS
router.get("/fake-items", get_all_fakeitems);
router.get("/fake-items/:id", get_single_fakeitem);
router.patch("/fake-items/:id/status", change_fakeitem_status);

export default router;
