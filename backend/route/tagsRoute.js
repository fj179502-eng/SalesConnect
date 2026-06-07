import express from "express";
const router=express.Router();
import { addTag,getAllTag,getTag,updateTag,deleteTag } from "../controller/tagsController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/rolesMiddleware.js";

router.post("/",verifyToken,allowRoles("admin"),addTag);
router.get("/",verifyToken,allowRoles("admin"),getAllTag);
router.get("/:id",verifyToken,allowRoles("admin"),getTag);
router.put("/:id",verifyToken,allowRoles("admin"),updateTag);
router.delete("/:id",verifyToken,allowRoles("admin"),deleteTag);

export default router;