import Post from "../models/posts.js"
import Comment from "../models/comment.js"
import user from "../models/Users.js"
import type { AuthRequest } from "../middlewares/authmiddleware.js"
import type { Response } from "express"

export const createComment = async (req:AuthRequest,res:Response):Promise<void>=>{
    const {text} = req.body;
    const post = await Post.findById(req.params.id);

    if(!text){
        res.status(400).json({
            message:"comment text is required"
        })
        return;
    }
    if(!post){
        res.status(404).json({message:"post not found"})
        return;
    }

    const comment = await Comment.create({
        user:req.userId,
        post: post._id,
        text
    });

    const populated = await comment.populate("user", "username profilePicture")
    res.status(201).json(populated)
}

export const getComments = async(req:AuthRequest,res:Response):Promise<void>=>{
    const comments = await Comment.find({post:req.params.id})
    .populate("user","username profilePicture")
    .sort({createdAt: -1});

    res.json(comments)
}
