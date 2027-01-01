
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function QuizScoreChart({ results }) {
  const chartData = [...results]
    .reverse()
    .map((result, index) => ({
      name: `Quiz ${index + 1}`,
      quizTitle: result.quizTitle,
      score: result.score,
    }))

  return (
    <section className="rounded-2xl border border-border bg-white p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-heading">
            Score Performance
          </h2>
          <p className="mt-1 text-sm text-muted">
            Your scores across recent quiz attempts.
          </p>
        </div>

        <span className="w-fit rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          Passing score: 60%
        </span>
      </div>

      {chartData.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-muted">
          No quiz performance data available yet.
        </div>
      ) : (
        <div className="mt-6 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />

              <XAxis
                dataKey="name"
                tick={{ fill: '#64748B', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                domain={[0, 100]}
                tick={{ fill: '#64748B', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `${value}%`}
              />

              <Tooltip
                cursor={{ fill: '#F8FAFC' }}
                formatter={(value) => [`${value}%`, 'Score']}
                labelFormatter={(label, payload) =>
                  payload?.[0]?.payload?.quizTitle || label
                }
              />

              <ReferenceLine
                y={60}
                stroke="#F59E0B"
                strokeDasharray="5 5"
              />

              <Bar
                dataKey="score"
                fill="#4F46E5"
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}

export default QuizScoreChart
