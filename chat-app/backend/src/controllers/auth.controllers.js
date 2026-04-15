import bcrypt from 'bcryptjs'

import User from '../models/user.model.js'
import { generateToken } from '../utils/utils.js'
import cloudinary from '../lib/cloudinary.js'

export const signup = async (req, res) => {
    const { email, fullName, password } = req.body;

    if (!email || !fullName || !password) {
        return res.status(400).json({
            message: "All fields are required"
        })
    }

    if (password.length < 6) {
        return res.status(400).json({
            message: "Password must be 6 char long."
        })
    }

    try {
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({
                message: "User already exixt with this email.",
                user: user
            })
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            email,
            fullName,
            password: hashedPassword
        });

        if (newUser) {
            await newUser.save();
            generateToken(newUser._id, res);

            res.status(201).json({
                _id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                profilePic: newUser.profilePic
            });
        } else {
            res.status(400).json({ message: "Invalid user data" });
        }
    } catch (error) {
        console.log("Error in signup controller: ", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ message: "Invallid credentials." })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invallid credentials." })
        }
        generateToken(user._id, res);

        res.status(201).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic
        });

    } catch (error) {
        console.log("Error in login controller: ", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const logout = (req, res) => {
    try {
        res.cookie("JWT", "", {
            maxAge: 0
        });
        res.status(200).json({ message: "Logged out successfully." })

    } catch (error) {
        console.log("Error in logout controller: ", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const updateProfile = async (req, res) => {
    try {
        const { profilePic } = req.body
        const userId = req.user._id;

        if (!profilePic) {
            return res.status(400).json({ message: "Profile Pic is required." })
        }

        const response = await cloudinary.uploader.upload(profilePic);

        const updatedUser = await User.findByIdAndUpdate({ _id: userId }, { profilePic: response.secure_url }, { new: true });

        res.status(201).json({
            updatedUser
        });

    } catch (error) {
        console.log("Error in updatePorfile controller: ", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}