import  mongoose from "mongoose";
import { Schema } from "mongoose";

export  type IUser ={
    username:string;
    email:string;
    password:string;
    bio?:string;
    profilePicture?:string;
    followers:mongoose.Types.ObjectId[];
    following:mongoose.Types.ObjectId[];
}

const userSchema = new Schema<IUser>({
    username:{type:String,required:true,unique:true,trim:true},
    email:{type:String,required:true,unique:true,lowercase:true},
    password:{type:String,required:true},
    bio:{type:String,default:""},
    profilePicture:{type:String,default:""},
    followers:[{type:Schema.Types.ObjectId,ref: "User"}],
    following:[{type:Schema.Types.ObjectId,ref: "User"}]
},
{timestamps:true}
)


export default mongoose.model<IUser>("User",userSchema)