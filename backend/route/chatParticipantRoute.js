import express from "express";
const router = express.Router();
import { addChatParticipant, getAllChatparticipant, getChatparticipant, updateChatParticipant, deleteChatparticipant } from "../controller/chatParticipantController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";

router.post("/", verifyToken, allowRoles("admin"), addChatParticipant);
router.get("/", verifyToken, allowRoles("admin"), getAllChatparticipant);
router.get("/:id", verifyToken, allowRoles("admin"), getChatparticipant);
router.put("/:id", verifyToken, allowRoles("admin"), updateChatParticipant);
router.delete("/", verifyToken, allowRoles("admin"), deleteChatparticipant);

export default router;