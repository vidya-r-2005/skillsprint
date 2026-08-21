const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createTask,
  getTasksByGoal,
  updateTask,
  deleteTask,
  toggleTask,
} = require("../controllers/taskController");

// Create Task
router.post("/", protect, createTask);

// Get All Tasks for a Goal
router.get("/goal/:goalId", protect, getTasksByGoal);

// Update Task
router.put("/:id", protect, updateTask);

// Delete Task
router.delete("/:id", protect, deleteTask);

// Toggle Completion
router.patch("/:id/toggle", protect, toggleTask);

module.exports = router;