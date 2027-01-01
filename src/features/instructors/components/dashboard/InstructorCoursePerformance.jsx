
import { BookOpen, Star, Users } from 'lucide-react'

function InstructorCoursePerformance({ courses }) {
  return (
    <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-heading">
            Course Performance
          </h2>
          <p className="mt-1 text-sm text-muted">
            Monitor how your courses are performing.
          </p>
        </div>

        <span className="text-xs font-medium text-brand-600">
          Top Performing Courses
        </span>
      </div>

      <div className="space-y-5">
        {courses.map((course) => (
          <article
            key={course.id}
            className="rounded-lg border border-border p-4"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${course.color}`}
              >
                <BookOpen size={23} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-heading">
                      {course.title}
                    </h3>

                    <p className="mt-1 text-xs text-muted">
                      {course.category}
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {course.status}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <Users size={15} />
                    <span>{course.students.toLocaleString()} Students</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted">
                    <Star size={15} className="fill-amber-400 text-amber-400" />
                    <span>{course.rating} Rating</span>
                  </div>

                  <div className="text-xs font-semibold text-heading">
                    {course.earnings} Earnings
                  </div>
                </div>

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-muted">
                      Completion Rate
                    </span>

                    <span className="text-xs font-bold text-heading">
                      {course.completionRate}%
                    </span>
                  </div>

                  <div
                    className="h-2 overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-label={`${course.title} completion rate`}
                    aria-valuenow={course.completionRate}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-brand-600 transition-all"
                      style={{ width: `${course.completionRate}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default InstructorCoursePerformance
