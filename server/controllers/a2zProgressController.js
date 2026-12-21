const A2ZProgress = require("../models/A2ZProgress");
const A2ZProblem = require("../models/A2ZProblem");
const CodingProgress = require("../models/CodingProgress");

// ==========================================
// UPDATE DASHBOARD CODING STATISTICS
// ==========================================

const updateCodingProgress = async (userId) => {
  // Get all solved A2Z problems for this user
  const solvedProgress = await A2ZProgress.find({
    user: userId,
    solved: true,
  }).populate("problem");

  let easySolved = 0;
  let mediumSolved = 0;
  let hardSolved = 0;
  let totalSolved = 0;

  solvedProgress.forEach((item) => {
    if (!item.problem) return;

    totalSolved++;

    const difficulty = String(
      item.problem.difficulty || ""
    ).trim().toLowerCase();

    if (difficulty === "easy") {
      easySolved++;
    } else if (difficulty === "medium") {
      mediumSolved++;
    } else if (difficulty === "hard") {
      hardSolved++;
    }
  });

  console.log("Updated coding statistics:", {
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
  });

  // Save statistics for the dashboard
  await CodingProgress.findOneAndUpdate(
    { user: userId },
    {
      $set: {
        totalSolved,
        easySolved,
        mediumSolved,
        hardSolved,
      },
    },
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
    }
  );
};

// ==========================================
// MARK A2Z PROBLEM SOLVED / UNSOLVED
// ==========================================

const toggleA2ZProblemProgress = async (req, res) => {
  try {
    const { problemId } = req.params;
    const userId = req.user._id;

    const problem = await A2ZProblem.findById(problemId);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "A2Z problem not found.",
      });
    }

    let progress = await A2ZProgress.findOne({
      user: userId,
      problem: problemId,
    });

    if (!progress) {
      progress = await A2ZProgress.create({
        user: userId,
        problem: problemId,
        solved: true,
      });
    } else {
      progress.solved = !progress.solved;
      await progress.save();
    }

    // Update dashboard statistics after saving progress
    await updateCodingProgress(userId);

    return res.status(200).json({
      success: true,
      message: progress.solved
        ? "Problem marked as solved."
        : "Problem marked as unsolved.",
      solved: progress.solved,
      progress,
    });
  } catch (error) {
    console.error("Toggle A2Z Progress Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update problem progress.",
    });
  }
};

// ==========================================
// GET USER A2Z PROGRESS
// ==========================================

const getA2ZProgress = async (req, res) => {
  try {
    const progress = await A2ZProgress.find({
      user: req.user._id,
      solved: true,
    }).populate("problem");

    return res.status(200).json({
      success: true,
      count: progress.length,
      progress,
    });
  } catch (error) {
    console.error("Get A2Z Progress Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch A2Z progress.",
    });
  }
};

module.exports = {
  toggleA2ZProblemProgress,
  getA2ZProgress,
};