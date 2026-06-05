import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log("DB Connected:", conn.connection.host);
    } catch (error) {
        console.log("Error Connecting DB.");
        throw new Error("Something went wrong", error);
    }
}

export default connectDB;