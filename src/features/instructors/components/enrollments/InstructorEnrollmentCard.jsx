
import { CalendarDays, Mail } from 'lucide-react'

const statusStyles = {
  Active: 'bg-green-50 text-green-700',
  Completed: 'bg-blue-50 text-blue-700',
}

function InstructorEnrollmentCard({ enrollment }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-600">
            {enrollment.initials}
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold text-heading">
              {enrollment.studentName}
            </h3>

            <p className="mt-1 flex items-center gap-2 text-sm text-muted">
              <Mail size={14} />
              {enrollment.email}
            </p>
          </div>
        </div>

        <span
          className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
            statusStyles[enrollment.status] ||
            'bg-slate-100 text-slate-600'
          }`}
        >
          {enrollment.status}
        </span>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <p className="text-sm font-semibold text-heading">
          {enrollment.courseTitle}
        </p>

        <p className="mt-2 flex items-center gap-2 text-xs text-muted">
          <CalendarDays size={14} />
          Enrolled on{' '}
          {new Date(`${enrollment.enrolledAt}T00:00:00`).toLocaleDateString(
            'en-US',
            {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            },
          )}
        </p>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-muted">
              Course Progress
            </span>

            <span className="text-sm font-bold text-heading">
              {enrollment.progress}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-brand-600 transition-all"
              style={{ width: `${enrollment.progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default InstructorEnrollmentCard
