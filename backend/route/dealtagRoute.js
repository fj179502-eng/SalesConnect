import express from "express";
const router=express.Router();
import { addDealTag,getAllDealTag,getDealTag,updateDealTag,deleteDealTag } from "../controller/dealtagController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/rolesMiddleware.js";

router.post("/",verifyToken,allowRoles("admin"),addDealTag);
router.get("/",verifyToken,allowRoles("admin"),getAllDealTag);
router.get("/:id",verifyToken,allowRoles("admin"),getDealTag);
router.put("/:id",verifyToken,allowRoles("admin"),updateDealTag);
router.delete("/:id",verifyToken,allowRoles("admin"),deleteDealTag);

export default router;