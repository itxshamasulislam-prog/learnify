import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function EarningsChart({ data }) {
  const formatCurrency = (value) => `$${value.toLocaleString('en-US')}`

  return (
    <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-heading">
          Monthly Revenue
        </h2>
        <p className="mt-1 text-sm text-muted">
          Your earnings performance over the last six months.
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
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
              tickFormatter={(value) => `$${value}`}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 12 }}
              width={65}
            />

            <Tooltip
              formatter={(value) => [formatCurrency(value), 'Revenue']}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #E2E8F0',
              }}
            />

            <Bar
              dataKey="revenue"
              fill="#4F46E5"
              radius={[6, 6, 0, 0]}
              maxBarSize={45}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default EarningsChart