import mongoose, { Schema } from "mongoose";

type TaskType = {
    title:string;
    description:string;
    completed:boolean;
}
const taskSchema = new Schema<TaskType>(
    {
        title:{
            type:String,
            required:[true,"task title is required"],
            trim:true
        },
        description:{
            type:String,
            trim:true
        },
        completed:{
            type:Boolean,
            default:false,
        },

    },
            {
            timestamps:true
        }
);

const Task = mongoose.model<TaskType>("Task",taskSchema)
export default Task;