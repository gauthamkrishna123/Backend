
import {type Request,type Response,type NextFunction } from "express";
import jwt from "jsonwebtoken";

export type AuthRequest = Request & {
  userId?: string;
};

export const protect = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const header = req.headers.authorization; // Get the Authorization header

  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Not authorized" });
    return;
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string //type assertion to ensure JWT_SECRET is treated as a string
    ) as unknown as {
      userId: string;
    };

    req.userId = decoded.userId;  //store the userId in the request object for later use

    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};


// import { type NextFunction, type Request,type Response } from "express";
// import jwt from "jsonwebtoken"

// export type AuthRequest = Request &{
//   userId?:string
// }

// export const protect = (req:AuthRequest,res:Response,next:NextFunction):void =>{
//   const header = req.headers.authorization;

//   if(!header?.startsWith("Bearer ")){
//     res.status(401).json({
//       message:"not authorized"
//     })
//   }
//   const token = header?.split(" ")[1] ;
//   try{
//     const decode = jwt.verify(
//       token,
//       process.env.JWT_SECRET as string
//     ) as unknown as {
//       userId:string
//     }
//     req.userId = decode.userId
//     next()
//   }catch(err){
//     res.status(401).json({
//       message:"invalid or expired token"
//     })
//   }
// }