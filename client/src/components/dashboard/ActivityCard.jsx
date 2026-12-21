import { Clock3 } from "lucide-react";

function ActivityCard({ activities }) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-green-600 p-3">
          <Clock3 size={22} className="text-white" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">
            Recent Activity
          </h2>

          <p className="text-sm text-zinc-400">
            Your latest progress
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="rounded-xl bg-zinc-800/70 p-4 text-zinc-300"
          >
            {activity}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActivityCard;