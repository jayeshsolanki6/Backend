import express from 'express'
import dotenv from 'dotenv'

import connectDB from './config/db.config.js'
import userRoutes from './routes/user.routes.js'

dotenv.config()

const app = express()
 
const PORT = process.env.PORT || 5000

app.use(express.json());

app.use("/api/v1/user", userRoutes)

app.listen(PORT, async () => {
    await connectDB();
    console.log(`Server is running on port ${PORT}`)
})
 