import { Target, Check, Clock3 } from "lucide-react";

function GoalCard({
  progress = 0,
  mockInterviewCompleted = false,
  codingPracticeCompleted = false,
  resumeReviewCompleted = false,
}) {
  // ==========================================
  // SAFE PROGRESS
  // ==========================================

  const safeProgress = Math.max(
    0,
    Math.min(Number(progress) || 0, 100)
  );

  // ==========================================
  // STATUS HELPER
  // ==========================================

  const getStatus = (completed) => {
    if (completed) {
      return {
        text: "Completed",
        className: "text-green-400",
        icon: <Check size={16} />,
      };
    }

    return {
      text: "Pending",
      className: "text-zinc-500",
      icon: <Clock3 size={16} />,
    };
  };

  // ==========================================
  // TASK STATUS
  // ==========================================

  const mockInterviewStatus = getStatus(
    mockInterviewCompleted
  );

  const codingStatus = getStatus(
    codingPracticeCompleted
  );

  const resumeStatus = getStatus(
    resumeReviewCompleted
  );

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">

      {/* HEADER */}

      <div className="mb-6 flex items-center gap-4">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600">
          <Target
            size={24}
            className="text-white"
          />
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">
            Daily Goal
          </h2>

          <p className="text-sm text-zinc-400">
            Complete today's preparation
          </p>
        </div>

      </div>

      {/* PROGRESS */}

      <div className="mb-2 flex justify-between">

        <span className="text-zinc-300">
          Overall Progress
        </span>

        <span className="font-semibold text-violet-400">
          {safeProgress}%
        </span>

      </div>

      <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-700"
          style={{
            width: `${safeProgress}%`,
          }}
        />

      </div>

      {/* DAILY TASKS */}

      <div className="mt-6 space-y-3">

        {/* MOCK INTERVIEW */}

        <div className="flex items-center justify-between rounded-xl bg-zinc-800 p-4">

          <div>
            <p className="font-medium text-white">
              🎤 Mock Interview
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Complete an AI mock interview
            </p>
          </div>

          <div
            className={`flex items-center gap-1 text-sm font-medium ${mockInterviewStatus.className}`}
          >
            {mockInterviewStatus.icon}
            {mockInterviewStatus.text}
          </div>

        </div>

        {/* CODING */}

        <div className="flex items-center justify-between rounded-xl bg-zinc-800 p-4">

          <div>
            <p className="font-medium text-white">
              💻 Coding Practice
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Solve today's coding problems
            </p>
          </div>

          <div
            className={`flex items-center gap-1 text-sm font-medium ${codingStatus.className}`}
          >
            {codingStatus.icon}
            {codingStatus.text}
          </div>

        </div>

        {/* RESUME */}

        <div className="flex items-center justify-between rounded-xl bg-zinc-800 p-4">

          <div>
            <p className="font-medium text-white">
              📄 Resume Review
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Improve your resume
            </p>
          </div>

          <div
            className={`flex items-center gap-1 text-sm font-medium ${resumeStatus.className}`}
          >
            {resumeStatus.icon}
            {resumeStatus.text}
          </div>

        </div>

      </div>

    </div>
  );
}

export default GoalCard;