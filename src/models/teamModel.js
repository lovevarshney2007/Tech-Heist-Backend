import mongoose from 'mongoose';

const teamSchema = new mongoose.Schema({
    teamName: { type: String, required: true, unique: true },
    accessCode: { type: String, required: true, unique: true },
    totalPoints: { type: Number, default: 0 },
    currentLevel: { type: Number, default: 1 },
    isFinalist: { type: Boolean, default: false }
}, { timestamps: true });

export const Team = mongoose.model('Team', teamSchema);