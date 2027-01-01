
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  XCircle,
} from 'lucide-react'

function QuizResultCard({ result }) {
  const isPassed = result.status === 'passed'

  return (
    <article className="rounded-2xl border border-border bg-white p-5 transition hover:border-brand-200 hover:shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            {result.category}
          </p>

          <h3 className="mt-2 text-lg font-bold text-heading">
            {result.quizTitle}
          </h3>

          <p className="mt-1 text-sm text-muted">
            {result.courseTitle}
          </p>
        </div>

        <span
          className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
            isPassed
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-red-50 text-red-700'
          }`}
        >
          {isPassed ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
          {isPassed ? 'Passed' : 'Failed'}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-4">
        <div>
          <p className="text-xs text-muted">Your Score</p>
          <p className="mt-1 text-xl font-bold text-heading">
            {result.score}%
          </p>
        </div>

        <div>
          <p className="text-xs text-muted">Correct Answers</p>
          <p className="mt-1 text-xl font-bold text-heading">
            {result.correctAnswers}/{result.totalQuestions}
          </p>
        </div>

        <div>
          <p className="text-xs text-muted">Passing Score</p>
          <p className="mt-1 text-xl font-bold text-heading">
            {result.passingScore}%
          </p>
        </div>

        <div>
          <p className="text-xs text-muted">Duration</p>
          <p className="mt-1 text-xl font-bold text-heading">
            {result.duration}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={14} />
            {new Date(`${result.attemptedAt}T00:00:00`).toLocaleDateString(
              'en-US',
              { month: 'short', day: 'numeric', year: 'numeric' },
            )}
          </span>

          <span className="flex items-center gap-1.5">
            <Clock3 size={14} />
            {result.duration}
          </span>
        </div>

        <Link
          to={`/student/quiz-results/${result.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
        >
          View Details
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}

export default QuizResultCard
