
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'

function LessonNavigation({
  currentIndex,
  totalLessons,
  isCompleted,
  onPrevious,
  onNext,
  onMarkComplete,
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <button
        type="button"
        onClick={onPrevious}
        disabled={currentIndex === 0}
        className="flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-heading transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ArrowLeft size={17} />
        Previous Lesson
      </button>

      <button
        type="button"
        onClick={onMarkComplete}
        disabled={isCompleted}
        className="flex items-center justify-center gap-2 rounded-lg border border-emerald-200 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <CheckCircle2 size={17} />
        {isCompleted ? 'Lesson Completed' : 'Mark as Complete'}
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={currentIndex === totalLessons - 1}
        className="flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next Lesson
        <ArrowRight size={17} />
      </button>
    </div>
  )
}

export default LessonNavigation
