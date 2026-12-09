import {type Response } from "express";
import User from "../models/Users.js"
import type { AuthRequest } from "../middlewares/authmiddleware.js"

export const getProfile = async (req:AuthRequest,res:Response):Promise<void> =>{
    const user = await User.findById(req.params.id).select("-password");
    if(!user){
        res.status(404).json({message:"user not found"});
        return;
    }
    res.json(user)
};

export const updateProfile = async(req:AuthRequest,res:Response):Promise<void>=>{
    const user = await User.findById(req.userId);
    if (!user){
        res.status(404).json({
            message:"user not found"
        })
        return;
    }
    user.bio = req.body.bio ?? user.bio;
    user.profilePicture = req.body.profilePicture ?? user.profilePicture;
    await user.save();
    res.json({message:"profile updated",user})
}

export const followUser = async(req:AuthRequest,res:Response):Promise<void> =>{
    const target = await User.findById(req.params.id);
    const current = await User.findById(req.userId);

    if(!target || !current){
        res.status(404).json({
            message:"user not found"
        })
        return
    }
    if (target.id === current.id){
        res.status(404).json({
            message:"user not found"
        })
        return
    }
    await User.findByIdAndUpdate(target.id,{$addToSet:{followers:current._id}})
    await User.findByIdAndUpdate(target.id,{$addToSet:{following:target._id}})

    res.json({message:"user followed"})
}