import express from "express";
const router = express.Router();
import { addActivityLog, getActivityLog, getAllActivityLog, updateActivityLog, deleteActivityLog } from "../controller/activityLogController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";

router.post("/", verifyToken, allowRoles("admin"), addActivityLog);
router.get("/", verifyToken, allowRoles("admin"), getAllActivityLog);
router.get("/:id", verifyToken, allowRoles("admin"), getActivityLog);
router.put("/:id", verifyToken, allowRoles("admin"), updateActivityLog);
router.delete("/:id", verifyToken, allowRoles("admin"), deleteActivityLog);

export default router;
