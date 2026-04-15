
export const validateSession = (req, res, next)=>{
    if(!req.session || !req.session.userID){
        res.status(401).send({
            success : false,
            message : "Unauthorize!! - Login required"
        })
        return ;
    }
    next();
}
