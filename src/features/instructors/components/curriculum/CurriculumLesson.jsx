
import {
  BookOpen,
  Edit2,
  FileText,
  GripVertical,
  PlayCircle,
  Trash2,
  Video,
  ArrowUp,
  ArrowDown,
} from 'lucide-react'

function CurriculumLesson({
  lesson,
  index,
  total,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-white p-3">
      <GripVertical size={18} className="shrink-0 text-slate-400" />

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
        {lesson.type === 'video' ? (
          <PlayCircle size={19} />
        ) : (
          <FileText size={19} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-semibold text-heading">
          {lesson.title}
        </h4>

        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="flex items-center gap-1">
            {lesson.type === 'video' ? (
              <Video size={13} />
            ) : (
              <BookOpen size={13} />
            )}
            {lesson.type === 'video' ? 'Video' : 'Text'}
          </span>

          <span>•</span>
          <span>{lesson.duration || 'No duration'}</span>

          {lesson.isPreview && (
            <>
              <span>•</span>
              <span className="font-semibold text-green-600">
                Free Preview
              </span>
            </>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onMoveUp}
          disabled={index === 0}
          aria-label="Move lesson up"
          className="rounded-lg p-2 text-muted hover:bg-slate-100 disabled:opacity-30"
        >
          <ArrowUp size={15} />
        </button>

        <button
          type="button"
          onClick={onMoveDown}
          disabled={index === total - 1}
          aria-label="Move lesson down"
          className="rounded-lg p-2 text-muted hover:bg-slate-100 disabled:opacity-30"
        >
          <ArrowDown size={15} />
        </button>

        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit lesson"
          className="rounded-lg p-2 text-brand-600 hover:bg-brand-50"
        >
          <Edit2 size={15} />
        </button>

        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete lesson"
          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  )
}

export default CurriculumLesson
