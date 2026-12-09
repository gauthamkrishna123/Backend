
import bcrypt from "bcrypt"
import express,{type Request, type Response} from "express"
import User from "../models/Users.js"  //we can use any name because default export
import { generatetoken } from "../utils/generatetoken.js"

export const register = async (req:Request,res:Response):Promise<void>=>{
    try{
        const {username,email,password} = req.body;

        if (!username || !email || !password){
            res.status(400).json({
                message:"all fields are required"
            })
            return
        }
        const exist = await User.findOne({$or:[{email},{username}]});
        if(exist){
            res.status(400).json({
                message:"username or email alredy exist"
            })
            return
        }
        const hashedPassword = await bcrypt.hash(password,10)
        const user = await User.create({username,email,password:hashedPassword})
        res.status(201).json({
            message:"user regestered",
             token:generatetoken,
            user:{
               id:user.id,
               username:user.username,
               email:user.email

            }
        })
    }catch(er){
        res.status(500).json({
            message:"registration failed",er
        })
    }
}

//login

export const login = async (req:Request,res:Response):Promise<void>=>{
    try{
            const { email , password} = req.body;
    const user = await User.findOne({email})

    if(!user || !(await bcrypt.compare(password,user.password))){
        res.status(400).json({
            message:"invalid username or password"
        })
        return
    }
    res.status(201).json({
        message:"login successfull",
        token:generatetoken(user.id),
        user:{id:user.id,username:user.username,email:user.email}
    })
    }catch(err){
        res.status(500).json({
            message:"login failed",err
        })
        
    }

}

//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YjE3YTU5MTcyNzIyMDI2ZWFmOTYxYjkiLCJpYXQiOjE3OTY3MTE4MzgsImV4cCI6MTc5NzMxNjYzOH0.tx6UNNwIcTmxtbC6VofmB79RLpzty03E3dTHTEpZuQY
//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YjE3YTVkZjcyNzIyMDI2ZWFmOTYxYmEiLCJpYXQiOjE3OTY3MTE5MzYsImV4cCI6MTc5NzMxNjczNn0.RfZSxdYZc4X_nt_YSGSs4DS4JX9MrPRp8x6PaxlGHxg