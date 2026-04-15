import mongoose, { Schema } from "mongoose";

const taskSchema = new Schema({
    userID : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    title : {
        type : String,
        required : true
    },
    description : {
        type : String
    }
}, {timestamps : true})

export const Task = mongoose.model("Task", taskSchema);