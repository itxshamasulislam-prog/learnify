
import { useEffect, useState } from 'react'
import { Plus, Trash2, X } from 'lucide-react'

const createEmptyQuestion = () => ({
  question: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
})

export default function QuizQuestionForm({
  question,
  onSave,
  onClose,
}) {
  const [formData, setFormData] = useState(createEmptyQuestion)

  useEffect(() => {
    if (question) {
      setFormData({
        question: question.question,
        options: [...question.options],
        correctAnswer: question.correctAnswer,
      })
    } else {
      setFormData(createEmptyQuestion())
    }
  }, [question])

  const updateOption = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      options: prev.options.map((option, optionIndex) =>
        optionIndex === index ? value : option
      ),
    }))
  }

  const addOption = () => {
    if (formData.options.length >= 6) return

    setFormData((prev) => ({
      ...prev,
      options: [...prev.options, ''],
    }))
  }

  const removeOption = (index) => {
    if (formData.options.length <= 2) return

    setFormData((prev) => ({
      ...prev,
      options: prev.options.filter((_, optionIndex) => optionIndex !== index),
      correctAnswer:
        prev.correctAnswer === index
          ? 0
          : prev.correctAnswer > index
            ? prev.correctAnswer - 1
            : prev.correctAnswer,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedQuestion = formData.question.trim()
    const trimmedOptions = formData.options.map((option) => option.trim())

    if (!trimmedQuestion || trimmedOptions.some((option) => !option)) {
      return
    }

    onSave({
      ...formData,
      question: trimmedQuestion,
      options: trimmedOptions,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-heading">
              {question ? 'Edit Question' : 'Add Question'}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Create a multiple-choice question for your quiz.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted transition hover:bg-slate-100"
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              Question
            </label>

            <textarea
              value={formData.question}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  question: event.target.value,
                }))
              }
              rows={3}
              placeholder="Enter your question..."
              required
              className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none transition focus:border-brand-500"
            />
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-medium text-heading">
                Answer Options
              </label>

              <span className="text-xs text-muted">
                Select the correct answer
              </span>
            </div>

            <div className="space-y-3">
              {formData.options.map((option, index) => (
                <div key={index} className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="correctAnswer"
                    checked={formData.correctAnswer === index}
                    onChange={() =>
                      setFormData((prev) => ({
                        ...prev,
                        correctAnswer: index,
                      }))
                    }
                    className="h-4 w-4 accent-brand-600"
                    aria-label={`Mark option ${index + 1} as correct`}
                  />

                  <input
                    type="text"
                    value={option}
                    onChange={(event) =>
                      updateOption(index, event.target.value)
                    }
                    placeholder={`Option ${index + 1}`}
                    required
                    className="min-w-0 flex-1 rounded-xl border border-border px-4 py-3 text-sm outline-none transition focus:border-brand-500"
                  />

                  {formData.options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOption(index)}
                      className="rounded-lg p-2 text-muted transition hover:bg-red-50 hover:text-red-600"
                      aria-label={`Remove option ${index + 1}`}
                    >
                      <Trash2 size={17} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addOption}
              disabled={formData.options.length >= 6}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={17} />
              Add Option
            </button>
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
              className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700"
            >
              {question ? 'Update Question' : 'Add Question'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
