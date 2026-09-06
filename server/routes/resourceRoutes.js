const express = require("express");

const router = express.Router();

const {
  createResource,
  getResourcesByGoal,
  updateResource,
  deleteResource,
} = require("../controllers/resourceController");

const protect = require("../middleware/authMiddleware");

router.post("/", protect, createResource);

router.get("/goal/:goalId", protect, getResourcesByGoal);

router.put("/:id", protect, updateResource);

router.delete("/:id", protect, deleteResource);

module.exports = router;