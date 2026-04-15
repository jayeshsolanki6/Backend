import jwt from 'jsonwebtoken'
import User from '../models/user.model.js'


export const protectedRoute = (req, res, next)=>{
    try {
        const token = req.cookie.jwt;
    
        if(!token){
            return res.status(401).json({message : "Unauthorized - No Token Provided"})
        }
    
        const decoded = jwt.verify(token, process.env.JWT_SECTET);
    
        if(!decoded){
            return res.status(401).json({message : "Unauthorized - Invalid Token"})
        }
    
        const user = User.findOne({_id : decoded.userId}).select("-password")
    
        if(!user){
            return res.status(401).json({message : "Unauthorized - User Not Found"})
        }
    
        req.user = user;
        next();
        
    } catch (error) {
        console.log("Error in protectedRoute Middleware: ",error.message);
        res.status(500).json({message:"Internal server error"});
    }
}