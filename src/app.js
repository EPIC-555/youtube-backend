import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import fs from "fs"

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))
app.use(express.json({limit:"20kb"}))
app.use(express.urlencoded({extended: true, limit: "20kb"}))
app.use(express.static("public"))
app.use(cookieParser())

// Routes import
import userRouter from './routes/user.routes.js';

// Routes declaration
app.use("/api/v1/users", userRouter);

// Error handler: ApiError carries statusCode, so use it when present
app.use((err, req, res, next) => {
    // Multer writes to disk before the controller validates, so failed
    // requests would otherwise leave files behind in public/temp.
    Object.values(req.files ?? {})
        .flat()
        .forEach((file) => fs.rm(file.path, { force: true }, () => {}));

    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error",
        errors: err.errors || [],
    });
});

export { app }



