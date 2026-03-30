import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', default: null },
    isAdmin: { type: Boolean, default: false }
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);