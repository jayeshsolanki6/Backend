import { Router } from "express";
import userModel from "./user.model.js";

const route = Router();

route.post("/signup", async (req, res)=>{
    if(!req.body || !req.body.username || !req.body.password){
        res.status(400).send({message : "Required Username and password"})
            return;
    }
    const {username, password} = req.body;

    try {
        const user = new userModel({username, password});
        await user.save();
        res.status(200).json({
            message : "User Created",
            user : user
        })

    } catch (error) {
        res.status(700).send({
            message : "Something went wrong",
            error : error
        })
    }
})

route.post("/login", async (req, res)=>{
    if(!req.body || !req.body.username || !req.body.password){
        res.status(400).send({message : "Required Username and password"})
            return;
    }
    const {username, password} = req.body;
    try {
        const user = await userModel.findOne({username});
        
        if(!user){
            res.status(400).send({message : "User not found"})
            return;
        }
        if(user.password != password){
            res.status(400).send({message : "Invalid Username or password", user : user})
            return;
        }
        res.cookie("username", username, {
            maxAge : 1000*60*10,
            // httpOnly: true
        })
        res.send({message : `Login Successful ${username}`})
    } catch (error) {
    
        res.send({
            message : "something went worng",
            error
        })
    }
})

route.post('/logout', (req, res)=>{
    res.clearCookie("username");
    res.send("Logout Successfull...")
})
export default route;