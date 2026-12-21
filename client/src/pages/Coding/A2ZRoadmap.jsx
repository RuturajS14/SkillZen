import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

const A2ZRoadmap = () => {
  const navigate = useNavigate();

  const [topics, setTopics] = useState([]);
  const [solvedIds, setSolvedIds] = useState(new Set());
  const [topicProblems, setTopicProblems] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const TOTAL_PROBLEMS = 180;

  useEffect(() => {
    const fetchRoadmapData = async () => {
      try {
        setLoading(true);
        setError("");

        // Fetch all topics
        const topicsResponse = await API.get("/a2z/topics");

        if (!topicsResponse.data.success) {
          throw new Error("Failed to load A2Z topics.");
        }

        const fetchedTopics = topicsResponse.data.topics || [];
        setTopics(fetchedTopics);

        // Fetch the user's solved problems
        const progressResponse = await API.get("/a2z/progress");

        const progress = progressResponse.data.progress || [];

        const uniqueSolvedIds = new Set(
          progress
            .filter((item) => item.solved && item.problem)
            .map((item) =>
              String(
                typeof item.problem === "object"
                  ? item.problem._id
                  : item.problem
              )
            )
        );

        setSolvedIds(uniqueSolvedIds);

        // Fetch problems for each topic to calculate topic progress
        const problemsResults = await Promise.all(
          fetchedTopics.map(async (topic) => {
            const topicName = topic.title || topic.name;

            if (!topicName) {
              return {
                topicName: "",
                problems: [],
              };
            }

            try {
              const response = await API.get(
                `/a2z/problems/topic/${encodeURIComponent(topicName)}`
              );

              return {
                topicName,
                problems: response.data.problems || [],
              };
            } catch (err) {
              console.error(
                `Failed to load problems for ${topicName}:`,
                err
              );

              return {
                topicName,
                problems: [],
              };
            }
          })
        );

        const problemsByTopic = {};

        problemsResults.forEach(({ topicName, problems }) => {
          if (topicName) {
            problemsByTopic[topicName] = problems;
          }
        });

        setTopicProblems(problemsByTopic);
      } catch (err) {
        console.error("A2Z roadmap error:", err);

        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to load Striver A2Z sheet."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmapData();
  }, []);

  const handleStartPractice = (topic) => {
    const topicName = topic.title || topic.name;

    if (!topicName) {
      console.error("Topic name is missing:", topic);
      return;
    }

    navigate(
      `/coding/a2z/topic?topic=${encodeURIComponent(topicName)}`
    );
  };

  const isProblemSolved = (problem) => {
    return solvedIds.has(String(problem._id));
  };

  const totalSolved = solvedIds.size;

  const overallProgress = Math.min(
    100,
    (totalSolved / TOTAL_PROBLEMS) * 100
  );

  if (loading) {
    return (
      <section className="mt-12">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8">
          <p className="text-zinc-400">
            Loading Striver A2Z Sheet...
          </p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mt-12">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8">
          <p className="text-red-400">{error}</p>
        </div>
      </section>
    );
  }

  if (topics.length === 0) {
    return (
      <section className="mt-12">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8">
          <p className="text-zinc-400">
            No A2Z topics available.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-12">
      {/* Header */}
      <div className="mb-6">
        <p className="mb-2 text-sm font-medium text-violet-400">
          Striver A2Z DSA Sheet
        </p>

        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Master Data Structures & Algorithms
        </h2>

        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          Follow a structured DSA roadmap and practice
          problems topic by topic.
        </p>
      </div>

      {/* Overall Progress: 180 Problems */}
      <div className="mb-8 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">
              Overall DSA Progress
            </h3>

            <p className="mt-1 text-sm text-zinc-400">
              Your progress across all 18 topics
            </p>
          </div>

          <span className="text-2xl font-bold text-violet-400">
            {overallProgress.toFixed(2)}%
          </span>
        </div>

        <div className="mb-3 h-3 overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-violet-500 transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        <div className="flex flex-wrap justify-between gap-2 text-sm text-zinc-400">
          <span>
            {totalSolved} / {TOTAL_PROBLEMS} problems solved
          </span>

          <span>
            {Math.max(0, TOTAL_PROBLEMS - totalSolved)} remaining
          </span>
        </div>
      </div>

      {/* Topic Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic, index) => {
          const topicName = topic.title || topic.name;
          const problems = topicProblems[topicName] || [];

          const topicSolved = problems.filter(isProblemSolved).length;

          const topicTotal = topic.totalProblems || problems.length;

          const topicProgress =
            topicTotal > 0
              ? Math.min(100, (topicSolved / topicTotal) * 100)
              : 0;

          return (
            <div
              key={topic._id || topic.id || index}
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:-translate-y-1 hover:border-violet-500/40 hover:bg-zinc-900"
            >
              {/* Number + Questions */}
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10 text-sm font-bold text-violet-400">
                  {topic.sectionNumber || index + 1}
                </span>

                <span className="text-xs text-zinc-500">
                  {topicTotal} Questions
                </span>
              </div>

              {/* Topic */}
              <h3 className="text-lg font-semibold text-white transition group-hover:text-violet-400">
                {topicName}
              </h3>

              <p className="mt-2 line-clamp-2 text-sm text-zinc-500">
                {topic.description ||
                  "Practice important problems from this DSA topic."}
              </p>

              {/* Topic Progress */}
              <div className="mt-5">
                <div className="mb-2 flex justify-between text-xs">
                  <span className="text-zinc-500">
                    Progress ({topicSolved}/{topicTotal})
                  </span>

                  <span className="text-violet-400">
                    {topicProgress.toFixed(0)}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-violet-500 transition-all duration-500"
                    style={{ width: `${topicProgress}%` }}
                  />
                </div>
              </div>

              {/* Start Practice */}
              <button
                type="button"
                onClick={() => handleStartPractice(topic)}
                className="mt-5 w-full rounded-xl border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-violet-500 hover:bg-violet-500/10 hover:text-violet-400"
              >
                Start Practice →
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default A2ZRoadmap;