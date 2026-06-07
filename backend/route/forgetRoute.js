import express from "express";
import { forgetPassword } from "../controller/forgetController.js";
const router = express.Router();
router.post("/", forgetPassword);
export default router;