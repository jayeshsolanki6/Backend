import {validateToken} from '../utils/token-utils.js'

const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization
    // const token = req.headers['authorization']
    if(token && validateToken(token)){
        req.user = {name : "Jayesh", id:1}
        next()
    }
    else{
        res.status(401).send("Unauthorized: invalid or missing token")
    }
}

export default authMiddleware