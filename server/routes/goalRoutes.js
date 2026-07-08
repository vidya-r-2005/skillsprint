const express = require("express");
const router = express.Router();

const { createGoal,getGoals, getGoalById} = require("../controllers/goalController");
const protect = require("../middleware/authMiddleware");

router.post("/", protect, createGoal);
router.get("/", protect, getGoals);
router.get("/:id", protect, getGoalById);

module.exports = router;