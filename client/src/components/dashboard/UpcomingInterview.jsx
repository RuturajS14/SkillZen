import { CalendarClock, Video } from "lucide-react";

function UpcomingInterview({ interview }) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-blue-600 p-3">
          <CalendarClock size={22} className="text-white" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">
            Upcoming Interview
          </h2>

          <p className="text-sm text-zinc-400">
            Your next AI interview session
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4 rounded-2xl bg-zinc-800/70 p-5">

        <div className="flex items-center justify-between">
          <span className="text-zinc-400">Role</span>

          <span className="font-semibold text-white">
            {interview.role}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-zinc-400">Date</span>

          <span className="text-white">
            {interview.date}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-zinc-400">Time</span>

          <span className="text-white">
            {interview.time}
          </span>
        </div>

      </div>

      <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-semibold text-white transition hover:scale-[1.02]">
        <Video size={18} />
        Start Practice
      </button>
    </div>
  );
}

export default UpcomingInterview;