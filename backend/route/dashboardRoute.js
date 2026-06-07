import express from "express"
const router = express.Router();
import { getDashboard } from "../controller/dashboardController.js";

router.get("/", getDashboard);
export default router;