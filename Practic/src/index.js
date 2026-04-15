import express from 'express'
import mongoose from 'mongoose'
import cookieparser from 'cookie-parser'
import { GoogleGenAI } from "@google/genai";


import user from './auth.routes.js'
import userModel from './user.model.js';


const app = express();

app.use(express.json())
app.use(cookieparser())
app.get("/", (req, res) => {
    res.send("Home Page");
})

app.use(user);

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({apiKey : "AIzaSyAae72unmvFGIdIfwtdRbAEXFy6bD8odsQ"});

const getResponse = async (prompt) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash",
    contents: prompt,
  });
  return response.text;
}


const authMiddle = async (req, res, next) => {
    if (!req.cookies.username) {
        res.send("Login Please...")
        return;
    }
    const username = req.cookies.username
    try {
        const user = await userModel.findOne({ username })
        if (!user) { res.send("Login Please...") }
        next()
    } catch (error) {
        res.send(error.message);
    }
}

app.get('/chat/:prompt', authMiddle, async(req, res) => {
    const result = await getResponse(req.params.prompt);

    res.send({
        prompt: req.params.prompt,
        result
    })
})

await mongoose.connect("mongodb+srv://jayesh:1234@cluster0.oztjkvv.mongodb.net/?appName=Cluster0")
    .then(() => { console.log("DB connected") })
    .catch((err) => { console.log("error :", err) })

app.listen(8000, () => {
    console.log("Server Started on 8000.")
})

