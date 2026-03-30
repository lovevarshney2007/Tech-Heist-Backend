import { asyncHandler } from '../utils/AsyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { User } from '../models/userModel.js';

// @desc    Register a student for Day 1
// @route   POST /api/users/register
export const registerUser = asyncHandler(async (req, res) => {
    const { name, email } = req.body;

    // 1. Validation: Check if fields are empty
    if (!name || !email) {
        throw new ApiError(400, "Name and Email are required to enter the Heist.");
    }

    // 2. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new ApiError(409, "Agent with this email is already registered!");
    }

    // 3. Create the User (teamId is automatically null for now)
    const newUser = await User.create({
        name,
        email
    });

    // 4. Send Response
    res.status(201).json(
        new ApiResponse(201, newUser, "Agent registered successfully for Day 1!")
    );
});

// @desc    Get all registered users (Admin only - useful for checking attendance)
// @route   GET /api/users
export const getAllUsers = asyncHandler(async (req, res) => {
    // team details (agar assign hui ho) ke sath users ko fetch karna
    const users = await User.find().populate('teamId', 'teamName'); 
    
    res.status(200).json(
        new ApiResponse(200, { totalUsers: users.length, users }, "All registered agents fetched.")
    );
});