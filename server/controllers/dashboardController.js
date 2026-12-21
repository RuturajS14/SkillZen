const Interview = require("../models/Interview");
const CodingProgress = require("../models/CodingProgress");
const Resume = require("../models/Resume");
const DailyGoal = require("../models/DailyGoal");

// ==========================================
// GET DASHBOARD
// ==========================================
const getDashboard = async (req, res) => {
  try {
    // Logged-in user
    const userId = req.user._id;

    // ==========================================
    // INTERVIEWS
    // ==========================================

    const interviews = await Interview.find({
      user: userId,
      status: "Completed",
    }).sort({ createdAt: -1 });

    const interviewCount = interviews.length;

    // ==========================================
    // AVERAGE INTERVIEW SCORE
    // ==========================================

    let averageInterviewScore = 0;

    if (interviews.length > 0) {
      const totalScore = interviews.reduce(
        (total, interview) =>
          total + Number(interview.score || 0),
        0
      );

      averageInterviewScore = Number(
        (totalScore / interviews.length).toFixed(1)
      );
    }

    // ==========================================
    // INTERVIEW CHART DATA
    // ==========================================

    const interviewProgress = interviews
      .slice(0, 7)
      .reverse()
      .map((interview, index) => ({
        interview: `Interview ${index + 1}`,
        score: Number(interview.score || 0),
      }));

    // ==========================================
    // CODING
    // ==========================================

    const coding = await CodingProgress.findOne({
      user: userId,
    });

    const codingSolved = coding?.totalSolved || 0;

    // Total coding roadmap questions
    // Currently fixed at 100
    const codingTotal = 100;

    // ==========================================
    // RESUME
    // ==========================================

    const resume = await Resume.findOne({
      user: userId,
    });

    // ==========================================
    // DAILY GOAL
    // ==========================================

    const goal = await DailyGoal.findOne({
      user: userId,
    });

    // ==========================================
    // RECENT ACTIVITIES
    // ==========================================

    const activities = [];

    interviews.slice(0, 5).forEach((interview) => {
      activities.push(
        `Completed ${interview.role} Mock Interview`
      );
    });

    if (codingSolved > 0) {
      activities.push(
        `Solved ${codingSolved} DSA Problems`
      );
    }

    if (resume?.atsScore > 0) {
      activities.push(
        `Resume ATS Score: ${resume.atsScore}%`
      );
    }

    // ==========================================
    // CODING PROGRESS PERCENTAGE
    // ==========================================

    const codingPercentage = Math.min(
      Math.round(
        (codingSolved / codingTotal) * 100
      ),
      100
    );

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,

      // ==========================================
      // USER
      // ==========================================

      user: {
        id: req.user._id,
        fullName: req.user.fullName,
        email: req.user.email,
      },

      // ==========================================
      // STATS
      // ==========================================

      stats: {
        totalInterviews: interviewCount,

        averageInterviewScore,

        resumeScore: resume?.atsScore || 0,

        codingSolved,

        streak: coding?.streak || 0,
      },

      // ==========================================
      // INTERVIEW CHART
      // ==========================================

      interviewProgress,

      // ==========================================
      // CODING CHART
      // ==========================================

     codingProgress: {
        solved: codingSolved,
        total: codingTotal,
        percentage: codingPercentage,

        easy: coding?.easySolved || 0,
        medium: coding?.mediumSolved || 0,
        hard: coding?.hardSolved || 0,
      },
      // ==========================================
      // DAILY GOAL
      // ==========================================

      goalProgress: goal?.goalProgress || 0,

      dailyGoal: {
        goalProgress: goal?.goalProgress || 0,

        mockInterviewCompleted:
          goal?.mockInterviewCompleted || false,

        codingPracticeCompleted:
          goal?.codingPracticeCompleted || false,

        resumeReviewCompleted:
          goal?.resumeReviewCompleted || false,
      },
      // ==========================================
      // AI RECOMMENDATION
      // ==========================================

      recommendation:
        averageInterviewScore >= 8
          ? "Excellent interview performance! Focus on advanced coding problems and system design."
          : averageInterviewScore >= 6
          ? "Good progress! Practice more technical questions and improve your answer structure."
          : "Practice more mock interviews and focus on explaining your answers clearly.",

      // ==========================================
      // UPCOMING INTERVIEW
      // ==========================================

      upcomingInterview: {
        role: "Frontend Developer",
        date: "Tomorrow",
        time: "7:00 PM",
      },

      // ==========================================
      // ACTIVITIES
      // ==========================================

      activities:
        activities.length > 0
          ? activities
          : [
              "Start your first AI Mock Interview",
              "Solve your first DSA Problem",
              "Upload your resume",
            ],

      // ==========================================
      // ACHIEVEMENTS
      // ==========================================

      achievements: [
        ...(interviewCount >= 5
          ? ["Interview Master"]
          : []),

        ...(coding?.streak >= 7
          ? ["Coding Streak"]
          : []),

        ...(resume?.atsScore >= 80
          ? ["Resume Expert"]
          : []),
      ],
    });
  } catch (error) {
    console.error("Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};