import express from "express";
const router = express.Router();
import { addTransaction, getAllTransaction, getTransaction, updateTransaction, deleteTransaction } from "../controller/transactionsController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/rolesMiddleware.js";

router.post("/", verifyToken, allowRoles("admin"), addTransaction);
router.get("/", verifyToken, allowRoles("admin"), getAllTransaction);
router.get("/:id", verifyToken, allowRoles("admin"), getTransaction);
router.put("/:id", verifyToken, allowRoles("admin"), updateTransaction);
router.delete("/:id", verifyToken, allowRoles("admin"), deleteTransaction);

export default router;

