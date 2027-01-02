import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function EnrollmentChart({ data }) {
  return (
    <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-heading">
          Enrollment Trends
        </h2>
        <p className="mt-1 text-sm text-muted">
          Monthly student enrollment activity.
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E2E8F0"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 12 }}
            />

            <Tooltip
              formatter={(value) => [value, 'Enrollments']}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #E2E8F0',
              }}
            />

            <Line
              type="monotone"
              dataKey="enrollments"
              stroke="#4F46E5"
              strokeWidth={3}
              dot={{ r: 4, fill: '#4F46E5' }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default EnrollmentChart