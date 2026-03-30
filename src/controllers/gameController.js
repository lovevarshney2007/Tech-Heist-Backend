import { asyncHandler } from '../utils/AsyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { Team } from '../models/teamModel.js';
import { Submission } from '../models/submissionModel.js';

// @desc    Submit answer for a level
// @route   POST /api/game/submit
export const submitAnswer = asyncHandler(async (req, res) => {
    const { teamId, levelNumber, cluesUsed, isSolved } = req.body;

    if (!teamId || !levelNumber) {
        throw new ApiError(400, "Team ID and Level Number are required");
    }

    // SCORING LOGIC
    let points = 1; // Default for participation / not solved
    
    if (isSolved) {
        if (cluesUsed === 0) points = 5;
        else if (cluesUsed === 1) points = 4;
        else if (cluesUsed === 2) points = 3;
    }

    // 1. Create Submission Record
    const submission = await Submission.create({
        teamId,
        levelNumber,
        pointsAwarded: points,
        cluesUsed,
        isSolved
    });

    // 2. Update Team's Total Points and Move to Next Level
    const updatedTeam = await Team.findByIdAndUpdate(
        teamId,
        { 
            $inc: { totalPoints: points },
            $set: { currentLevel: levelNumber + 1 }
        },
        { new: true }
    );

    res.status(200).json(
        new ApiResponse(200, { pointsAwarded: points, updatedTeam }, "Submission recorded successfully")
    );
});