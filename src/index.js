import "dotenv/config"; // must be first so env vars exist before cloudinary.js runs
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import { app } from "./app.js";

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