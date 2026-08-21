const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createResource,
  getResourcesByGoal,
  updateResource,
  deleteResource,
} = require("../controllers/resourceController");


// Create Resource
router.post("/", protect, createResource);

// Get Resources For Goal
router.get("/goal/:goalId", protect, getResourcesByGoal);

// Update Resource
router.put("/:id", protect, updateResource);

// Delete Resource
router.delete("/:id", protect, deleteResource);


module.exports = router;