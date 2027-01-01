
import { Plus, BarChart3 } from 'lucide-react'
import { Link } from 'react-router-dom'

function InstructorWelcome({ instructor }) {
  const initials = instructor.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <section className="flex flex-col gap-5 rounded-xl bg-gradient-to-r from-indigo-700 to-indigo-500 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div>
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
            {initials}
          </div>

          <div>
            <p className="text-sm text-indigo-100">
              Welcome back,
            </p>
            <h1 className="text-xl font-bold sm:text-2xl">
              {instructor.name}!
            </h1>
          </div>
        </div>

        <p className="max-w-xl text-sm leading-6 text-indigo-100">
          Here's an overview of your teaching performance. Keep inspiring
          students and sharing your knowledge.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/instructor/courses/create"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
        >
          <Plus size={17} />
          Create Course
        </Link>

        <Link
          to="/instructor/earnings"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <BarChart3 size={17} />
          View Analytics
        </Link>
      </div>
    </section>
  )
}

export default InstructorWelcome
