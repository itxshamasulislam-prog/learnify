
import { Star } from 'lucide-react'

function InstructorReviewCard({ review }) {
  return (
    <article className="rounded-2xl border border-border bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-600">
            {review.initials}
          </div>

          <div>
            <h3 className="font-semibold text-heading">
              {review.studentName}
            </h3>

            <p className="mt-1 text-xs text-muted">
              {new Date(`${review.date}T00:00:00`).toLocaleDateString(
                'en-US',
                {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                },
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1.5">
          <Star size={15} className="fill-amber-400 text-amber-400" />
          <span className="text-sm font-bold text-amber-700">
            {review.rating}.0
          </span>
        </div>
      </div>

      <p className="mt-4 text-xs font-semibold text-brand-600">
        {review.courseTitle}
      </p>

      <p className="mt-3 text-sm leading-6 text-muted">
        {review.comment}
      </p>

      {review.response && (
        <div className="mt-4 rounded-xl bg-slate-50 p-4">
          <p className="text-xs font-semibold text-heading">
            Instructor Response
          </p>

          <p className="mt-2 text-sm leading-6 text-muted">
            {review.response}
          </p>
        </div>
      )}
    </article>
  )
}

export default InstructorReviewCard
