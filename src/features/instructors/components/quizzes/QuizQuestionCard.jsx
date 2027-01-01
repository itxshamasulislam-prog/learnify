
import { Edit3, GripVertical, Trash2 } from 'lucide-react'

export default function QuizQuestionCard({
  question,
  index,
  onEdit,
  onDelete,
}) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5">
      <div className="flex items-start gap-3">
        <div className="mt-1 text-muted">
          <GripVertical size={18} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <p className="mb-1 text-xs font-medium text-muted">
                Question {index + 1}
              </p>

              <h3 className="font-semibold text-heading">
                {question.question}
              </h3>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={onEdit}
                className="rounded-lg p-2 text-muted transition hover:bg-brand-50 hover:text-brand-600"
                aria-label="Edit question"
              >
                <Edit3 size={17} />
              </button>

              <button
                type="button"
                onClick={onDelete}
                className="rounded-lg p-2 text-muted transition hover:bg-red-50 hover:text-red-600"
                aria-label="Delete question"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {question.options.map((option, optionIndex) => {
              const isCorrect = optionIndex === question.correctAnswer

              return (
                <div
                  key={optionIndex}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm ${
                    isCorrect
                      ? 'border-green-200 bg-green-50 text-green-700'
                      : 'border-border bg-slate-50 text-muted'
                  }`}
                >
                  <span className="font-semibold">
                    {String.fromCharCode(65 + optionIndex)}.
                  </span>

                  <span className="flex-1">{option}</span>

                  {isCorrect && (
                    <span className="text-xs font-semibold">Correct</span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
