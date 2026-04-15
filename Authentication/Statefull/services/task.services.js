import { Task } from "../models/task.model.js";

export const saveTask = async (userID, title, description) => {
    const task = new Task({userID, title, description })
    return await task.save()
}

export const getTask = async (userID) => {
    const taskList = await Task.find({userID})
    return taskList;
}

export const removeTask = async (taskID) =>{
    const deletedTask = await Task.findByIdAndDelete(taskID);
    return deletedTask;
}