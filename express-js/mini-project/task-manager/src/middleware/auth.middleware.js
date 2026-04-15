export const authMiddleware = (req, res, next)=>{
    if(req.session && req.session.user){
        console.log("Authorized user😇")
        return next()
    }
    res.status(401).send({message : "Unauthorized: Please Login"})
}