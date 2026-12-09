import jwt from "jsonwebtoken"

export const generatetoken = (userId:string):string =>{
    return jwt.sign({userId},process.env.JWT_SECRET as string,{expiresIn:"7d"})
};

//reusable helper function