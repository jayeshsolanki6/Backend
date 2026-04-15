import {Router} from 'express'
import {generateToken} from '../utils/token-utils.js'
const publicRouter = Router();

publicRouter.get("/generate-token", (req, res)=>{
    const token = generateToken()
    res.status(200).send({
        message : "token generated, save it for future use.",
        token: token
    })
})

publicRouter.get("/", (req, res)=>{
    res.status(200).send("Welcome to the home page")
})

export default publicRouter;