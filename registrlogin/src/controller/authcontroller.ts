
import { type Request, type Response} from 'express';
import User from "../model/schema.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const SECRET_KEY = "mysecretkey";

export const regUser = async(req:Request,res:Response)=>{
    try{
        const userData = req.body;

        if(!userData.name || !userData.email || !userData.password){
            return res.status(400).json({
                message:"all fields are mandatory"
            })  
           }

           const existUser =await User.findOne({email:{$eq:userData.email}})
           if(existUser){
            return res.status(400).json({
                message:"user already exist"
            })
           }
           const hashPassword = await bcrypt.hash(userData.password,10)
           const user = await User.create({
            ...userData,
            password:hashPassword
           })
           res.status(201).json({
            message:"user registered successfully",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
           })

    }catch(error){
        res.status(500).json({
            message:'something went wrong',
            error
        })
    }
}

//login
export const loginUser = async(req:Request,res:Response)=>{
    try{
            const userData = req.body;
    const user =await User.findOne({email:{$eq:userData.email}})

    if(!user){
      return  res.status(400).json({
            message:"user not found"
        })
    }
    const isMatch = await bcrypt.compare(userData.password, user.password)

    if(!isMatch){
        return res.status(400).json({
            message:"invalid password"
        })
    }
    const token = jwt.sign({_id:user._id,email:user.email},SECRET_KEY,{expiresIn:"1d"})
    res.status(200).json({
        message:"login successfull",
        token
    })
    }catch(err){
        res.status(500).json({
            message:"something went wrong",
            err
        })
}

}