import { Sparkles, ArrowRight } from "lucide-react";

function RecommendationCard({ recommendation }) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-violet-600 p-3">
          <Sparkles size={22} className="text-white" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">
            AI Recommendation
          </h2>

          <p className="text-sm text-zinc-400">
            Personalized suggestion for today
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-zinc-800/70 p-5">
        <p className="text-zinc-300 leading-7">
          {recommendation}
        </p>
      </div>

      <button className="mt-6 flex items-center gap-2 font-semibold text-violet-400 transition hover:text-violet-300">
        Start Learning
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

export default RecommendationCard;