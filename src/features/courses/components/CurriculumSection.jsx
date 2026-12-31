
import { useState } from 'react'
import { ChevronDown, ChevronUp, PlayCircle } from 'lucide-react'

function CurriculumSection({ sections }) {
  const [expandedSections, setExpandedSections] = useState([0])

  function toggleSection(index) {
    setExpandedSections((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white">
      {sections.map((section, index) => {
        const isExpanded = expandedSections.includes(index)

        return (
          <div
            key={section.title}
            className="border-b border-border last:border-b-0"
          >
            <button
              type="button"
              onClick={() => toggleSection(index)}
              aria-expanded={isExpanded}
              className="flex w-full items-center justify-between gap-4 bg-slate-50 px-4 py-4 text-left transition hover:bg-slate-100"
            >
              <div>
                <h3 className="font-semibold text-heading">
                  {section.title}
                </h3>

                <p className="mt-1 text-xs text-muted">
                  {section.lessons.length} lessons
                </p>
              </div>

              {isExpanded ? (
                <ChevronUp size={19} className="shrink-0 text-muted" />
              ) : (
                <ChevronDown size={19} className="shrink-0 text-muted" />
              )}
            </button>

            {isExpanded && (
              <ul className="divide-y divide-border px-4">
                {section.lessons.map((lesson, lessonIndex) => (
                  <li
                    key={`${section.title}-${lessonIndex}`}
                    className="flex items-center gap-3 py-3 text-sm text-body"
                  >
                    <PlayCircle
                      size={17}
                      className="shrink-0 text-brand-600"
                    />

                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default CurriculumSection
