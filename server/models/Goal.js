const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    goalType: {
        type: String,
        enum: [
            "Academic",
            "Career",
            "Skill",
            "Certification",
            "Language",
            "Personal Development"
        ],
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    targetDate: {
        type: Date,
        required: true,
    },
    dailyStudyHours: {
        type: Number,
        required: true,
    },
    currentLevel: {
        type: String,
        enum: [
            "Beginner",
            "Intermediate",
            "Advanced"
        ],
        required: true,
    },
    learningStyle: {
        type: String,
        enum: [
            "Videos",
            "Reading",
            "Practice",
            "Projects",
            "Mixed"
        ],
    },
    priority: {
        type: String,
        enum: [
            "High",
            "Medium",
            "Low"
        ],
        default: "Medium",
    },
    status: {
        type: String,
        enum: [
            "Active",
            "Paused",
            "Completed"
        ],
        default: "Active",
    },
    progress: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model("Goal", goalSchema);