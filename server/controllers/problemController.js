const Problem = require("../models/Problem");

// ==========================================
// GET ALL PROBLEMS
// ==========================================

const getProblems = async (req, res) => {
  try {
    const problems = await Problem.find()
      .select(
        "title difficulty topic companies tags createdAt"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: problems.length,
      problems,
    });
  } catch (error) {
    console.error(
      "Get Problems Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch coding problems.",
    });
  }
};

// ==========================================
// GET SINGLE PROBLEM
// ==========================================

const getProblemById = async (req, res) => {
  try {
    const problem =
      await Problem.findById(
        req.params.id
      );

    if (!problem) {
      return res.status(404).json({
        success: false,
        message:
          "Coding problem not found.",
      });
    }

    return res.status(200).json({
      success: true,
      problem,
    });
  } catch (error) {
    console.error(
      "Get Problem Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch coding problem.",
    });
  }
};

// ==========================================
// CREATE PROBLEM
// ==========================================

const createProblem = async (req, res) => {
  try {
    const {
      title,
      description,
      difficulty,
      topic,
      examples,
      constraints,
      starterCode,
      solution,
      companies,
      tags,
    } = req.body;

    // Required fields
    if (
      !title ||
      !description ||
      !difficulty ||
      !topic
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Title, description, difficulty and topic are required.",
      });
    }

    const problem =
      await Problem.create({
        title,
        description,
        difficulty,
        topic,
        examples:
          examples || [],
        constraints:
          constraints || [],
        starterCode:
          starterCode || "",
        solution:
          solution || "",
        companies:
          companies || [],
        tags:
          tags || [],
      });

    return res.status(201).json({
      success: true,
      message:
        "Coding problem created successfully.",
      problem,
    });
  } catch (error) {
    console.error(
      "Create Problem Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to create coding problem.",
    });
  }
};

// ==========================================
// UPDATE PROBLEM
// ==========================================

const updateProblem = async (req, res) => {
  try {
    const problem =
      await Problem.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!problem) {
      return res.status(404).json({
        success: false,
        message:
          "Coding problem not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Coding problem updated successfully.",
      problem,
    });
  } catch (error) {
    console.error(
      "Update Problem Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to update coding problem.",
    });
  }
};

// ==========================================
// DELETE PROBLEM
// ==========================================

const deleteProblem = async (req, res) => {
  try {
    const problem =
      await Problem.findByIdAndDelete(
        req.params.id
      );

    if (!problem) {
      return res.status(404).json({
        success: false,
        message:
          "Coding problem not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Coding problem deleted successfully.",
    });
  } catch (error) {
    console.error(
      "Delete Problem Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to delete coding problem.",
    });
  }
};

// ==========================================
// EXPORT
// ==========================================

module.exports = {
  getProblems,
  getProblemById,
  createProblem,
  updateProblem,
  deleteProblem,
};