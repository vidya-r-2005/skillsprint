const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  generateRoadmap,
  generateQuiz,
  suggestResourcesForGoal,
  summarizeNote,
  generateFlashcards,
} = require("../controllers/aiController");

const router = express.Router();

router.post("/generate-roadmap", protect, generateRoadmap);
router.post("/generate-quiz", protect, generateQuiz);
router.post("/suggest-resources", protect, suggestResourcesForGoal);
router.post("/summarize-note", protect, summarizeNote);
router.post("/generate-flashcards", protect, generateFlashcards);

module.exports = router;

