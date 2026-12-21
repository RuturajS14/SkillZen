const mongoose = require("mongoose");

const a2zProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    problem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "A2ZProblem",
      required: true,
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

a2zProgressSchema.index(
  {
    user: 1,
    problem: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model(
  "A2ZProgress",
  a2zProgressSchema
);