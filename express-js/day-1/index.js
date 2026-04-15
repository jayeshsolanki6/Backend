import express from 'express'
import { data } from './data.js'
const app = express()
app.use(express.json())
// 1. get request (it is for fatching data from server)
app.get("/", (req, res)=>{
    res.status(200).send("Hello World")
    // res.status(200).send(req.query)
    // console.log(req);
    
})

 app.get("/api/v1/users", (req, res)=>{
    res.status(200)
    const {name} = req.query
    if(name){
        const newData = data.filter((user)=>{
            return user.name === name;
        })
        res.send(newData)
    }
    res.send(data)
 })

 app.get("/api/v1/users/:id", (req, res)=>{
    console.log(req.params)
    const newData = data.filter(user=>user.id === parseInt(req.params.id))
    res.send(newData)
 })


 // 2. post request (it is for sending data to server)

 app.post("/api/v1/users", (req, res)=>{
    const {name, displayname} = req.body
    const newUser = {
        id : data.length+1,
        name,
        displayname
    }
    data.push(newUser)
    res.status(201)
    res.send({
        "message":"user saved succesfully",
        "data" : newUser
    })
 })

 // 3. put request (update all fields)
 // 4. patch request (update specific field)
 // 5. delete request (delete data on server)
app.listen(8000, ()=>{
    console.log("App started on port 8000");
})