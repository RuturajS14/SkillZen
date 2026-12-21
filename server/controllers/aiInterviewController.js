const ai = require("../config/gemini");

const interviewPrompt = require("../prompts/interviewPrompt");
const evaluateAnswerPrompt = require("../prompts/evaluateAnswerPrompt");

const Interview = require("../models/Interview");
const DailyGoal = require("../models/DailyGoal");

// ==========================================
// GEMINI MODEL
// ==========================================

const GEMINI_MODEL = "gemini-3.5-flash";

// ==========================================
// HELPER: CLEAN GEMINI JSON
// ==========================================

const cleanGeminiJSON = (text) => {
  if (!text) return "";

  return text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();
};

// ==========================================
// HELPER: WAIT
// ==========================================

const wait = (ms) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

// ==========================================
// HELPER: GEMINI GENERATE WITH RETRY
// ==========================================

const generateWithRetry = async (prompt, maxRetries = 3) => {
  let lastError;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      console.log(
        `Gemini request attempt ${attempt + 1}/${maxRetries + 1}`
      );

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
      });

      return response;
    } catch (error) {
      lastError = error;

      const status = error?.status;

      console.error(
        `Gemini attempt ${attempt + 1} failed:`,
        status,
        error?.message
      );

      // Retry only temporary errors
      const shouldRetry =
        status === 429 ||
        status === 500 ||
        status === 502 ||
        status === 503 ||
        status === 504;

      if (!shouldRetry) {
        throw error;
      }

      // No more retries
      if (attempt === maxRetries) {
        throw error;
      }

      // Exponential backoff
      const delay = 1000 * Math.pow(2, attempt);

      console.log(
        `Retrying Gemini in ${delay / 1000} seconds...`
      );

      await wait(delay);
    }
  }

  throw lastError;
};

// ==========================================
// GENERATE INTERVIEW
// ==========================================

const generateInterview = async (req, res) => {
  try {
    const { role, difficulty } = req.body;

    console.log("Generate Interview:", {
      role,
      difficulty,
    });

    // ==========================================
    // VALIDATION
    // ==========================================

    if (!role || !difficulty) {
      return res.status(400).json({
        success: false,
        message: "Role and difficulty are required",
      });
    }

    // ==========================================
    // CREATE PROMPT
    // ==========================================

    const prompt = interviewPrompt(
      role,
      difficulty
    );

    // ==========================================
    // CALL GEMINI
    // ==========================================

    const response = await generateWithRetry(prompt);

    let text = response.text;

    if (!text) {
      return res.status(500).json({
        success: false,
        message: "AI returned an empty response.",
      });
    }

    // ==========================================
    // CLEAN JSON
    // ==========================================

    text = cleanGeminiJSON(text);

    // ==========================================
    // PARSE JSON
    // ==========================================

    const questions = JSON.parse(text);

    if (!Array.isArray(questions)) {
      return res.status(500).json({
        success: false,
        message:
          "AI returned invalid interview questions.",
      });
    }

    console.log(
      `Generated ${questions.length} questions`
    );

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error(
      "Generate Interview Error:",
      error
    );

    // ==========================================
    // RATE LIMIT
    // ==========================================

    if (error?.status === 429) {
      return res.status(429).json({
        success: false,
        message:
          "AI request limit reached. Please wait a moment and try again.",
      });
    }

    // ==========================================
    // GEMINI UNAVAILABLE
    // ==========================================

    if (
      error?.status === 503 ||
      error?.status === 502 ||
      error?.status === 504
    ) {
      return res.status(503).json({
        success: false,
        message:
          "AI service is temporarily unavailable. Please wait a few seconds and try again.",
      });
    }

    // ==========================================
    // INVALID JSON
    // ==========================================

    if (error instanceof SyntaxError) {
      return res.status(500).json({
        success: false,
        message:
          "AI returned an invalid response. Please generate the interview again.",
      });
    }

    // ==========================================
    // OTHER ERROR
    // ==========================================

    return res.status(500).json({
      success: false,
      message:
        error?.message ||
        "Failed to generate interview.",
    });
  }
};

// ==========================================
// EVALUATE INTERVIEW ANSWER
// ==========================================

