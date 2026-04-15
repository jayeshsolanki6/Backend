import { model, Schema } from "mongoose";
import bcrypt from "bcrypt"

const userSchema = new Schema({
    username : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    date : {
        type : Date,
        default : Date.now()
    }
}, {timestamps :  true})

userSchema.pre("save" , async function () {
    if(!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password , 10);
})

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}

export const User = model("User", userSchema);