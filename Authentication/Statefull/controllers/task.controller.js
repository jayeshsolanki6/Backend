import { getTask, removeTask, saveTask } from "../services/task.services.js";

export const addTask = async (req, res)=>{
    const {title, description} = req.body;
    const userID = req.session.userID;

    try {
        const task = await saveTask(userID, title, description);
        res.status(201).send({
            success : true,
            message : "task created successfully!",
            data : task
        })
    } catch (error) {
        res.status(500).send({
            success : false,
            message : "Error creating task",
            error : error.message
        })
    }
}

export const fetchTask = async (req, res)=>{
    const userID = req.session.userID;

    try {
        const tasks = await getTask(userID)
        res.status(200).json(tasks)
    } catch (error) {
        res.status(500).send({
            success : false,
            message : "Error fetching task",
            error : error.message
        })
    }
}

export const deleteTask = async (req, res)=>{
    const taskID = req.params.taskID;
    try {
        const deletedTask = await removeTask(taskID)
        res.status(200).send({
            success : true,
            message : "Task deleted!",
            data : deletedTask
        })
    } catch (error) {
        res.status(500).send({
            success : false,
            message : "Error deleting task",
            error : error.message
        })
    }
}