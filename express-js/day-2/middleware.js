import express from 'express'
const app = express()

function middleware1(req, res, next){
    console.log("1", res)
    next()
}

// 1. Global middleware
app.use(middleware1)

// 2. specific route middleware
function middleware2(req, res, next){
    console.log("2", res)
    next()
}
app.get("/middle", middleware2, (req, res)=>{
    res.send("specific middleware")
})

// 3. inbuild middleware
app.use(express.json())


app.get("/", (req, res)=>{
    res.status(200).send("Learning Middleware");
})

app.listen(8000, ()=>{
    console.log("server started on port 8000");
    
})
