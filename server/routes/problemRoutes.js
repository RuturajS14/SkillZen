const express = require("express");

const {
  getProblems,
  getProblemById,
  createProblem,
  updateProblem,
  deleteProblem,
} = require("../controllers/problemController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// ==========================================
// GET ALL CODING PROBLEMS
// ==========================================

router.get("/", protect, getProblems);

// ==========================================
// GET SINGLE CODING PROBLEM
// ==========================================

router.get("/:id", protect, getProblemById);

// ==========================================
// CREATE CODING PROBLEM
// ==========================================

router.post("/", protect, createProblem);

// ==========================================
// UPDATE CODING PROBLEM
// ==========================================

router.put("/:id", protect, updateProblem);

// ==========================================
// DELETE CODING PROBLEM
// ==========================================

router.delete("/:id", protect, deleteProblem);

// ==========================================
// EXPORT
// ==========================================

module.exports = router;