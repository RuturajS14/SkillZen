const mongoose = require("mongoose");

const a2zProblemSchema = new mongoose.Schema(
  {
    topic: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Easy",
    },

    problemLink: {
      type: String,
      default: "",
    },

    solutionLink: {
      type: String,
      default: "",
    },

    companies: {
      type: [String],
      default: [],
    },

    tags: {
      type: [String],
      default: [],
    },

    solved: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "A2ZProblem",
  a2zProblemSchema
);