import dotenv from "dotenv"
import express from "express"
import connectDB from "./config/db.js"
import taskRouter from "./routs/taskrouts.js"
// import cors from "cors"
dotenv.config()

const app=express();
app.use(express.json())

connectDB();

app.use("/api",taskRouter)

app.get("/",(req,res)=>{
    res.status(200).json({
        message:"task manager api is running"
    })
});

const port:number = Number(process.env.PORT)

app.listen(port,()=>{
    console.log("server runnig on port",port);
    
})