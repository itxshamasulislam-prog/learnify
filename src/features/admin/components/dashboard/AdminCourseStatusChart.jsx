
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

const chartColors = ['#4f46e5', '#f59e0b', '#94a3b8', '#ef4444']

function AdminCourseStatusChart({ data }) {
  return (
    <section className="rounded-2xl border border-border bg-white p-5">
      <div className="mb-5">
        <h2 className="text-base font-bold text-heading">
          Course Status
        </h2>
        <p className="mt-1 text-xs text-muted">
          Current course distribution
        </p>
      </div>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={85}
              paddingAngle={3}
            >
              {data.map((item, index) => (
                <Cell
                  key={item.name}
                  fill={chartColors[index % chartColors.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{
                backgroundColor:
                  chartColors[index % chartColors.length],
              }}
            />

            <div className="min-w-0">
              <p className="truncate text-xs text-body">{item.name}</p>
              <p className="text-sm font-bold text-heading">
                {item.value.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AdminCourseStatusChart
