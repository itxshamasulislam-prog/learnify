import { Star, Users } from 'lucide-react'

function CoursePerformanceTable({ courses }) {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-white">
      <div className="border-b border-border p-5 sm:p-6">
        <h2 className="text-lg font-bold text-heading">
          Course Performance
        </h2>
        <p className="mt-1 text-sm text-muted">
          Compare the performance of your published courses.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs font-semibold uppercase tracking-wide text-muted">
              <th className="px-5 py-4">Course</th>
              <th className="px-5 py-4">Students</th>
              <th className="px-5 py-4">Completion</th>
              <th className="px-5 py-4">Rating</th>
              <th className="px-5 py-4">Earnings</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {courses.map((course) => (
              <tr key={course.id} className="text-sm">
                <td className="px-5 py-5 font-semibold text-heading">
                  {course.title}
                </td>

                <td className="px-5 py-5">
                  <span className="flex items-center gap-2 text-slate-600">
                    <Users size={16} className="text-muted" />
                    {course.students.toLocaleString('en-US')}
                  </span>
                </td>

                <td className="px-5 py-5">
                  <div className="flex min-w-28 items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-brand-600"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.max(0, course.completion),
                          )}%`,
                        }}
                      />
                    </div>

                    <span className="text-xs font-semibold text-heading">
                      {course.completion}%
                    </span>
                  </div>
                </td>

                <td className="px-5 py-5">
                  <span className="flex items-center gap-1 font-semibold text-heading">
                    <Star size={15} className="fill-amber-400 text-amber-400" />
                    {course.rating.toFixed(1)}
                  </span>
                </td>

                <td className="px-5 py-5 font-semibold text-heading">
                  {formatCurrency(course.earnings)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {courses.length === 0 && (
        <p className="px-5 py-12 text-center text-sm text-muted">
          No course performance data available.
        </p>
      )}
    </section>
  )
}

export default CoursePerformanceTable