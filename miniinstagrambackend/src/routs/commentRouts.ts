import express from "express"
import { protect } from "../middlewares/authmiddleware.js";
import { createComment, getComments } from "../controller/commentController.js";

const router = express.Router();

router.post("/comment/:id",protect,createComment)
router.get("/get/:id",protect,getComments)
export default router