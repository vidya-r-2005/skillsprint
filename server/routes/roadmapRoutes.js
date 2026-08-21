const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createRoadmap,
  getRoadmapByGoal,
  updateRoadmap,
  deleteRoadmap,
} = require("../controllers/roadmapController");


// Create Roadmap
router.post("/", protect, createRoadmap);

// Get Roadmap For Goal
router.get("/goal/:goalId", protect, getRoadmapByGoal);

// Update Roadmap
router.put("/:id", protect, updateRoadmap);

// Delete Roadmap
router.delete("/:id", protect, deleteRoadmap);


module.exports = router;