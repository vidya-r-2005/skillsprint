const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  generateRoadmap,
  generateQuiz,
  suggestResourcesForGoal,
} = require("../controllers/aiController");

const router = express.Router();

router.post("/generate-roadmap", protect, generateRoadmap);
router.post("/generate-quiz", protect, generateQuiz);
router.post("/suggest-resources", protect, suggestResourcesForGoal);

module.exports = router;

