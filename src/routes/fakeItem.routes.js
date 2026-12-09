import express from "express";
import {
  get_all_fakeitems,
  get_my_fakeitems,
  get_single_fakeitem,
  create_fakeitem,
  update_fakeitem,
  delete_fakeitem,
} from "../controllers/user/user_fakeitem.controller.js";

import { create_fake_report } from "../controllers/user/createFakeReport.controller.js";
import Upload from "../middleware/upload.middleware.js";
import auth from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(auth);

router.get("/", get_all_fakeitems);
router.get("/my-items", get_my_fakeitems);
router.get("/:id", get_single_fakeitem);

router.post("/", Upload.array("image", 10), create_fakeitem);
router.put("/:id", Upload.array("image", 10), update_fakeitem);
router.delete("/:id", delete_fakeitem);

router.post("/:id/report", create_fake_report);

export default router;
