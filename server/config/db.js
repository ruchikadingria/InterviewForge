import mongoose from "mongoose";
import dotenv from "dotenv";

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Successfully!!");
        return conn;
    }
    catch (error) {
        console.log("MongoDB Connection Failed:", error.message);
        throw error;
    }
}

export default connectDB;
