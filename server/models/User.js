const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },

    avatar: {
  type: String,
  default: "",
},

college: {
  type: String,
  default: "",
  trim: true,
},

degree: {
  type: String,
  default: "",
  trim: true,
},

graduationYear: {
  type: String,
  default: "",
  trim: true,
},

bio: {
  type: String,
  default: "",
  trim: true,
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);