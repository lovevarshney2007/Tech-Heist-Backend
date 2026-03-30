// middlewares/errorMiddleware.js
import mongoose from 'mongoose';
import { ApiError } from '../utils/ApiError.js';

export const errorHandler = (err, req, res, next) => {
    let error = err;

    // Agar error hamari custom ApiError class ka instance nahi hai, 
    // toh hum usko ApiError mein convert kar denge.
    if (!(error instanceof ApiError)) {
        const statusCode = error.statusCode || error instanceof mongoose.Error ? 400 : 500;
        const message = error.message || "Something went wrong";
        error = new ApiError(statusCode, message, error?.errors || [], err.stack);
    }

    // Mongoose Duplicate Key Error (Jaise agar koi same team name dobara banaye)
    if (err.code === 11000) {
        const message = `Duplicate field value entered`;
        error = new ApiError(400, message);
    }

    // Final Response Frontend ko bhejna
    const response = {
        success: error.success,
        message: error.message,
        errors: error.errors,
        // Development mode mein hum stack trace bhejte hain debugging ke liye,
        // Production mein isko hide kar dete hain.
        ...(process.env.NODE_ENV === 'development' ? { stack: error.stack } : {})
    };

    return res.status(error.statusCode).json(response);
};