import  mongoose  from 'mongoose';

const connectDB = async (): Promise<void> =>{
    try{
        await mongoose.connect(process.env.MONGO_URL as string)
        console.log("mongo db connected");
        
    }catch(error){
        console.error("mongodb connection failed");
       // process.exit(1);
    }
}
export default connectDB