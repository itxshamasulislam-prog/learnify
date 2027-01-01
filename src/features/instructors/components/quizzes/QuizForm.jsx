
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const emptyQuiz = {
  title: '',
  description: '',
  timeLimit: 20,
  passingScore: 70,
}

export default function QuizForm({ quiz, onSave, onClose }) {
  const [formData, setFormData] = useState(emptyQuiz)

  useEffect(() => {
    setFormData(
      quiz
        ? {
            title: quiz.title,
            description: quiz.description,
            timeLimit: quiz.timeLimit,
            passingScore: quiz.passingScore,
          }
        : emptyQuiz
    )
  }, [quiz])

  const handleSubmit = (event) => {
    event.preventDefault()

    onSave({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      timeLimit: Number(formData.timeLimit),
      passingScore: Number(formData.passingScore),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-heading">
              {quiz ? 'Edit Quiz' : 'Create Quiz'}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Configure your quiz details.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted hover:bg-slate-100"
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              Quiz Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  title: event.target.value,
                }))
              }
              placeholder="Enter quiz title"
              required
              className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  description: event.target.value,
                }))
              }
              rows={3}
              placeholder="Describe what students will learn..."
              className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-heading">
                Time Limit (minutes)
              </label>
              <input
                type="number"
                min="1"
                max="300"
                value={formData.timeLimit}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    timeLimit: event.target.value,
                  }))
                }
                required
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-heading">
                Passing Score (%)
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={formData.passingScore}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    passingScore: event.target.value,
                  }))
                }
                required
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-border pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-border px-5 py-2.5 text-sm font-medium text-heading hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
            >
              {quiz ? 'Save Changes' : 'Create Quiz'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
