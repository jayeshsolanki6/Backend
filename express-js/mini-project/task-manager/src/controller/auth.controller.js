export const login = (req, res)=>{
    if(!req.body || !req.body.username){
        res.status(400).send({error: "username is required"})
        return;
    }

    const username = req.body.username
    req.session.user = {username}
    res.cookie("username", username, {
        maxAge : 60*60*24*1000
    })
    res.status(200).send({message: "Login Successful", username})
}


export const logout = (req, res)=>{
    res.clearCookie("username")
    req.session.destroy((err)=>{
        if(err){
            return res.status(500).send({error : "error logging out"})
        }
    })
    res.send({message : "Logout Successful"})
}