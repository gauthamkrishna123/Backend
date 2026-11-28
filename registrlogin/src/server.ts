import express, { type Application } from "express"
import authrout from "./routes/authrout.js"
import connectDB from "./config/db.js";
const app:Application=express();
connectDB()
app.use(express.json())

app.use("/api",authrout)

app.listen(3000,()=>{
    console.log("server running on port 3000");
    
})