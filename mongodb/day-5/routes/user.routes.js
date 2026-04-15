import {Router} from 'express'
import User from '../model/user.model.js'

const router = Router()

// 1. Create

router.post("/users", async (req, res)=>{
    // get the data from request body
    const {name, age, weight} = req.body;

    try {
        const newUser = new User({name, age, weight})

        await newUser.save()
        res.status(201).send({
            success : true,
            data : newUser,
            message : "User created succesfully"
        })
        
    } catch (error) {
        res.status(500).send({
            success : false,
            message : error.message
        })
    }
})

// 2. Read

router.get("/users", async (req, res)=>{
    try {
        const userData = await User.find()
        res.status(200).send({
            success : true,
            data : userData
        })
        
    } catch (error) {
        res.status(500).send({
            success : false,
            message : error.message
        })
    }
})

// 3. Update

router.put("/update-users/:id", async (req, res)=>{
    const userId = req.params.id
    const {name, age, weight} = req.body

    try {
        const updatedUser = await User.findByIdAndUpdate(userId, {name, age, weight}, {new: true, runValidators : true})

        if(!updatedUser){
            res.status(401).send({
                success : false,
                message : "user id not found"
            })
            return;
        }
        res.status(201).send({
            success : true,
            message : updatedUser
        })

    } catch (error) {
        res.status(500).send({
            success : false,
            message : error.message
        })
    }
})

// 4. Delete

router.delete("/delete-users/:id", async (req, res)=>{
    const userId = req.params.id
    try {
        const deletedUser = await User.findByIdAndDelete(userId)

        if(!deletedUser){
            res.status(401).send({
                success : false,
                message : "user id not found"
            })
            return;
        }
        res.status(201).send({
            success : true,
            message : deletedUser
        })
    } catch (error) {
        res.status(500).send({
            success : false,
            message : error.message
        })
    }
})

export default router;