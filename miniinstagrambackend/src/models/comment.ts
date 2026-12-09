
import mongoose, { Schema } from "mongoose";

export interface Icomment extends Document {
    post:mongoose.Types.ObjectId;
    user:mongoose.Types.ObjectId;
    text:string;
}

const commentSchema = new Schema<Icomment>({
    post:{type:Schema.Types.ObjectId,ref:"post",required:true},
    user:{type:Schema.Types.ObjectId,ref:"User",required:true},
    text:{type:String,required:true,trim:true}
},
{timestamps:true}
)
export default mongoose.model<Icomment>("Comment",commentSchema)