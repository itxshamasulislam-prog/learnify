
import {
  Award,
  CalendarDays,
  Download,
  Eye,
} from 'lucide-react'

function CertificateCard({ certificate, onView, onDownload }) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      {/* Certificate Preview */}
      <div className="bg-slate-50 p-4">
        <div className="relative flex min-h-52 flex-col items-center justify-center border-2 border-amber-300 bg-white p-5 text-center">

          <div className="absolute inset-1 border border-amber-200 pointer-events-none" />

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <Award size={27} />
          </div>

          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
            Learnify
          </p>

          <h3 className="mt-2 text-xl font-serif font-bold text-slate-800">
            Certificate
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            OF COMPLETION
          </p>

          <div className="mt-4 h-px w-20 bg-amber-300" />

          <p className="mt-3 line-clamp-2 text-sm font-semibold text-slate-700">
            {certificate.courseTitle}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Awarded to {certificate.studentName}
          </p>

        </div>
      </div>

      {/* Certificate Information */}
      <div className="p-5">

        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-brand-600">
              {certificate.category}
            </span>

            <h3 className="mt-2 text-base font-bold leading-6 text-heading">
              {certificate.courseTitle}
            </h3>
          </div>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <Award size={21} />
          </div>
        </div>

        <p className="mt-3 text-xs text-muted">
          Instructor: {certificate.instructor}
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs text-muted">
          <CalendarDays size={15} />

          <span>
            Completed: {certificate.completionDate}
          </span>
        </div>

        <div className="mt-3 rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-muted">
            Certificate ID
          </p>

          <p className="mt-1 text-sm font-semibold tracking-wide text-heading">
            {certificate.certificateId}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-5 grid grid-cols-2 gap-3">

          <button
            type="button"
            onClick={() => onView(certificate)}
            className="flex items-center justify-center gap-2 rounded-lg border border-border px-3 py-2.5 text-sm font-semibold text-heading transition hover:bg-slate-50"
          >
            <Eye size={16} />
            View
          </button>

          <button
            type="button"
            onClick={() => onDownload(certificate)}
            className="flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            <Download size={16} />
            Download
          </button>

        </div>

      </div>
    </article>
  )
}

export default CertificateCard
