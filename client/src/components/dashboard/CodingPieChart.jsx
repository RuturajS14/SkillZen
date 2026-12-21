import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#8b5cf6", "#27272a"];

function CodingPieChart({
  solved = 0,
  total = 180,
  easy = 0,
  medium = 0,
  hard = 0,
}) {
  const safeSolved = Math.max(
    0,
    Math.min(Number(solved) || 0, Number(total) || 180)
  );

  const safeTotal = Number(total) || 180;

  const remaining = Math.max(
    safeTotal - safeSolved,
    0
  );

  const percentage = Math.round(
    (safeSolved / safeTotal) * 100
  );

  const data = [
    {
      name: "Solved",
      value: safeSolved,
    },
    {
      name: "Remaining",
      value: remaining,
    },
  ];

  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">

      {/* HEADER */}

      <div className="mb-6">
        <h2 className="text-xl font-bold text-white">
          Coding Progress
        </h2>

        <p className="mt-1 text-sm text-zinc-500">
          Your coding roadmap progress
        </p>
      </div>

      {/* PIE CHART */}

      <div className="h-72">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <PieChart>
            <Pie
              data={data}
              innerRadius={70}
              outerRadius={100}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: "#18181b",
                border: "1px solid #3f3f46",
                borderRadius: "12px",
                color: "#ffffff",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* MAIN PERCENTAGE */}

      <div className="mt-2 text-center">
        <p className="text-3xl font-bold text-violet-400">
          {percentage}%
        </p>

        <p className="mt-1 text-sm text-zinc-400">
          {safeSolved} of {safeTotal} coding problems solved
        </p>
      </div>

      {/* DIFFICULTY BREAKDOWN */}

      <div className="mt-6 grid grid-cols-3 gap-3">

        {/* EASY */}

        <div className="rounded-xl bg-zinc-800 p-4 text-center">
          <p className="text-sm text-zinc-400">
            Easy
          </p>

          <p className="mt-2 text-2xl font-bold text-green-400">
            {easy}
          </p>

          <p className="text-xs text-zinc-500">
            Solved
          </p>
        </div>

        {/* MEDIUM */}

        <div className="rounded-xl bg-zinc-800 p-4 text-center">
          <p className="text-sm text-zinc-400">
            Medium
          </p>

          <p className="mt-2 text-2xl font-bold text-yellow-400">
            {medium}
          </p>

          <p className="text-xs text-zinc-500">
            Solved
          </p>
        </div>

        {/* HARD */}

        <div className="rounded-xl bg-zinc-800 p-4 text-center">
          <p className="text-sm text-zinc-400">
            Hard
          </p>

          <p className="mt-2 text-2xl font-bold text-red-400">
            {hard}
          </p>

          <p className="text-xs text-zinc-500">
            Solved
          </p>
        </div>

      </div>

    </div>
  );
}

export default CodingPieChart;