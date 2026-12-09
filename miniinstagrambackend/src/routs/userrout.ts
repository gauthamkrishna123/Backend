import { protect } from "../middlewares/authmiddleware.js";
import express,{ Router } from "express";
import { getProfile,updateProfile,followUser } from "../controller/usercontroller.js";
 const router= express.Router() 

router.put("/Profile",protect,updateProfile)
router.post("/:id/follow",protect,followUser)
router.get("/:id",protect,getProfile)

export default router