import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function InterviewChart({ data = [] }) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
      {/* Header */}

      <div className="mb-6">
        <h2 className="text-xl font-bold text-white">
          Interview Progress
        </h2>

        <p className="mt-1 text-sm text-zinc-500">
          Your AI interview scores
        </p>
      </div>

      {/* No Data */}

      {data.length === 0 ? (
        <div className="flex h-80 items-center justify-center">
          <div className="text-center">
            <p className="text-lg font-semibold text-zinc-400">
              No interview data yet
            </p>

            <p className="mt-2 text-sm text-zinc-600">
              Complete an AI mock interview to see your progress.
            </p>
          </div>
        </div>
      ) : (
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 10,
              }}
            >
              <CartesianGrid
                stroke="#27272a"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="interview"
                stroke="#71717a"
                tick={{ fill: "#a1a1aa" }}
              />

              <YAxis
                domain={[0, 10]}
                stroke="#71717a"
                tick={{ fill: "#a1a1aa" }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#18181b",
                  border: "1px solid #3f3f46",
                  borderRadius: "12px",
                  color: "#ffffff",
                }}
                formatter={(value) => [
                  `${value}/10`,
                  "Score",
                ]}
              />

              <Line
                type="monotone"
                dataKey="score"
                stroke="#8b5cf6"
                strokeWidth={4}
                dot={{
                  r: 5,
                  fill: "#8b5cf6",
                }}
                activeDot={{
                  r: 7,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default InterviewChart;