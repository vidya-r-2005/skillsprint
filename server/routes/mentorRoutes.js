const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  chatWithMentor,
  getMentorHistory,
  deleteMentorHistory,
} = require("../controllers/mentorController");


// Send message to AI Mentor
router.post("/chat", protect, chatWithMentor);

// Get conversation history for a goal
router.get("/history/:goalId", protect, getMentorHistory);

// Delete conversation history for a goal
router.delete("/history/:goalId", protect, deleteMentorHistory);


module.exports = router;