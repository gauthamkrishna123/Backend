import mongoose from "mongoose"

const connectDb = async () => {
    try{
        await
        mongoose.connect("mongodb://localhost:27017/users");
        console.log("mongoDB connected");
        
    }catch(error){
        console.log("database connection failed",error);
        
    }
}

export default connectDb