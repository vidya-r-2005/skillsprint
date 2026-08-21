const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createMilestone,
  getMilestonesByRoadmap,
  updateMilestone,
  toggleMilestone,
  deleteMilestone,
} = require("../controllers/milestoneController");


// Create Milestone
router.post("/", protect, createMilestone);

// Get Milestones For Roadmap
router.get("/roadmap/:roadmapId", protect, getMilestonesByRoadmap);

// Update Milestone
router.put("/:id", protect, updateMilestone);

// Toggle Milestone Completion
router.patch("/:id/toggle", protect, toggleMilestone);

// Delete Milestone
router.delete("/:id", protect, deleteMilestone);


module.exports = router;