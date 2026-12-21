const A2ZProblem = require("../models/A2ZProblem");

// ==========================================
// GET PROBLEMS BY TOPIC
// ==========================================

const getA2ZProblemsByTopic = async (req, res) => {
  try {
    const { topic } = req.params;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required.",
      });
    }

    console.log("Requested A2Z topic:", topic);

    // IMPORTANT:
    // Search using the exact topic stored in MongoDB.
    const problems = await A2ZProblem.find({
      topic: {
        $regex: `^${topic}$`,
        $options: "i",
      },
    }).sort({
      createdAt: 1,
    });

    console.log(
      "A2Z problems found:",
      problems.length
    );

    return res.status(200).json({
      success: true,
      count: problems.length,
      topic,
      problems,
    });
  } catch (error) {
    console.error(
      "Get A2Z Problems Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch A2Z problems.",
    });
  }
};

// ==========================================
// GET ALL A2Z PROBLEMS
// ==========================================

const getAllA2ZProblems = async (req, res) => {
  try {
    const problems = await A2ZProblem.find()
      .sort({
        createdAt: 1,
      });

    return res.status(200).json({
      success: true,
      count: problems.length,
      problems,
    });
  } catch (error) {
    console.error(
      "Get All A2Z Problems Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch A2Z problems.",
    });
  }
};

module.exports = {
  getA2ZProblemsByTopic,
  getAllA2ZProblems,
};