import Message from '../models/message.model.js'
import User from '../models/user.model.js'
import cloudinary from '../lib/cloudinary.js'

export const getUsersForSidebar = async (req, res)=>{
    
    try {
        const loggedInUserId = req.user._id
        const filteredUsers = User.find({_id : {$ne : loggedInUserId}}).select("-password");
        res.status(200).json(filteredUsers);

    } catch (error) {
        console.log("Error in getUsersForSidebar Controller: ",error.message);
        res.status(500).json({message:"Internal server error"});
    }
}

export const getMessage = async (req, res)=>{
    try {
        const userToChat = req.params.id 
        const myId = req.user._id

        const messages = await Message.find({
            $or : [
                {senderId : myId, reciverId : userToChat},
                {senderId : userToChat, reciverId : myId}
            ]
        })

        res.status(200).json(messages);

    } catch (error) {
        console.log("Error in getMessage Controller: ",error.message);
        res.status(500).json({message:"Internal server error"});
    }
}

export const sendMessage = async (req, res)=>{
    try {
        const {text, image} = req.body;
        const reciverId = req.params.id;
        const senderId = req.user._id;

        let imageUrl;
        if(image){
            const response = await cloudinary.uploader.upload(image);
            imageUrl = response.secure_url;
        }

        const newMessage = new Message({
            senderId,
            reciverId,
            text,
            image : imageUrl
        })

        await newMessage.save();

        //Implement SocketIO Here

        res.status(200).json(newMessage)

    } catch (error) {
        console.log("Error in sendMessage Controller: ",error.message);
        res.status(500).json({message:"Internal server error"});
    }
}