import {type Response } from 'express';
import type{ AuthRequest } from "../middlewares/authmiddleware.js"
import Post from "../models/posts.js"
import User from "../models/Users.js"

export const createPost = async(req:AuthRequest,res:Response):Promise<void>=>{
    const {image,caption} = req.body;
    if(!image){
        res.status(400).json({
            message:"image url is required"
        })
    }
    const post = await Post.create({
        user:req.userId,
        image,
        caption
    });
    res.status(201).json(post)
}

export const getPost = async (req:AuthRequest,res:Response):Promise<void>=>{
    const posts =await Post.find()
    .populate("user","username profilePicture")
    .sort({createdAt:-1});
    res.status(201).json(posts)
}

export const getPosts = async (req:AuthRequest,res:Response):Promise<void>=>{
    const post = await Post.findById(req.params.id)
    .populate("user", "username profilePicture");

    if(!post){
        res.status(404).json({message:"post not found"})
    }
    res.json(post)
}

export const updatePost =async (req:AuthRequest,res:Response):Promise<void> =>{

    const post =await Post.findById(req.params.id);

    if(!post){
        res.status(404).json({message:"post not found"})
        return
    }

    if(post.user.toString() !== req.userId){
    return;
    }
    post.caption = req.body.caption ?? post.caption;
    post.image = req.body.image ?? post.image;
    await post.save()
    res.json(post)
}

export const deletePost = async (req:AuthRequest,res:Response):Promise<void>=>{
    const post = await Post.findByIdAndDelete(req.params.id)
    
     if(!post){
        res.status(404).json({
            message:"post not found"
        })
        return
     }
     if(post.user.toString() !== req.userId){
        res.status(403).json({
            message:"you can only delete your own post"
        })
        return;
     }
     res.status(201).json({
        message:"post deleted successfully"
     })
}

export const likePost = async (req:AuthRequest,res:Response):Promise<void>=>{
    const post =await Post.findByIdAndUpdate(req.params.id,
        {$addToSet:{likes:req.userId}},
        {new:true}
    );
    if(!post){
        res.status(404).json({
            message:"post not found"
        })
        return
    }
    res.json({message:"post liked",likes:post.likes.length})
}

export const unLikePost = async (req:AuthRequest,res:Response):Promise<void>=>{
    const post = await Post.findByIdAndUpdate(req.params.id,
        {$pull:{likes:req.userId}},
        {new:true}
    );
    if(!post){
        res.status(404).json({
            message:"post not found"
        })
        return;
    }
     res.json({message:"post unliked",likes:post.likes.length})

}