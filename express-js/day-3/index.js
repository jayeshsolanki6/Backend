import express from 'express'
import cookieParser from 'cookie-parser'

const app = express()
// app.use(cookieParser('secure')) //for signed cookies
app.use(cookieParser())

app.get('/', (req, res)=>{
    // res.cookie("key", "value", {
    //     maxAge : 1000 * 60
    // })
    res.cookie("name", "express", {
        maxAge : 1000 * 600,
        // signed :true
    })
    
    res.send("cookies saved for 60 sec.")
})

app.get("/about", (req, res)=>{
    // console.log(req.cookies) // undefined
    // console.log(req.headers.cookie) // plain string
    console.log("Cookies", req.cookies) // after using cookie-parser middleware, will recive in JSON formet
    res.send({about : "About Page", cook : req.cookies})
})

app.get("/product", (req, res)=>{
    if(req.cookies.name && req.cookies.name === "express"){
        res.send({
            id : 10,
            name : "Jayesh"
        })
    }
    else{
        res.send("Unauthorized Access")
    }
})


app.listen(8000, ()=>{
    console.log("Server started on PORT 8000.")
})