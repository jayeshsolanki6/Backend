import express from 'express'
import privateRouter from './routes/private.routes.js'
import publicRouter from './routes/public.routs.js'
import fs from "fs"
import path from 'path'
import {fileURLToPath} from 'url'
import logMiddleware from './middleware/log.middleware.js';

const app = express() 
// Inbuild middleware
// app.use(express.json()) 

// Global Custom Middleware
app.use(logMiddleware)

// handles ES Module __dirname and __filename
// const __filename = fileURLToPath(import.meta.url)

// const __dirname = path.dirname(__filename)

// console.log("filename", __filename);
// console.log("dirnmae", __dirname);

// if(!fs.existsSync(path.join(__dirname, "logs"))){
//     fs.mkdirSync(path.join(__dirname, "logs"))
// }

// middleware to routes
app.use("/public", publicRouter)
app.use("/private", privateRouter)

app.listen("3000", ()=>{ 
    console.log("Server started on PORT 3000.")
})