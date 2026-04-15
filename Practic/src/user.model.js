import {model, Schema} from 'mongoose'

const userSchema = new Schema({
    username : {
        type : String,
        required : true
    },
    password : {
        type : String,
        required : true
    },
    email : {
        type : String,,
        required : true
    }, 
    rollNum : {
        type : Number,
        required : true
    }
})

const userModel = model("User", userSchema);

export default userModel;