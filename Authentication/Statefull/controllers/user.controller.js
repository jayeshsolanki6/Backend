import { registerUser, loginUser } from "../services/user.services.js"

export const signup = async (req, res)=>{
    const {username, password} = req.body
    try {
        const user = await registerUser(username, password)
        res.status(201).send({
            success : true,
            message : `${user.username} registered successfully!`,
            data : user
        })
    } catch (error) {
        res.status(500).send({
            success : false,
            message : "error signing up",
            error : error.message
        })
    }
}

export const login = async (req, res)=>{
    if(!req.body || !req.body.username || !req.body.password){
        return res.send({error : "Username and password are missing."})
    }
    
    const {username, password} = req.body;
    try {
        const user = await loginUser(username, password);

        // save user id in session 
        req.session.userID = user._id;

        res.status(201).send({
            success : true,
            message : `Login successfull!`
        })
    } catch (error) {
        res.status(500).send({
            success : false,
            message : "error Logning in",
            error : error.message
        })
    }
}

export const logout = (req, res)=>{
    req.session.destroy((error)=>{
        if(error){
            res.status(500).send({
                success : false,
                message : "Error logging out",
                error : error.message
            })
            return;
        }
        res.status(200).send({
            success : true,
            message : `Logges out successfull!`
        })
    })
}