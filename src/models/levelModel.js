import mongoose from 'mongoose';

const levelSchema = new mongoose.Schema({
    levelNumber: { type: Number, required: true, unique: true },
    type: { type: String, required: true },
    questionData: { type: Object, required: true }, // Flexible for different question types
    answerHash: { type: String, required: true },
    clue1: { type: String },
    clue2: { type: String }
});

export const Level = mongoose.model('Level', levelSchema);