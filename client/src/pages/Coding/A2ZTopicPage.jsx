import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../../services/api";

const A2ZTopicPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingProblem, setUpdatingProblem] = useState(null);

  const params = new URLSearchParams(location.search);
  const topic = params.get("topic");

  // ==========================================
  // FETCH PROBLEMS + USER PROGRESS
  // ==========================================

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        if (!topic) {
          setError("No topic selected.");
          setLoading(false);
          return;
        }

        console.log("Fetching problems for:", topic);

        // ------------------------------------------
        // GET TOPIC PROBLEMS
        // ------------------------------------------

        const problemsResponse = await API.get(
          `/a2z/problems/topic/${encodeURIComponent(topic)}`
        );

        console.log(
          "A2Z Problems:",
          problemsResponse.data
        );

        if (!problemsResponse.data.success) {
          setError(
            problemsResponse.data.message ||
              "Failed to load problems."
          );

          setLoading(false);
          return;
        }

        const fetchedProblems =
          problemsResponse.data.problems || [];

        // ------------------------------------------
        // GET USER A2Z PROGRESS
        // ------------------------------------------

        const progressResponse =
          await API.get("/a2z/progress");

        console.log(
          "A2Z Progress:",
          progressResponse.data
        );

        const progress =
          progressResponse.data.progress || [];

        // Get IDs of solved problems
        const solvedIds = progress
          .filter((item) => item.solved && item.problem)
          .map((item) =>
            typeof item.problem === "object"
              ? item.problem._id
              : item.problem
          );

        setProblems(fetchedProblems);
        setSolvedProblems(solvedIds);
      } catch (err) {
        console.error(
          "A2Z problems/progress error:",
          err
        );

        setError(
          err.response?.data?.message ||
            "Failed to load A2Z problems."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [topic]);

  // ==========================================
  // CHECK WHETHER PROBLEM IS SOLVED
  // ==========================================

  const isProblemSolved = (problemId) => {
    return solvedProblems.includes(problemId);
  };

  // ==========================================
  // TOGGLE SOLVED
  // ==========================================
const handleToggleSolved = async (problemId) => {
  try {
    setUpdatingProblem(problemId);

    const response = await API.post(
      `/a2z/progress/${problemId}`
    );

    if (response.data.success) {
      const solved = response.data.solved;

      setSolvedProblems((previous) => {
        if (solved) {
          if (!previous.includes(problemId)) {
            return [...previous, problemId];
          }

          return previous;
        }

        return previous.filter((id) => id !== problemId);
      });

      // Notify other pages that coding progress changed
      window.dispatchEvent(
        new CustomEvent("codingProgressUpdated")
      );
    }
  } catch (err) {
    console.error("Toggle A2Z progress error:", err);

    alert(
      err.response?.data?.message ||
        "Failed to update problem progress."
    );
  } finally {
    setUpdatingProblem(null);
  }
};
  // ==========================================
  // SOLVED COUNT
  // ==========================================

  const solvedCount = problems.filter((problem) =>
    isProblemSolved(problem._id)
  ).length;

  // ==========================================
  // PROGRESS
  // ==========================================

  const progress = problems.length
    ? Math.round(
        (solvedCount / problems.length) * 100
      )
    : 0;

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-zinc-400">
            Loading {topic || "topic"} problems...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
            <p className="text-red-400">
              {error}
            </p>

            <button
              type="button"
              onClick={() => navigate("/coding")}
              className="mt-4 rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
            >
              ← Back to Coding
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">

        {/* ==========================================
            BACK
        ========================================== */}

        <button
          type="button"
          onClick={() => navigate("/coding")}
          className="mb-6 text-sm text-zinc-400 transition hover:text-white"
        >
          ← Back to Coding Practice
        </button>

        {/* ==========================================
            HEADER
        ========================================== */}

        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-violet-400">
            Striver A2Z DSA Sheet
          </p>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            {topic}
          </h1>

          <p className="mt-3 max-w-2xl text-zinc-400">
            Practice {topic} problems and improve
            your DSA skills.
          </p>
        </div>

        {/* ==========================================
            STATS
        ========================================== */}

        <div className="mb-8 grid gap-4 sm:grid-cols-3">

          {/* TOTAL */}

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <p className="text-sm text-zinc-500">
              Total Problems
            </p>

            <p className="mt-2 text-3xl font-bold">
              {problems.length}
            </p>
          </div>

          {/* SOLVED */}

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <p className="text-sm text-zinc-500">
              Solved
            </p>

            <p className="mt-2 text-3xl font-bold text-green-400">
              {solvedCount}
            </p>
          </div>

          {/* PROGRESS */}

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <p className="text-sm text-zinc-500">
              Progress
            </p>

            <p className="mt-2 text-3xl font-bold text-violet-400">
              {progress}%
            </p>
          </div>

        </div>

        {/* ==========================================
            PROGRESS BAR
        ========================================== */}

        <div className="mb-8 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">

          <div className="mb-3 flex items-center justify-between">

            <span className="text-sm text-zinc-400">
              Your Progress
            </span>

            <span className="text-sm font-medium text-violet-400">
              {solvedCount} / {problems.length}
            </span>

          </div>

          <div className="h-2 overflow-hidden rounded-full bg-zinc-800">

            <div
              className="h-full rounded-full bg-violet-500 transition-all duration-500"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

        {/* ==========================================
            PROBLEMS
        ========================================== */}

        <div className="space-y-4">

          {problems.length === 0 ? (

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center">

              <p className="text-zinc-400">
                No problems available for this topic.
              </p>

            </div>

          ) : (

            problems.map((problem, index) => {

              const solved = isProblemSolved(
                problem._id
              );

              const updating =
                updatingProblem === problem._id;

              return (
                <div
                  key={problem._id}
                  className={`group rounded-2xl border p-5 transition ${
                    solved
                      ? "border-green-500/30 bg-green-500/5"
                      : "border-zinc-800 bg-zinc-900/60 hover:border-violet-500/40 hover:bg-zinc-900"
                  }`}
                >

                  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                    {/* ==========================================
                        PROBLEM INFORMATION
                    ========================================== */}

                    <div className="flex items-start gap-4">

                      {/* NUMBER */}

                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                          solved
                            ? "bg-green-500/10 text-green-400"
                            : "bg-violet-500/10 text-violet-400"
                        }`}
                      >
                        {solved ? "✓" : index + 1}
                      </div>

                      <div>

                        {/* TITLE */}

                        <h2
                          className={`text-lg font-semibold transition ${
                            solved
                              ? "text-green-400"
                              : "text-white group-hover:text-violet-400"
                          }`}
                        >
                          {problem.title}
                        </h2>

                        {/* DESCRIPTION */}

                        <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-400">
                          {problem.description}
                        </p>

                        {/* TAGS */}

                        <div className="mt-3 flex flex-wrap gap-2">

                          {/* DIFFICULTY */}

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              problem.difficulty ===
                              "Easy"
                                ? "bg-green-500/10 text-green-400"
                                : problem.difficulty ===
                                  "Medium"
                                ? "bg-yellow-500/10 text-yellow-400"
                                : "bg-red-500/10 text-red-400"
                            }`}
                          >
                            {problem.difficulty}
                          </span>

                          {/* TAGS */}

                          {problem.tags?.map(
                            (tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-400"
                              >
                                {tag}
                              </span>
                            )
                          )}

                        </div>

                        {/* ==========================================
                            COMPANIES
                        ========================================== */}

                        {problem.companies?.length >
                          0 && (

                          <div className="mt-3">

                            <p className="text-xs text-zinc-500">
                              Asked by
                            </p>

                            <div className="mt-1 flex flex-wrap gap-2">

                              {problem.companies.map(
                                (company) => (
                                  <span
                                    key={company}
                                    className="text-xs text-zinc-400"
                                  >
                                    {company}
                                  </span>
                                )
                              )}

                            </div>

                          </div>
                        )}

                      </div>
                    </div>

                    {/* ==========================================
                        BUTTONS
                    ========================================== */}

                    <div className="flex shrink-0 flex-col gap-2 sm:flex-row">

                      {/* SOLVE */}

                      <a
                        href={problem.problemLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-violet-600 px-5 py-2.5 text-center text-sm font-medium text-white transition hover:bg-violet-500"
                      >
                        Solve →
                      </a>

                      {/* MARK SOLVED */}

                      <button
                        type="button"
                        disabled={updating}
                        onClick={() =>
                          handleToggleSolved(
                            problem._id
                          )
                        }
                        className={`rounded-xl px-5 py-2.5 text-center text-sm font-medium transition ${
                          solved
                            ? "border border-green-500/30 bg-green-500/10 text-green-400 hover:bg-red-500/10 hover:text-red-400"
                            : "border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-green-500/50 hover:bg-green-500/10 hover:text-green-400"
                        }`}
                      >
                        {updating
                          ? "Updating..."
                          : solved
                          ? "✓ Solved"
                          : "Mark Solved"}
                      </button>

                    </div>

                  </div>

                </div>
              );
            })
          )}

        </div>

      </div>
    </div>
  );
};

export default A2ZTopicPage;