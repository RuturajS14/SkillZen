const mongoose = require("mongoose");

const a2zTopicSchema = new mongoose.Schema(
  {
    sectionNumber: {
      type: Number,
      required: true,
      unique: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    totalProblems: {
      type: Number,
      default: 0,
    },

    solvedProblems: {
      type: Number,
      default: 0,
    },

    officialUrl: {
      type: String,
      default:
        "https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "A2ZTopic",
  a2zTopicSchema
);