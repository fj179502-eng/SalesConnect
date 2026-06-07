import express from "express";
const router = express.Router();
import { register, login, getUsers, logout, refreshToken } from "../controller/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

router.post("/register", register);
router.post("/login", login);
router.post("/refresh-token", refreshToken);
router.post("/logout", logout);
router.get("/user", verifyToken, getUsers);

export default router;
