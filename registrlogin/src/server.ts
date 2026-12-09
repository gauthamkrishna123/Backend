import express, { type Application } from "express"
import authrout from "./routes/authrout.js"
import connectDB from "./config/db.js";
import dotenv from "dotenv"
dotenv.config();
const app:Application=express();
connectDB()
app.use(express.json())

app.use("/api",authrout)

const port:number = Number(process.env.PORT)
app.listen(port,()=>{
    console.log("server running on port 3000");

})