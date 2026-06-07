import express from "express";
const router = express.Router();
import { addDeal, getAllDeal, getDeal, updateDeal, deleteDeal } from "../controller/dealController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";

router.post("/", verifyToken, allowRoles("admin"), addDeal);
router.get("/", verifyToken, allowRoles("admin"), getAllDeal);
router.get("/:id", verifyToken, allowRoles("admin"), getDeal);
router.put("/:id", verifyToken, allowRoles("admin"), updateDeal);
router.delete("/:id", verifyToken, allowRoles("admin"), deleteDeal);

export default router;
