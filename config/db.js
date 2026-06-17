import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);

        console.log(`MongoDB Connected`);
    } catch (error) {
        console.log("Database Connection Error:", error.message);
        
    }
};

export default connectDB;