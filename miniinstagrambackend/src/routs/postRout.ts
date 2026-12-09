import { createPost, deletePost, getPost, getPosts, likePost, unLikePost, updatePost } from './../controller/postController.js';

import express from "express"
import { protect } from "../middlewares/authmiddleware.js";

const router = express.Router()

router.post("/",protect,createPost);
router.put("/up/:id",protect,updatePost)
router.get("/post",protect,getPost);
router.get("/:id",protect,getPosts);
router.delete("/:id",protect,deletePost);
router.post("/like/:id",protect,likePost);
router.post("/unlike/:id",protect,unLikePost)

export default router