import  mongoose  from 'mongoose';

const connectDB = async ()=> {
    try{
        await
        mongoose.connect("mongodb://localhost:27017/Register")
        console.log("mongoDB connected successfully");
        
    }catch(error){
        console.log("mongoDB not connected",error);
        
    }
}

export default connectDB