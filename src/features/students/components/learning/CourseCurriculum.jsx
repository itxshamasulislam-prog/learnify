
import { useState } from 'react'

import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock3,
  PlayCircle,
} from 'lucide-react'

function CourseCurriculum({
  sections,
  selectedLessonId,
  completedLessonIds,
  onSelectLesson,
}) {
  const [expandedSections, setExpandedSections] = useState(
    () => sections.map((section) => section.id),
  )

  const toggleSection = (sectionId) => {
    setExpandedSections((current) =>
      current.includes(sectionId)
        ? current.filter((id) => id !== sectionId)
        : [...current, sectionId],
    )
  }

  const totalLessons = sections.reduce(
    (total, section) => total + section.lessons.length,
    0,
  )

  const completedCount = completedLessonIds.length

  return (
    <aside className="overflow-hidden rounded-xl border border-border bg-white">
      <div className="border-b border-border p-5">
        <h2 className="font-bold text-heading">Course Content</h2>

        <p className="mt-1 text-xs text-muted">
          {completedCount} of {totalLessons} lessons completed
        </p>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-brand-600 transition-all"
            style={{
              width: `${totalLessons ? (completedCount / totalLessons) * 100 : 0}%`,
            }}
          />
        </div>
      </div>

      <div className="max-h-[650px] overflow-y-auto">
        {sections.map((section, index) => {
          const isExpanded = expandedSections.includes(section.id)

          const sectionCompleted = section.lessons.filter((lesson) =>
            completedLessonIds.includes(lesson.id),
          ).length

          return (
            <div key={section.id} className="border-b border-border last:border-0">
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                aria-expanded={isExpanded}
                className="flex w-full items-center justify-between gap-3 bg-slate-50 px-4 py-4 text-left hover:bg-slate-100"
              >
                <div>
                  <p className="text-xs font-semibold text-brand-600">
                    Section {index + 1}
                  </p>

                  <h3 className="mt-1 text-sm font-semibold text-heading">
                    {section.title}
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    {section.lessons.length} lessons · {sectionCompleted} completed
                  </p>
                </div>

                {isExpanded ? (
                  <ChevronDown size={18} className="shrink-0 text-muted" />
                ) : (
                  <ChevronRight size={18} className="shrink-0 text-muted" />
                )}
              </button>

              {isExpanded && (
                <div className="py-1">
                  {section.lessons.map((lesson) => {
                    const isSelected = selectedLessonId === lesson.id
                    const isCompleted = completedLessonIds.includes(lesson.id)

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => onSelectLesson(lesson)}
                        aria-current={isSelected ? 'true' : undefined}
                        className={`flex w-full items-start gap-3 px-4 py-3 text-left transition ${
                          isSelected
                            ? 'bg-brand-50'
                            : 'hover:bg-slate-50'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0">
                          {isCompleted ? (
                            <CheckCircle2
                              size={18}
                              className="text-emerald-600"
                            />
                          ) : isSelected ? (
                            <PlayCircle
                              size={18}
                              className="text-brand-600"
                            />
                          ) : (
                            <Circle size={18} className="text-slate-400" />
                          )}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-sm font-medium ${
                              isSelected
                                ? 'text-brand-600'
                                : 'text-heading'
                            }`}
                          >
                            {lesson.title}
                          </span>

                          <span className="mt-1 flex items-center gap-1 text-xs text-muted">
                            <Clock3 size={12} />
                            {lesson.duration}
                          </span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </aside>
  )
}

export default CourseCurriculum
