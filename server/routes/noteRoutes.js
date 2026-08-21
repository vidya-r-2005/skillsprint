const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createNote,
  getNotesByGoal,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");


// Create Note
router.post("/", protect, createNote);

// Get Notes For Goal
router.get("/goal/:goalId", protect, getNotesByGoal);

// Update Note
router.put("/:id", protect, updateNote);

// Delete Note
router.delete("/:id", protect, deleteNote);


module.exports = router;