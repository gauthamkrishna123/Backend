// import userRout from "./routs/userrouts.js"
// import { connectDB } from "./config/db.js"
// import  express,{ type Application } from "express"
// import dotenv from "dotenv"

// const app:Application = express()
// dotenv.config()
// app.use(express.json())
// connectDB()

// app.use("/api",userRout)
// const port:number =Number(process.env.PORT) || 4000
// app.listen(port,()=>{
//     console.log(`SERVER RUNNING ON PORT 4000`);
    
// } )



import dotenv from "dotenv";
dotenv.config({ path: "../.env" });

import express, { type Application } from "express";
import authRout from "./routs/authrouts.js";
import userRout from "./routs/userrout.js"
import postRout from "./routs/postRout.js"
import commentRout from "./routs/commentRouts.js"
import { connectDB } from "./config/db.js";

const app: Application = express();

app.use(express.json());

connectDB();

app.use("/api", authRout);
app.use("/api",userRout);
app.use("/api/POST",postRout);
app.use("/api",commentRout)

const port = Number(process.env.PORT) || 4000;

app.listen(port, () => {
    console.log(`SERVER RUNNING ON PORT ${port}`);
});