import express,{type Application } from "express";
import connectDb from "./config/db.js";
import userRoute from "./routs/userRouts.js"

connectDb();

const app:Application = express();

app.use(express.json())

app.use("/api",userRoute)

app.listen(2000,()=>{
    console.log("running on port 2000");
    
})