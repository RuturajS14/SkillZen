import { ArrowUpRight } from "lucide-react";

function StatCard({
  title,
  value,
  icon,
  color,
  subtitle,
}) {
  return (
    <div className="group rounded-3xl border border-zinc-800 bg-zinc-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.25)]">
      <div className="flex items-center justify-between">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}
        >
          {icon}
        </div>

        <ArrowUpRight
          className="text-zinc-500 transition group-hover:text-violet-400"
          size={20}
        />
      </div>

      <h3 className="mt-6 text-zinc-400">
        {title}
      </h3>

      <h2 className="mt-2 text-4xl font-bold text-white">
        {value}
      </h2>

      <p className="mt-2 text-sm text-zinc-500">
        {subtitle}
      </p>
    </div>
  );
}

export default StatCard;