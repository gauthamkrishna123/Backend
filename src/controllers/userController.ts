import User from "../models/user.js";
import express, {type Request, type Response} from "express"

export const createUser = async(req:Request,res:Response)=>{
    try{
        const userData = req.body;
        const user = await User.create(userData)

        res.status(200).json({
            message:"user created successfully",
            user
        })
    }catch(err){
        res.status(500).json({
            message:err
        })
        
    }
};

export const getUser = async(req:Request,res:Response)=>{
    try{
        const users = await User.find()

        res.status(200).json({
            users
        })
    }catch(error){
        res.status(500).json({
            message:error
        })
    }
};