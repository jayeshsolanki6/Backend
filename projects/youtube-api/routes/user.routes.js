import { Router } from 'express';
import bcrypt from "bcrypt"


import { upload } from '../middlewares/upload.middleware.js';
import { uploadImage } from '../utils/cloudinary.util.js';
import User from '../models/user.models.js'

const router = Router();

router.post("/signup", upload.single('profile'), async (req, res)=>{
    const { channelName, email, phone, password, logoId} = req?.body;
    
    const userAlreadyExist = await User.findOne({ $or : [{email}, {phone}]});
    if(userAlreadyExist){
        return res.send({
            message : "User already exist with email/phone"
        })
    }

    const uploadedImage = await uploadImage(req.file.buffer);

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
        channelName,
        email,
        phone,
        password : hashedPassword,
        logoUrl : uploadedImage.secure_url,
        logoId : uploadedImage.public_id
    })
    await newUser.save();

    res.json({
        message : "User Created Successfully",
        newUser
    })

})

export default router;
  
