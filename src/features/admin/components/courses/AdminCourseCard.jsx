
import { BookOpen, Clock3, Eye, Pencil, Trash2, UploadCloud, UserRound } from 'lucide-react'
import { toast } from 'sonner'
import adminCourseService from '../../services/adminCourseService'
import { Link } from 'react-router-dom'
import AdminCourseStatusBadge from './AdminCourseStatusBadge'

function AdminCourseCard({ course }) {
  const formattedDate = new Date(`${course.submittedAt}T00:00:00`).toLocaleDateString(
    'en-US',
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }
  )

  return (
    <article className="rounded-2xl border border-border bg-white p-5 transition hover:border-brand-200 hover:shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-600">
            {course.category}
          </p>
          <h3 className="text-base font-bold text-heading">{course.title}</h3>
        </div>

        <AdminCourseStatusBadge status={course.status} />
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">
        {course.description}
      </p>

      <div className="mt-5 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
        <div className="flex items-center gap-2 text-sm text-muted">
          <UserRound size={16} />
          <span>{course.instructor.name}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted">
          <BookOpen size={16} />
          <span>{course.totalLessons} lessons</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted">
          <Clock3 size={16} />
          <span>{course.duration}</span>
        </div>

        <div className="text-sm font-semibold text-heading">
          {course.price === 0 ? 'Free' : `$${course.price.toFixed(2)}`}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">Submitted: {formattedDate}</p>

        <div className="flex items-center gap-2">
        <Link
          to={`/admin/courses/${course.id}/edit`}
          className="inline-flex items-center gap-2 rounded-xl border border-border px-3 py-2.5 text-sm font-semibold text-heading hover:bg-slate-50"
        >
          <Pencil size={16} />
          Edit
        </Link>
        {course.status !== 'Published' && (
          <button
            type="button"
            onClick={async () => {
              try {
                await adminCourseService.publishCourse(course.id)
                toast.success('Course published successfully.')
                window.location.reload()
              } catch (error) {
                toast.error(error.message)
              }
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 px-3 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
          >
            <UploadCloud size={16} />
            Publish
          </button>
        )}
        <button
          type="button"
          onClick={async () => {
            if (!window.confirm(`Delete "${course.title}"? This cannot be undone.`)) return

            try {
              await adminCourseService.deleteCourse(course.id)
              toast.success('Course deleted successfully.')
              window.location.reload()
            } catch (error) {
              toast.error(error.message)
            }
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          <Trash2 size={16} />
          Delete
        </button>
        <Link
          to={`/admin/courses/${course.id}/review`}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <Eye size={16} />
          Review course
        </Link>
        </div>
      </div>

      {course.status === 'Rejected' && course.rejectionReason && (
        <div className="mt-4 rounded-xl bg-red-50 p-3">
          <p className="text-xs font-semibold text-red-700">Rejection reason</p>
          <p className="mt-1 text-sm text-red-700">{course.rejectionReason}</p>
        </div>
      )}
    </article>
  )
}

export default AdminCourseCard
