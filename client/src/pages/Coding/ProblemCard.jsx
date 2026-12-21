import React from "react";

const ProblemCard = ({ problem }) => {
  const difficultyStyles = {
    Easy: "text-green-400 bg-green-400/10",
    Medium: "text-yellow-400 bg-yellow-400/10",
    Hard: "text-red-400 bg-red-400/10",
  };

  return (
    <div className="group flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition-all duration-300 hover:border-violet-500/40 hover:bg-zinc-900">
      <div className="flex items-center gap-4">
        {/* Problem Number */}
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-800 text-sm font-semibold text-zinc-400">
          {problem.id}
        </div>

        {/* Problem Information */}
        <div>
          <h3 className="text-base font-semibold text-white transition group-hover:text-violet-400">
            {problem.title}
          </h3>

          <div className="mt-2 flex items-center gap-3">
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                difficultyStyles[problem.difficulty]
              }`}
            >
              {problem.difficulty}
            </span>

            <span className="text-xs text-zinc-500">
              {problem.topic}
            </span>
          </div>
        </div>
      </div>

      {/* Action */}
      <button className="rounded-xl border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:border-violet-500 hover:bg-violet-500/10 hover:text-violet-400">
        Solve
      </button>
    </div>
  );
};

export default ProblemCard;