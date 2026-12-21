const express = require("express");

const {
  getA2ZProblemsByTopic,
  getAllA2ZProblems,
} = require("../controllers/a2zProblemController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// ==========================================
// GET ALL A2Z PROBLEMS
// ==========================================

router.get(
  "/",
  protect,
  getAllA2ZProblems
);

// ==========================================
// GET PROBLEMS BY TOPIC
// ==========================================

router.get(
  "/topic/:topic",
  protect,
  getA2ZProblemsByTopic
);

module.exports = router;