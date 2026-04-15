import { Router } from "express";
import jwt from 'jsonwebtoken'

import { User } from "../models/user.model.js";

const router = new Router();

router.post("/signup", async (req, res)=>{
    const {username, password} = req.body
    try {
        const isUsed = await User.findOne({username})
        if(isUsed){
            return res.status(400).send({
                success : false,
                message : "username already used!!"
            })
        }
        const user = new User({username, password});
        await user.save()
        res.status(200).send({
            success: true,
            message : "user created successfully!",
            data : user
        })
    } catch (error) {
        res.status(500).send({
            success: false,
            error : error.message
        })
    }
})

router.post("/login", async (req, res)=>{
    const {username, password} = req.body
    try {
        const user = await User.findOne({username})

        if(!user || await user.comparePassword(password)){
            res.status(400).send({
                success : false,
                message : "Invalid username or password!"
            })
            return;
        }
        
        const token = jwt.sign({id:user._id, username:username}, process.env.JWT_SECRET, {expiresIn : "1h"})

        res.status(200).send({
            success : true,
            maessage : "Login Successful",
            token
        })
    } catch (error) {
        res.status(500).send({
            success: false,
            error : error.message
        })
    }
})
export default router;