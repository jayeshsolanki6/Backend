import jwt from "jsonwebtoken";

export const authenticationToken = (req, res, next)=>{
    // const token = req.get('Authorization');
    const token = req.header('Authorization');

    if(!token){
        res.status(400).send({
            success : false,
            message : "Access Denied. No token provided."
        })
        return;
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next()
    } catch(error){
        res.status(400).send({
            success : false,
            message : "False token provided.",
            error : error
        })
    }
}
