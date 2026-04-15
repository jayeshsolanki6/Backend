import express from 'express'
import session from 'express-session'
import cookieParser from 'cookie-parser'

const app = express()

app.use(session({
    secret: "mysecret",
    saveUninitialized : false,
    resave: false,
    cookie : {
        maxAge : 1000*60*60*24
    }
}))
app.use(cookieParser("jayeshsolanki"))


app.get("/", (req, res)=>{
    // console.log(req.session);
    console.log("from /", req.session.id);
    res.send("Home page")
})

app.get("/login", (req, res)=>{
    req.session.user = {
        name : "jayesh",
        email : "jayesh9@gmial.com",
        age : 22
    }
    console.log("from login", req.session.id);
    
    res.send(`${req.session.user.name} is Logged in`)
})

app.get("/logout", (req, res)=>{
    req.session.destroy()
    res.send("Logged out")
})

app.listen(3000, ()=>{
    console.log("server started on 3000");
})