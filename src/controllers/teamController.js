import { asyncHandler } from '../utils/AsyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { Team } from '../models/teamModel.js';

// @desc    Register a new team
// @route   POST /api/teams/register
export const registerTeam = asyncHandler(async (req, res) => {
    const { teamName, accessCode } = req.body;

    if (!teamName || !accessCode) {
        throw new ApiError(400, "Team Name and Access Code are required");
    }

    const teamExists = await Team.findOne({ teamName });
    if (teamExists) {
        throw new ApiError(409, "Team name already taken!");
    }

    const team = await Team.create({ teamName, accessCode });

    res.status(201).json(
        new ApiResponse(201, team, "Team registered successfully for the Heist!")
    );
});

// @desc    Get Top 3 Teams (Leaderboard)
// @route   GET /api/teams/leaderboard
export const getLeaderboard = asyncHandler(async (req, res) => {
    const topTeams = await Team.find()
        .sort({ totalPoints: -1 }) // Sort descending
        .limit(3)
        .select('-accessCode'); // Don't send passwords to frontend

    res.status(200).json(
        new ApiResponse(200, topTeams, "Current Leaderboard fetched")
    );
});