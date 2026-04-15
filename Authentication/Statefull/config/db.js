import mongoose from 'mongoose'

export const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        // await mongoose.connect("mongodb://localhost:27017/task")
        console.log("Database connected successfully.");
        
    } catch (error) {
        console.error("DB connection failed", error.message);
        throw error;
    }
}