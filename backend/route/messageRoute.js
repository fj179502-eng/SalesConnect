import express from "express";
const router = express.Router();
import { addMessage, getAllMessage, getMessage, updateMessage, deleteMessage, getMessagesByChatId } from "../controller/messageController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";

router.post("/", verifyToken, allowRoles("admin"), addMessage);
router.get("/", verifyToken, allowRoles("admin"), getAllMessage);
router.get("/:id", verifyToken, allowRoles("admin"), getMessage);
router.get("/chat/:chat_id", getMessagesByChatId);
router.put("/:id", verifyToken, allowRoles("admin"), updateMessage);
router.delete("/:id", verifyToken, allowRoles("admin"), deleteMessage);

export default router;