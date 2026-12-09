
import mongoose, { Schema } from "mongoose";

export interface Ipost extends Document {
    user:mongoose.Types.ObjectId;
    image:string;
    caption?:string;
    likes:mongoose.Types.ObjectId[];

}
const postSchema = new Schema <Ipost>({
    user:{type:Schema.Types.ObjectId,ref:"User",required:true},
    image:{type:String,required:true},
    caption:{type:String,default:""},
    likes:[{type:Schema.Types.ObjectId,ref:"User"}]

},
{timestamps:true}
)

export default mongoose.model<Ipost>("post",postSchema)