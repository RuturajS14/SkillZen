const express = require("express");

const {
  seedDashboard,
  seedProblems,
} = require("../controllers/seedController");

const router = express.Router();

// ==========================================
// SEED DASHBOARD
// ==========================================

router.post(
  "/dashboard",
  seedDashboard
);

// ==========================================
// SEED CODING PROBLEMS
// ==========================================

router.post(
  "/problems",
  seedProblems
);

module.exports = router;