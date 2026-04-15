import express from 'express'
import userRouter from './routes/user.router.js';

const app = express()

app.use("/api/v1/users", userRouter)

app.get("/", (req, res)=>{
    res.status(200).send("Front Page");
})

app.listen(8000, ()=>{
    console.log("server started on port 8000");
})
