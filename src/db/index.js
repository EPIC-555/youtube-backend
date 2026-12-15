
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error(
                "MONGODB_URI is not set. Copy .envsample to .env and fill in your connection string."
            );
        }

        const connectionInstance = await mongoose.connect(
            `${process.env.MONGODB_URI}/${DB_NAME}`
        );

        console.log(
            `\n MongoDB connected successfully! 
            HOST: ${connectionInstance.connection.host}`
        );

    } catch (error) {
        console.error("MongoDB connection FAILED:", error.message);
        process.exit(1);
    }
};

export default connectDB;
