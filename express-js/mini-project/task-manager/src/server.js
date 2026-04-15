import express from 'express'
import session from 'express-session'

import authRoute from './routes/auth.routes.js'
import taskRoute from './routes/task.routes.js'

const app = express()
app.use(express.json())
// sessionn with configuration setting
app.use(session({
    secret: "secret-key",
    saveUninitialized: false,
    resave: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly: true,
        secure: false
    }
}))

app.get("/", (req, res) => {
    res.send("Welecome to task manager API.")
    // console.log(req.session);
    // console.log(req.session.id);
    
})

app.use("/auth", authRoute)
app.use("/task", taskRoute)

app.listen(8080, () => {
    console.log("server is running on port 8080");
})