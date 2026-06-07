import express from "express";
const router = express.Router();
import { addContact, getAllContact, getContact, updateContact, deleteContact } from "../controller/contactController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";

router.post("/", verifyToken, allowRoles('admin'), addContact);
router.get("/", verifyToken, allowRoles('admin'), getAllContact);
router.get("/:id", verifyToken, allowRoles('admin'), getContact);
router.put("/:id", verifyToken, allowRoles('admin'), updateContact);
router.delete("/:id", verifyToken, allowRoles('admin'), deleteContact);

export default router;