const express = require("express");
const router = express.Router();

const {
  generateInterview,
  evaluateAnswer,
  saveInterview,
} = require("../controllers/aiInterviewController");

const protect = require("../middleware/authMiddleware");

// Generate interview questions
router.post("/generate", protect, generateInterview);

// Evaluate user's answer
router.post("/evaluate", protect, evaluateAnswer);

// Save interview
router.post("/save", protect, saveInterview);

module.exports = router;