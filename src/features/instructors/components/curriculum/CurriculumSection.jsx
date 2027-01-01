
import { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  Edit2,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react'

import CurriculumLesson from './CurriculumLesson'

function CurriculumSection({
  section,
  index,
  total,
  onRename,
  onDelete,
  onMoveUp,
  onMoveDown,
  onAddLesson,
  onEditLesson,
  onDeleteLesson,
  onMoveLesson,
}) {
  const [isExpanded, setIsExpanded] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(section.title)

  const saveTitle = () => {
    if (!title.trim()) return

    onRename(title.trim())
    setIsEditing(false)
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-white">
      <div className="flex flex-wrap items-center gap-3 bg-slate-50 p-4">
        <div className="flex flex-1 items-center gap-3">
          <button
            type="button"
            onClick={() => setIsExpanded((previous) => !previous)}
            aria-label={isExpanded ? 'Collapse section' : 'Expand section'}
            className="rounded-lg p-1 text-muted hover:bg-slate-200"
          >
            {isExpanded ? (
              <ChevronDown size={20} />
            ) : (
              <ChevronUp size={20} />
            )}
          </button>

          {isEditing ? (
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') saveTitle()
                  if (event.key === 'Escape') {
                    setTitle(section.title)
                    setIsEditing(false)
                  }
                }}
                autoFocus
                className="min-w-0 flex-1 rounded-lg border border-border bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
              />

              <button
                type="button"
                onClick={saveTitle}
                aria-label="Save section title"
                className="rounded-lg p-2 text-green-600 hover:bg-green-50"
              >
                <Save size={17} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setTitle(section.title)
                  setIsEditing(false)
                }}
                aria-label="Cancel editing section title"
                className="rounded-lg p-2 text-muted hover:bg-slate-200"
              >
                <X size={17} />
              </button>
            </div>
          ) : (
            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-heading">
                Section {index + 1}: {section.title}
              </h3>
              <p className="mt-1 text-xs text-muted">
                {section.lessons.length}{' '}
                {section.lessons.length === 1 ? 'lesson' : 'lessons'}
              </p>
            </div>
          )}
        </div>

        {!isEditing && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onMoveUp}
              disabled={index === 0}
              aria-label="Move section up"
              className="rounded-lg p-2 text-muted hover:bg-slate-200 disabled:opacity-30"
            >
              <ChevronUp size={17} />
            </button>

            <button
              type="button"
              onClick={onMoveDown}
              disabled={index === total - 1}
              aria-label="Move section down"
              className="rounded-lg p-2 text-muted hover:bg-slate-200 disabled:opacity-30"
            >
              <ChevronDown size={17} />
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label="Rename section"
              className="rounded-lg p-2 text-brand-600 hover:bg-brand-50"
            >
              <Edit2 size={16} />
            </button>

            <button
              type="button"
              onClick={onDelete}
              aria-label="Delete section"
              className="rounded-lg p-2 text-red-500 hover:bg-red-50"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      {isExpanded && (
        <div className="space-y-3 p-4">
          {section.lessons.length > 0 ? (
            section.lessons.map((lesson, lessonIndex) => (
              <CurriculumLesson
                key={lesson.id}
                lesson={lesson}
                index={lessonIndex}
                total={section.lessons.length}
                onEdit={() => onEditLesson(lesson)}
                onDelete={() => onDeleteLesson(lesson.id)}
                onMoveUp={() => onMoveLesson(lessonIndex, -1)}
                onMoveDown={() => onMoveLesson(lessonIndex, 1)}
              />
            ))
          ) : (
            <p className="rounded-xl border border-dashed border-border p-5 text-center text-sm text-muted">
              No lessons in this section yet.
            </p>
          )}

          <button
            type="button"
            onClick={onAddLesson}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
          >
            <Plus size={17} />
            Add Lesson
          </button>
        </div>
      )}
    </section>
  )
}

export default CurriculumSection
