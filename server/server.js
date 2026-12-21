const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");

dotenv.config();

// Import Routes
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");
const dashboardRoutes = require("./routes/dashboardRoutes");
const seedRoutes = require("./routes/seedRoutes");
const aiInterviewRoutes = require("./routes/aiInterviewRoutes");
const answerRoutes = require("./routes/answerRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const problemRoutes = require("./routes/problemRoutes");
const profileRoutes = require("./routes/profileRoutes");

const a2zRoutes = require("./routes/a2zRoutes");
const a2zProblemRoutes = require("./routes/a2zProblemRoutes");
const a2zSeedRoutes = require("./routes/a2zSeedRoutes");
const a2zProgressRoutes = require("./routes/a2zProgressRoutes");

// Initialize Express
const app = express();

// Connect MongoDB
connectDB();

// ==========================================
// CORS CONFIGURATION
// ==========================================

const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

app.use(cookieParser());

// ==========================================
// API ROUTES
// ==========================================

app.use("/api/auth", authRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/seed", seedRoutes);

app.use("/api/interview", aiInterviewRoutes);

app.use("/api/answer", answerRoutes);

app.use("/api/resume", resumeRoutes);

app.use("/api/problems", problemRoutes);

app.use("/api/profile", profileRoutes);

// ==========================================
// STRIVER A2Z ROUTES
// ==========================================

app.use("/api/a2z", a2zRoutes);

app.use("/api/a2z/problems", a2zProblemRoutes);

app.use("/api/a2z-seed", a2zSeedRoutes);

app.use("/api/a2z/progress", a2zProgressRoutes);

// ==========================================
// TEST ROUTE
// ==========================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 SkillZen API is running successfully!",
  });
});

// ==========================================
// GEMINI KEY CHECK
// ==========================================

console.log(
  "Gemini Key:",
  process.env.GEMINI_API_KEY ? "Loaded ✅" : "Missing ❌"
);

// ==========================================
// SERVER
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ SkillZen server running on port ${PORT}`);
});