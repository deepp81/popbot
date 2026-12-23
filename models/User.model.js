import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxLenght: 100
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        maxLenght: 200
    },
    passwordHash: {
        type: String,
        required: true,
    }
},{timestamps: true});

export const User = mongoose.model("User", userSchema);