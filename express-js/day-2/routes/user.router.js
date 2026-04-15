import {Router} from 'express'

const userRouter = Router()

userRouter.get("/createUser", (req, res)=>{
    res.send("user created")
})
userRouter.get("/getAllUsers", (req, res)=>{
    res.send("all users data")
})
userRouter.get("/getUserById", (req, res)=>{
    res.send("user data by id")
})

export default userRouter;