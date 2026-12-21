const mongoose = require("mongoose");

const dailyGoalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    goalProgress: {
      type: Number,
      default: 0,
    },

    mockInterviewCompleted: {
      type: Boolean,
      default: false,
    },

    codingPracticeCompleted: {
      type: Boolean,
      default: false,
    },

    resumeReviewCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("DailyGoal", dailyGoalSchema);