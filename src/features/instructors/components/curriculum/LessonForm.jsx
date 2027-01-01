
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const emptyLesson = {
  title: '',
  type: 'video',
  duration: '',
  videoUrl: '',
  description: '',
  isPreview: false,
}

function LessonForm({ lesson, onSave, onClose }) {
  const [formData, setFormData] = useState(lesson || emptyLesson)

  useEffect(() => {
    setFormData(lesson || emptyLesson)
  }, [lesson])

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSave(formData)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
      <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-heading">
              {lesson ? 'Edit Lesson' : 'Add New Lesson'}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Add the learning content for this lesson.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lesson form"
            className="rounded-lg p-2 text-muted hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-heading">
              Lesson Title *
            </label>

            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              maxLength={120}
              placeholder="Enter lesson title"
              className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-heading">
              Lesson Type *
            </label>

            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
            >
              <option value="video">Video Lesson</option>
              <option value="text">Text Lesson</option>
            </select>
          </div>

          {formData.type === 'video' && (
            <div>
              <label className="mb-2 block text-sm font-semibold text-heading">
                Video URL
              </label>

              <input
                type="url"
                name="videoUrl"
                value={formData.videoUrl}
                onChange={handleChange}
                placeholder="https://example.com/video"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
              />
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold text-heading">
              Duration
            </label>

            <input
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g. 12:30"
              className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-heading">
              Lesson Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Describe what students will learn..."
              className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
          </div>

          <label className="flex items-center gap-3 rounded-xl border border-border p-4">
            <input
              type="checkbox"
              name="isPreview"
              checked={formData.isPreview}
              onChange={handleChange}
              className="h-4 w-4 accent-brand-600"
            />

            <span>
              <span className="block text-sm font-semibold text-heading">
                Free Preview
              </span>
              <span className="mt-1 block text-xs text-muted">
                Allow visitors to preview this lesson before enrollment.
              </span>
            </span>
          </label>

          <div className="flex justify-end gap-3 border-t border-border pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-heading hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              {lesson ? 'Save Lesson' : 'Add Lesson'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LessonForm
