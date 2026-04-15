import { readData, writeData } from "../utils/data.utils.js"

export const getAllTask = (req, res)=>{
    const data = readData()
    res.send(data.filter(task => task.username === req.session.user.username))
}

export const createTask = (req, res)=>{
    if(!req.body || !req.body.title || !req.body.description){
        return res.send({error : "Task title and description are missing."})
    }
    const {title, description} = req.body
    const task = {
        "id" : Date.now(),
        "username" : req.session.user.username,
        "title" : title,
        "description" : description
    }
    writeData(task)
    res.status(200).send({message: "Task created successfully."})
}


