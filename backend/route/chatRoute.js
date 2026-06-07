import express from "express";
const router = express.Router();
import { addChat, getAllChat, getChat, updateChat, deleteChat } from "../controller/chatController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";

router.post("/", verifyToken, allowRoles("admin"), addChat);
router.get("/", verifyToken, allowRoles("admin"), getAllChat);
router.get("/:id", verifyToken, allowRoles("admin"), getChat);
router.put("/:id", verifyToken, allowRoles("admin"), updateChat);
router.delete("/:id", verifyToken, allowRoles("admin"), deleteChat);

export default router;