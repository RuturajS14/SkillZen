const express = require("express");

const {
  toggleA2ZProblemProgress,
  getA2ZProgress,
} = require("../controllers/a2zProgressController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// ==========================================
// GET USER A2Z PROGRESS
// ==========================================

router.get(
  "/",
  protect,
  getA2ZProgress
);

// ==========================================
// TOGGLE PROBLEM SOLVED / UNSOLVED
// ==========================================

router.post(
  "/:problemId",
  protect,
  toggleA2ZProblemProgress
);

module.exports = router;