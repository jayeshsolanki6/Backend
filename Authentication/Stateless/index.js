import express from 'express'
import dotenv, { config } from 'dotenv'
import mongoose from 'mongoose'


import userRoutes from './routes/user.routes.js'
import privetRoutes from "./routes/privet.routes.js"

dotenv.config()
const PORT = process.env.PORT;
const app = express()

app.use(express.json())

app.get("/", (req, res)=>{
    res.send("Learning jwt....")
})

await mongoose.connect(process.env.MONGO_URI)
.then(()=>(console.log("Database connscted Successfully!!")))
.catch((error)=>(console.log("Erroe Connecting Database!!\nError:", error.message)))

app.use("/", userRoutes);
app.use("/privet", privetRoutes)
app.listen(PORT, ()=>{
    console.log("Server started on port ", PORT, ".");
})