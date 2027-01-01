
import {
  BookOpen,
  Clock3,
  Edit3,
  Eye,
  MoreVertical,
  Star,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const statusStyles = {
  Published: 'bg-green-50 text-green-700',
  Draft: 'bg-slate-100 text-slate-600',
  Pending: 'bg-amber-50 text-amber-700',
}

function InstructorCourseCard({ course }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover"
        />

        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
            statusStyles[course.status]
          }`}
        >
          {course.status}
        </span>

        <button
          type="button"
          aria-label={`More actions for ${course.title}`}
          className="absolute right-4 top-4 rounded-lg bg-white p-2 text-slate-700 shadow"
        >
          <MoreVertical size={18} />
        </button>
      </div>

      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
          {course.category}
        </p>

        <h3 className="mt-2 min-h-12 text-lg font-bold text-heading">
          {course.title}
        </h3>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-muted">
          {course.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <Users size={16} />
            {course.students.toLocaleString()} students
          </span>

          <span className="flex items-center gap-1.5">
            <BookOpen size={16} />
            {course.lessons} lessons
          </span>

          <span className="flex items-center gap-1.5">
            <Clock3 size={16} />
            {course.duration}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted">Course price</p>
            <p className="mt-1 font-bold text-heading">
              {course.price === 0 ? 'Free' : `$${course.price.toFixed(2)}`}
            </p>
          </div>

          <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
            <Star size={16} fill="currentColor" />
            {course.rating ? course.rating : 'No ratings'}
          </div>
        </div>

        <div className="mt-4 flex gap-2">
  {/* Edit Course */}
  <Link
    to={`/instructor/courses/${course.slug}/edit`}
    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
  >
    <Edit3 size={16} />
    Edit Course
  </Link>

  {/* Manage Curriculum */}
  <Link
    to={`/instructor/courses/${course.slug}/curriculum`}
    className="flex items-center justify-center rounded-xl border border-border px-3 py-2.5 text-brand-600 transition hover:bg-brand-50"
    aria-label={`Manage curriculum for ${course.title}`}
    title="Manage Curriculum"
  >
    <BookOpen size={17} />
  </Link>

  {/* View Course */}
  <Link
    to={`/courses/${course.slug}`}
    className="flex items-center justify-center rounded-xl border border-border px-3 py-2.5 text-heading transition hover:bg-slate-50"
    aria-label={`View ${course.title}`}
  >
    <Eye size={17} />
  </Link>
</div>
      </div>
    </article>
  )
}

export default InstructorCourseCard
