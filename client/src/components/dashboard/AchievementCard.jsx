import { Trophy, Star, Award } from "lucide-react";

function AchievementCard({ achievements }) {
  const icons = [
    <Trophy size={20} className="text-yellow-400" />,
    <Star size={20} className="text-blue-400" />,
    <Award size={20} className="text-green-400" />,
  ];

  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="mb-6 text-xl font-bold text-white">
        Achievements
      </h2>

      <div className="space-y-4">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-2xl bg-zinc-800/70 p-4"
          >
            <div className="rounded-xl bg-zinc-900 p-3">
              {icons[index % icons.length]}
            </div>

            <div>
              <h3 className="font-semibold text-white">
                {achievement}
              </h3>

              <p className="text-sm text-zinc-400">
                Achievement Unlocked
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AchievementCard;