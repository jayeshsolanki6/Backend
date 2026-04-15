import express from 'express'
import connectDB from './db.js';
import router from './routes/user.routes.js';

const app = express()
app.use(express.json())
//connect to DB
connectDB()

app.use("/api", router)
app.get("/", (req, res)=>{
    res.send("hello mongoos");
})

app.listen(8000, ()=>{
    console.log("server started on port 8000.");
})


// will use in this project
// express, mongoos, mongodb