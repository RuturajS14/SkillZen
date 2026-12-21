import { useState } from "react";

import DashboardLayout from "../../components/layouts/DashboardLayout";

import {
  generateInterview,
  evaluateInterviewAnswer,
  saveInterview,
} from "../../services/interviewService";

function Interview() {
  // ==========================================
  // INTERVIEW SETTINGS
  // ==========================================

  const [role, setRole] = useState("Frontend Developer");
  const [difficulty, setDifficulty] = useState("Intermediate");

  // ==========================================
  // LOADING STATES
  // ==========================================

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Keeps track of which question is being evaluated
  const [evaluating, setEvaluating] = useState({});

  // ==========================================
  // INTERVIEW DATA
  // ==========================================

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState({});

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [showSummary, setShowSummary] = useState(false);

  // ==========================================
  // GENERATE INTERVIEW
  // ==========================================

  const handleGenerate = async () => {
    try {
      setLoading(true);

      const data = await generateInterview(
        role,
        difficulty
      );

      if (!data?.questions || !Array.isArray(data.questions)) {
        alert("AI returned invalid interview questions.");
        return;
      }

      setQuestions(data.questions);

      setAnswers({});
      setResults({});
      setEvaluating({});
      setCurrentQuestion(0);
      setShowSummary(false);
    } catch (error) {
      console.error(
        "Generate Interview Error:",
        error
      );

      if (error.response?.status === 429) {
        alert(
          "AI quota limit reached. Please wait a little and try again."
        );
      } else if (error.response?.status === 503) {
        alert(
          "AI service is currently busy. Please wait a few seconds and try again."
        );
      } else {
        alert(
          error.response?.data?.message ||
            "Failed to generate interview."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ANSWER CHANGE
  // ==========================================

  const handleAnswerChange = (index, value) => {
    setAnswers((prev) => ({
      ...prev,
      [index]: value,
    }));

    // IMPORTANT:
    // If user changes the answer after AI evaluation,
    // remove the old evaluation because it belongs
    // to the previous answer.

    setResults((prev) => {
      const updated = { ...prev };

      delete updated[index];

      return updated;
    });
  };

  // ==========================================
  // EVALUATE ANSWER
  // ==========================================

  const handleEvaluate = async (
    question,
    index
  ) => {
    const answer = answers[index]?.trim();

    // Validate answer
    if (!answer) {
      alert("Please write your answer first.");
      return;
    }

    // Prevent duplicate requests
    if (evaluating[index]) {
      return;
    }

    try {
      setEvaluating((prev) => ({
        ...prev,
        [index]: true,
      }));

      const response =
        await evaluateInterviewAnswer(
          question,
          answer
        );

      if (!response?.result) {
        throw new Error(
          "AI returned an invalid evaluation."
        );
      }

      setResults((prev) => ({
        ...prev,
        [index]: response.result,
      }));
    } catch (error) {
      console.error(
        "Evaluation Error:",
        error
      );

      if (error.response?.status === 429) {
        alert(
          "AI quota limit reached. Please wait a little and try again."
        );
      } else if (error.response?.status === 503) {
        alert(
          "AI service is currently busy. Please wait a few seconds and try again."
        );
      } else {
        alert(
          error.response?.data?.message ||
            "Evaluation failed. Please try again."
        );
      }
    } finally {
      setEvaluating((prev) => ({
        ...prev,
        [index]: false,
      }));
    }
  };

  // ==========================================
  // CHECK CURRENT QUESTION
  // ==========================================

  const isCurrentAnswerChecked =
    Boolean(results[currentQuestion]);

  const isCurrentAnswerWritten =
    Boolean(
      answers[currentQuestion]?.trim()
    );

  // ==========================================
  // CALCULATE SUMMARY
  // ==========================================

  const calculateSummary = () => {
    const evaluatedResults =
      Object.values(results);

    if (evaluatedResults.length === 0) {
      return {
        averageScore: "0.0",
        percentage: 0,
        answered: 0,
        total: questions.length,
      };
    }

    const totalScore =
      evaluatedResults.reduce(
        (sum, result) =>
          sum + Number(result.score || 0),
        0
      );

    const averageScore =
      totalScore / evaluatedResults.length;

    const percentage = Math.round(
      (averageScore / 10) * 100
    );

    return {
      averageScore: averageScore.toFixed(1),
      percentage,
      answered: evaluatedResults.length,
      total: questions.length,
    };
  };

  const summary = calculateSummary();

  // ==========================================
  // FINISH INTERVIEW
  // ==========================================

  const handleFinishInterview = async () => {
    try {
      // Check answers
      const unanswered = questions.some(
        (_, index) =>
          !answers[index]?.trim()
      );

      if (unanswered) {
        alert(
          "Please answer all questions before finishing the interview."
        );
        return;
      }

      // Check evaluations
      const unevaluated = questions.some(
        (_, index) =>
          !results[index]
      );

      if (unevaluated) {
        alert(
          "Please check the answer for every question before finishing."
        );
        return;
      }

      setSaving(true);

      // ==========================================
      // PREPARE INTERVIEW QUESTIONS
      // ==========================================

      const interviewQuestions =
        questions.map(
          (question, index) => ({
            question,
            answer: answers[index],

            score: Number(
              results[index]?.score || 0
            ),

            feedback:
              results[index]?.feedback || "",

            improvement:
              results[index]?.improvement || "",

            idealAnswer:
              results[index]?.idealAnswer || "",
          })
        );

      // ==========================================
      // SAVE INTERVIEW
      // ==========================================

      const response =
        await saveInterview(
          role,
          difficulty,
          interviewQuestions
        );

      if (response?.success) {
        console.log(
          "Saved Interview:",
          response.interview
        );

        console.log(
          "Daily Goal:",
          response.dailyGoal
        );

        setShowSummary(true);
      } else {
        alert(
          response?.message ||
            "Failed to save interview."
        );
      }
    } catch (error) {
      console.error(
        "Finish Interview Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to save interview."
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // TRY AGAIN
  // ==========================================

  const handleTryAgain = () => {
    setQuestions([]);
    setAnswers({});
    setResults({});
    setEvaluating({});
    setCurrentQuestion(0);
    setShowSummary(false);
  };

  // ==========================================
  // SUMMARY SCREEN
  // ==========================================

  if (showSummary) {
    return (
      <DashboardLayout>
        <div className="mx-auto max-w-5xl space-y-8">

          {/* HEADER */}

          <div className="text-center">

            <div className="mb-4 text-6xl">
              🎉
            </div>

            <h1 className="text-4xl font-bold text-white">
              Interview Completed!
            </h1>

            <p className="mt-3 text-zinc-400">
              Great job! Here is your AI interview
              performance.
            </p>

          </div>

          {/* SCORE CARDS */}

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

            <div className="grid gap-6 md:grid-cols-3">

              {/* OVERALL SCORE */}

              <div className="rounded-2xl bg-zinc-800 p-6 text-center">

                <p className="text-sm text-zinc-400">
                  Overall Score
                </p>

                <p className="mt-3 text-5xl font-bold text-violet-400">

                  {summary.averageScore}

                  <span className="text-2xl text-zinc-500">
                    /10
                  </span>

                </p>

              </div>

              {/* PERFORMANCE */}

              <div className="rounded-2xl bg-zinc-800 p-6 text-center">

                <p className="text-sm text-zinc-400">
                  Performance
                </p>

                <p className="mt-3 text-5xl font-bold text-green-400">
                  {summary.percentage}%
                </p>

              </div>

              {/* QUESTIONS */}

              <div className="rounded-2xl bg-zinc-800 p-6 text-center">

                <p className="text-sm text-zinc-400">
                  Questions Evaluated
                </p>

                <p className="mt-3 text-5xl font-bold text-cyan-400">

                  {summary.answered}

                  <span className="text-2xl text-zinc-500">
                    /{summary.total}
                  </span>

                </p>

              </div>

            </div>

          </div>

          {/* PERFORMANCE BAR */}

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">

            <div className="mb-3 flex justify-between">

              <h2 className="font-semibold text-white">
                Overall Performance
              </h2>

              <span className="text-violet-400">
                {summary.percentage}%
              </span>

            </div>

            <div className="h-4 overflow-hidden rounded-full bg-zinc-800">

              <div
                className="h-full rounded-full bg-violet-600 transition-all duration-700"
                style={{
                  width: `${summary.percentage}%`,
                }}
              />

            </div>

          </div>

          {/* PERFORMANCE ANALYSIS */}

          <div className="grid gap-6 md:grid-cols-2">

            {/* STRONG AREAS */}

            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">

              <h2 className="mb-5 text-xl font-bold text-green-400">
                💪 Strong Areas
              </h2>

              <div className="space-y-3">

                {Object.entries(results)
                  .filter(
                    ([, result]) =>
                      Number(result.score || 0) >= 7
                  )
                  .map(([index]) => (
                    <div
                      key={index}
                      className="rounded-xl bg-zinc-800 p-4"
                    >
                      <p className="text-zinc-300">
                        Question {Number(index) + 1}
                      </p>
                    </div>
                  ))}

                {Object.entries(results).filter(
                  ([, result]) =>
                    Number(result.score || 0) >= 7
                ).length === 0 && (
                  <p className="text-zinc-500">
                    Keep practicing to build stronger
                    areas.
                  </p>
                )}

              </div>

            </div>

            {/* IMPROVEMENT AREAS */}

            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">

              <h2 className="mb-5 text-xl font-bold text-yellow-400">
                📈 Areas To Improve
              </h2>

              <div className="space-y-3">

                {Object.entries(results)
                  .filter(
                    ([, result]) =>
                      Number(result.score || 0) < 7
                  )
                  .map(([index]) => (
                    <div
                      key={index}
                      className="rounded-xl bg-zinc-800 p-4"
                    >
                      <p className="text-zinc-300">
                        Question {Number(index) + 1}
                      </p>
                    </div>
                  ))}

                {Object.entries(results).filter(
                  ([, result]) =>
                    Number(result.score || 0) < 7
                ).length === 0 && (
                  <p className="text-zinc-500">
                    Excellent! No major weak areas
                    detected.
                  </p>
                )}

              </div>

            </div>

          </div>

          {/* AI RECOMMENDATION */}

          <div className="rounded-3xl border border-violet-500/20 bg-violet-500/10 p-6">

            <h2 className="mb-4 text-xl font-bold text-violet-400">
              🤖 AI Recommendation
            </h2>

            <p className="leading-relaxed text-zinc-300">

              {summary.percentage >= 80
                ? "Excellent performance! Your answers show strong interview readiness. Keep practicing and focus on giving structured answers with practical examples."
                : summary.percentage >= 60
                ? "Good performance! You have a solid foundation, but you should practice explaining technical concepts more clearly and include practical examples."
                : "Keep practicing! Focus on understanding the fundamentals, structuring your answers, and explaining your reasoning clearly."}

            </p>

          </div>

          {/* TRY AGAIN */}

          <div className="flex justify-center">

            <button
              onClick={handleTryAgain}
              className="rounded-xl bg-violet-600 px-8 py-3 font-semibold text-white transition hover:bg-violet-700"
            >
              🔄 Try Another Interview
            </button>

          </div>

        </div>
      </DashboardLayout>
    );
  }

  // ==========================================
  // INTERVIEW SCREEN
  // ==========================================

  return (
    <DashboardLayout>

      <div className="mx-auto max-w-5xl">

        {/* PAGE TITLE */}

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-white">
            AI Mock Interview
          </h1>

          <p className="mt-2 text-zinc-400">
            Practice real interview questions and
            get instant AI feedback.
          </p>

        </div>

        {/* SETTINGS */}

        <div className="mb-8 rounded-3xl border border-zinc-800 bg-zinc-900 p-6">

          <div className="grid gap-5 md:grid-cols-2">

            {/* ROLE */}

            <div>

              <label className="mb-2 block text-sm font-medium text-zinc-400">
                Interview Role
              </label>

              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value)
                }
                className="w-full rounded-xl bg-zinc-800 p-4 text-white outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option>
                  Frontend Developer
                </option>

                <option>
                  Backend Developer
                </option>

                <option>
                  Full Stack Developer
                </option>

                <option>
                  React Developer
                </option>
              </select>

            </div>

            {/* DIFFICULTY */}

            <div>

              <label className="mb-2 block text-sm font-medium text-zinc-400">
                Difficulty
              </label>

              <select
                value={difficulty}
                onChange={(e) =>
                  setDifficulty(e.target.value)
                }
                className="w-full rounded-xl bg-zinc-800 p-4 text-white outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option>
                  Beginner
                </option>

                <option>
                  Intermediate
                </option>

                <option>
                  Advanced
                </option>
              </select>

            </div>

          </div>

          {/* GENERATE BUTTON */}

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-6 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "🤖 Generating Questions..."
              : "✨ Generate Interview"}
          </button>

        </div>

        {/* INTERVIEW */}

        {questions.length > 0 && (

          <div>

            {/* PROGRESS */}

            <div className="mb-8">

              <div className="mb-2 flex justify-between text-sm text-zinc-400">

                <span>
                  Question {currentQuestion + 1} of{" "}
                  {questions.length}
                </span>

                <span>
                  {Math.round(
                    ((currentQuestion + 1) /
                      questions.length) *
                      100
                  )}
                  %
                </span>

              </div>

              <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-800">

                <div
                  className="h-full rounded-full bg-violet-600 transition-all duration-500"
                  style={{
                    width: `${
                      ((currentQuestion + 1) /
                        questions.length) *
                      100
                    }%`,
                  }}
                />

              </div>

            </div>

            {/* QUESTION CARD */}

            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">

              <h2 className="mb-4 text-2xl font-bold text-violet-400">
                Question {currentQuestion + 1}
              </h2>

              <p className="mb-6 text-lg leading-relaxed text-zinc-300">
                {questions[currentQuestion]}
              </p>

              {/* ANSWER */}

              <textarea
                rows={7}
                placeholder="Type your answer here..."
                value={
                  answers[currentQuestion] || ""
                }
                onChange={(e) =>
                  handleAnswerChange(
                    currentQuestion,
                    e.target.value
                  )
                }
                className="w-full resize-none rounded-xl border border-zinc-700 bg-zinc-800 p-4 text-white outline-none placeholder:text-zinc-500 focus:border-violet-500"
              />

              {/* BUTTONS */}

              <div className="mt-5 flex flex-wrap gap-4">

                {/* PREVIOUS */}

                <button
                  onClick={() =>
                    setCurrentQuestion(
                      (prev) => prev - 1
                    )
                  }
                  disabled={
                    currentQuestion === 0 ||
                    evaluating[currentQuestion]
                  }
                  className="rounded-xl bg-zinc-700 px-6 py-3 font-semibold text-white transition hover:bg-zinc-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ← Previous
                </button>

                {/* CHECK ANSWER */}

                <button
                  onClick={() =>
                    handleEvaluate(
                      questions[currentQuestion],
                      currentQuestion
                    )
                  }
                  disabled={
                    !isCurrentAnswerWritten ||
                    evaluating[currentQuestion]
                  }
                  className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {evaluating[currentQuestion]
                    ? "🤖 Checking..."
                    : isCurrentAnswerChecked
                    ? "✓ Answer Checked"
                    : "✓ Check Answer"}
                </button>

                {/* NEXT */}

                {currentQuestion <
                  questions.length - 1 && (

                  <button
                    onClick={() => {

                      if (
                        !answers[currentQuestion]?.trim()
                      ) {
                        alert(
                          "Please answer this question first."
                        );
                        return;
                      }

                      if (
                        !results[currentQuestion]
                      ) {
                        alert(
                          "Please check your answer before moving to the next question."
                        );
                        return;
                      }

                      setCurrentQuestion(
                        (prev) => prev + 1
                      );
                    }}
                    disabled={
                      evaluating[currentQuestion]
                    }
                    className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next Question →
                  </button>

                )}

                {/* FINISH */}

                {currentQuestion ===
                  questions.length - 1 && (

                  <button
                    onClick={handleFinishInterview}
                    disabled={
                      saving ||
                      evaluating[currentQuestion]
                    }
                    className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving
                      ? "💾 Saving..."
                      : "🏁 Finish Interview"}
                  </button>

                )}

              </div>

              {/* FEEDBACK */}

              {results[currentQuestion] && (

                <div className="mt-8 rounded-2xl border border-zinc-700 bg-zinc-800 p-6">

                  {/* SCORE */}

                  <div className="flex items-center justify-between">

                    <h2 className="text-2xl font-bold text-green-400">
                      ⭐ Score:{" "}
                      {results[currentQuestion].score}
                      /10
                    </h2>

                    <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm text-green-400">
                      AI Evaluated
                    </span>

                  </div>

                  {/* FEEDBACK */}

                  <div className="mt-6">

                    <h3 className="mb-2 font-semibold text-violet-400">
                      Feedback
                    </h3>

                    <p className="leading-relaxed text-zinc-300">
                      {
                        results[
                          currentQuestion
                        ].feedback
                      }
                    </p>

                  </div>

                  {/* IMPROVEMENT */}

                  <div className="mt-6">

                    <h3 className="mb-2 font-semibold text-yellow-400">
                      Improvement
                    </h3>

                    <p className="leading-relaxed text-zinc-300">
                      {
                        results[
                          currentQuestion
                        ].improvement
                      }
                    </p>

                  </div>

                  {/* IDEAL ANSWER */}

                  <div className="mt-6">

                    <h3 className="mb-2 font-semibold text-cyan-400">
                      Ideal Answer
                    </h3>

                    <p className="whitespace-pre-line leading-relaxed text-zinc-300">
                      {
                        results[
                          currentQuestion
                        ].idealAnswer
                      }
                    </p>

                  </div>

                </div>

              )}

            </div>

          </div>

        )}

      </div>

    </DashboardLayout>
  );
}

export default Interview;