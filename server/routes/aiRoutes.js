const express = require("express");
const protect = require("../middleware/authMiddleware");
const { generateRoadmap } = require("../controllers/aiController");

const router = express.Router();

router.post("/generate-roadmap", protect, generateRoadmap);

module.exports = router;
