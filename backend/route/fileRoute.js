import express from "express";
const router = express.Router();
import { addFile, getAllFile, getFile, updateFile, deleteFile } from "../controller/fileController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";

router.post("/", verifyToken, allowRoles("admin"), addFile);
router.get("/", verifyToken, allowRoles("admin"), getAllFile);
router.get("/:id", verifyToken, allowRoles("admin"), getFile);
router.put("/:id", verifyToken, allowRoles("admin"), updateFile);
router.delete("/:id", verifyToken, allowRoles("admin"), deleteFile);

export default router;