const evaluateAnswer = async (req, res) => {
  try {
    const { question, answer } = req.body;

    console.log("Evaluate Answer");

    // ==========================================
    // VALIDATION
    // ==========================================

    if (
      !question ||
      !answer ||
      !answer.trim()
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Question and answer are required",
      });
    }

    // ==========================================
    // CREATE PROMPT
    // ==========================================

    const prompt = evaluateAnswerPrompt(
      question,
      answer
    );

    // ==========================================
    // CALL GEMINI WITH RETRY
    // ==========================================

    const response = await generateWithRetry(prompt);

    let text = response.text;

    if (!text) {
      return res.status(500).json({
        success: false,
        message:
          "AI returned an empty evaluation.",
      });
    }

    // ==========================================
    // CLEAN RESPONSE
    // ==========================================

    text = cleanGeminiJSON(text);

    // ==========================================
    // PARSE JSON
    // ==========================================

    const result = JSON.parse(text);

    // ==========================================
    // VALIDATE SCORE
    // ==========================================

    const score = Number(result.score);

    if (
      Number.isNaN(score) ||
      score < 0 ||
      score > 10
    ) {
      return res.status(500).json({
        success: false,
        message:
          "AI returned an invalid score.",
      });
    }

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,

      result: {
        ...result,
        score,
      },
    });
  } catch (error) {
    console.error(
      "Evaluate Answer Error:",
      error
    );

    // ==========================================
    // RATE LIMIT
    // ==========================================

    if (error?.status === 429) {
      return res.status(429).json({
        success: false,
        message:
          "AI request limit reached. Please wait a moment and try again.",
      });
    }

    // ==========================================
    // GEMINI UNAVAILABLE
    // ==========================================

    if (
      error?.status === 503 ||
      error?.status === 502 ||
      error?.status === 504
    ) {
      return res.status(503).json({
        success: false,
        message:
          "AI service is temporarily unavailable. Please wait a few seconds and try again.",
      });
    }

    // ==========================================
    // INVALID JSON
    // ==========================================

    if (error instanceof SyntaxError) {
      return res.status(500).json({
        success: false,
        message:
          "AI returned an invalid evaluation. Please try again.",
      });
    }

    // ==========================================
    // OTHER ERROR
    // ==========================================

    return res.status(500).json({
      success: false,
      message:
        error?.message ||
        "Failed to evaluate answer.",
    });
  }
};

// ==========================================
// SAVE COMPLETED INTERVIEW
// ==========================================

const saveInterview = async (req, res) => {
  try {
    const {
      role,
      difficulty,
      questions,
    } = req.body;

    console.log("Save Interview:", {
      role,
      difficulty,
      questionsCount:
        questions?.length,
    });

    // ==========================================
    // VALIDATE INPUT
    // ==========================================

    if (
      !role ||
      !difficulty ||
      !questions ||
      !Array.isArray(questions)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Interview data is incomplete",
      });
    }

    if (questions.length === 0) {
      return res.status(400).json({
        success: false,
        message:
          "At least one question is required",
      });
    }

    // ==========================================
    // VALIDATE QUESTIONS
    // ==========================================

    const invalidQuestion =
      questions.some(
        (item) =>
          !item.question ||
          !item.answer ||
          item.score === undefined ||
          item.score === null
      );

    if (invalidQuestion) {
      return res.status(400).json({
        success: false,
        message:
          "Every question must contain question, answer and score.",
      });
    }

    // ==========================================
    // CALCULATE SCORE
    // ==========================================

    const totalScore =
      questions.reduce(
        (total, item) => {
          return (
            total +
            Number(item.score || 0)
          );
        },
        0
      );

    const averageScore =
      totalScore / questions.length;

    const finalScore = Number(
      averageScore.toFixed(1)
    );

    // ==========================================
    // SAVE INTERVIEW
    // ==========================================

    const interview =
      await Interview.create({
        user: req.user._id,
        role,
        difficulty,
        questions,
        score: finalScore,
        totalQuestions:
          questions.length,
        status: "Completed",
        interviewDate: new Date(),
      });

    console.log(
      "Interview saved:",
      interview._id
    );

    // ==========================================
    // UPDATE DAILY GOAL
    // ==========================================

    let dailyGoal =
      await DailyGoal.findOne({
        user: req.user._id,
      });

    // ==========================================
    // CREATE DAILY GOAL
    // ==========================================

    if (!dailyGoal) {
      dailyGoal =
        await DailyGoal.create({
          user: req.user._id,

          mockInterviewCompleted:
            true,

          codingPracticeCompleted:
            false,

          resumeReviewCompleted:
            false,

          goalProgress: 33,
        });
    } else {
      // ========================================
      // MARK INTERVIEW COMPLETE
      // ========================================

      dailyGoal.mockInterviewCompleted =
        true;

      // ========================================
      // CALCULATE COMPLETED TASKS
      // ========================================

      let completedTasks = 0;

      if (
        dailyGoal.mockInterviewCompleted
      ) {
        completedTasks++;
      }

      if (
        dailyGoal.codingPracticeCompleted
      ) {
        completedTasks++;
      }

      if (
        dailyGoal.resumeReviewCompleted
      ) {
        completedTasks++;
      }

      // ========================================
      // UPDATE PROGRESS
      // ========================================

      dailyGoal.goalProgress =
        Math.round(
          (completedTasks / 3) * 100
        );

      await dailyGoal.save();
    }

    console.log(
      "Daily Goal Updated:",
      dailyGoal.goalProgress
    );

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(201).json({
      success: true,

      message:
        "Interview saved successfully",

      interview,

      dailyGoal: {
        goalProgress:
          dailyGoal.goalProgress,

        mockInterviewCompleted:
          dailyGoal.mockInterviewCompleted,

        codingPracticeCompleted:
          dailyGoal.codingPracticeCompleted,

        resumeReviewCompleted:
          dailyGoal.resumeReviewCompleted,
      },
    });
  } catch (error) {
    console.error(
      "Save Interview Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error?.message ||
        "Failed to save interview.",
    });
  }
};

// ==========================================
// EXPORT
// ==========================================

module.exports = {
  generateInterview,
  evaluateAnswer,
  saveInterview,
};