import express from 'express'
import dotenv from 'dotenv'
import session from 'express-session';

import userRouter from './routers/user.routers.js';
import taskRouter from './routers/task.routes.js'
import { connectDB } from './config/db.js';

dotenv.config()

const PORT = process.env.PORT;
const app = express()

app.use(express.json())

//session config
app.use(session({
    secret : process.env.SESSION_SECRET,
    saveUninitialized : true,
    resave : false,
    cookie : {
        maxAge : 1000*60*10
    }
}))
 
app.get("/", (req, res)=>{
    res.send("HEllO........");
})

app.use("/user", userRouter)
app.use("/task", taskRouter)

connectDB()
.then(()=>{
    app.listen(PORT, ()=>{
        console.log("Server started on PORT 8000.");
    })
})

