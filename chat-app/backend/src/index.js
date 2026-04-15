import express from 'express'
import cookieparser from 'cookie-parser'
import dotenv from 'dotenv'
import cors from 'cors'

import { connectDB } from './lib/db.js'
import authRoutes from './routes/auth.routes.js'
import messageRoutes from './routes/message.routes.js'


const app = express();

dotenv.config();

const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(cookieparser());

app.use(cors({
    origin : ['http://localhost:5173']
}))

app.get('/', (req, res)=>{
    res.send("Home..!.!.!.!.")
})

app.use('/api/auth', authRoutes);
app.use('/api/message', messageRoutes);

app.listen(PORT, ()=>{
    console.log(`Server started on PORT : ${PORT}.`);
    connectDB();
})