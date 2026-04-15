import {Router} from 'express'
import authMiddleware from '../middleware/auth.middleware.js'

const privateRouter = Router()

privateRouter.get("/dashboard", authMiddleware, (req, res)=>{
    res.status(200).send({
        message : `Welecome to dashboard ${req.user.name}`
    })
})

export default privateRouter