import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
    teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
    levelNumber: { type: Number, required: true },
    pointsAwarded: { type: Number, required: true },
    cluesUsed: { type: Number, default: 0 },
    isSolved: { type: Boolean, required: true }
}, { timestamps: true });

export const Submission = mongoose.model('Submission', submissionSchema);