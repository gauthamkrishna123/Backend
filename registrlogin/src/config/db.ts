import  mongoose  from 'mongoose';

const connectDB = async ()=> {
    try{
        await
        mongoose.connect(process.env.DB_URL as string)
        console.log("mongoDB connected successfully");
        
    }catch(error){
        console.log("mongoDB not connected",error);
        
    }
}

export default connectDB