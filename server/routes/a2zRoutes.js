const express = require("express");

const {
  seedA2ZTopics,
  getA2ZTopics,
} = require("../controllers/a2zController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// ==========================================
// GET A2Z TOPICS
// ==========================================

router.get(
  "/topics",
  protect,
  getA2ZTopics
);

// ==========================================
// SEED A2Z TOPICS
// ==========================================

router.post(
  "/seed",
  seedA2ZTopics
);

module.exports = router;