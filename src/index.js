import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import { app } from "./app.js";
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./db/index.js";

connectDB()
    .then(() => {
        app.listen(process.env.PORT || 5000, () => {
            console.log(
                `Server is running at port: ${process.env.PORT || 5000}`
            );
        });
    })
    .catch((err) => {
        console.error("MongoDB connection failed!!!", err);
    });