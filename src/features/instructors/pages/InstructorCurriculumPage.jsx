
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  BookOpen,
  Clock3,
  FileQuestion,
  Plus,
  Video,
} from 'lucide-react'

import { Link, useParams } from 'react-router-dom'

import { instructorCourses } from '../../../data/instructorDashboard'
import { initialCurriculum } from '../../../data/instructorCurriculum'

import CurriculumSection from '../components/curriculum/CurriculumSection'
import LessonForm from '../components/curriculum/LessonForm'

function InstructorCurriculumPage() {
  const { slug } = useParams()

  const course = instructorCourses.find((item) => item.slug === slug)

  const [sections, setSections] = useState(() =>
    JSON.parse(JSON.stringify(initialCurriculum[slug] || [])),
  )

  const [activeSectionId, setActiveSectionId] = useState(null)
  const [editingLesson, setEditingLesson] = useState(null)
  const [isLessonFormOpen, setIsLessonFormOpen] = useState(false)

  useEffect(() => {
    setSections(
      JSON.parse(JSON.stringify(initialCurriculum[slug] || [])),
    )
    setActiveSectionId(null)
    setEditingLesson(null)
    setIsLessonFormOpen(false)
  }, [slug])

  const totalLessons = useMemo(
    () =>
      sections.reduce(
        (total, section) => total + section.lessons.length,
        0,
      ),
    [sections],
  )

  const totalDuration = useMemo(() => {
    let totalSeconds = 0

    sections.forEach((section) => {
      section.lessons.forEach((lesson) => {
        const [minutes = 0, seconds = 0] = (
          lesson.duration || '0:00'
        )
          .split(':')
          .map(Number)

        totalSeconds += minutes * 60 + seconds
      })
    })

    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)

    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
  }, [sections])

  const addSection = () => {
    const newSection = {
      id: Date.now(),
      title: `New Section ${sections.length + 1}`,
      lessons: [],
    }

    setSections((previous) => [...previous, newSection])
  }

  const renameSection = (sectionId, newTitle) => {
    setSections((previous) =>
      previous.map((section) =>
        section.id === sectionId
          ? { ...section, title: newTitle }
          : section,
      ),
    )
  }

  const deleteSection = (sectionId) => {
    setSections((previous) =>
      previous.filter((section) => section.id !== sectionId),
    )
  }

  const moveSection = (index, direction) => {
    const newIndex = index + direction

    if (newIndex < 0 || newIndex >= sections.length) return

    setSections((previous) => {
      const updated = [...previous]

      ;[updated[index], updated[newIndex]] = [
        updated[newIndex],
        updated[index],
      ]

      return updated
    })
  }

  const openAddLesson = (sectionId) => {
    setActiveSectionId(sectionId)
    setEditingLesson(null)
    setIsLessonFormOpen(true)
  }

  const openEditLesson = (sectionId, lesson) => {
    setActiveSectionId(sectionId)
    setEditingLesson(lesson)
    setIsLessonFormOpen(true)
  }

  const saveLesson = (lessonData) => {
    setSections((previous) =>
      previous.map((section) => {
        if (section.id !== activeSectionId) return section

        if (editingLesson) {
          return {
            ...section,
            lessons: section.lessons.map((lesson) =>
              lesson.id === editingLesson.id
                ? { ...lesson, ...lessonData }
                : lesson,
            ),
          }
        }

        return {
          ...section,
          lessons: [
            ...section.lessons,
            {
              ...lessonData,
              id: Date.now(),
            },
          ],
        }
      }),
    )

    setIsLessonFormOpen(false)
    setEditingLesson(null)
    setActiveSectionId(null)
  }

  const deleteLesson = (sectionId, lessonId) => {
    setSections((previous) =>
      previous.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              lessons: section.lessons.filter(
                (lesson) => lesson.id !== lessonId,
              ),
            }
          : section,
      ),
    )
  }

  const moveLesson = (sectionId, index, direction) => {
    setSections((previous) =>
      previous.map((section) => {
        if (section.id !== sectionId) return section

        const newIndex = index + direction

        if (
          newIndex < 0 ||
          newIndex >= section.lessons.length
        ) {
          return section
        }

        const updatedLessons = [...section.lessons]

        ;[updatedLessons[index], updatedLessons[newIndex]] = [
          updatedLessons[newIndex],
          updatedLessons[index],
        ]

        return {
          ...section,
          lessons: updatedLessons,
        }
      }),
    )
  }

  if (!course) {
    return (
      <div className="rounded-2xl border border-border bg-white p-10 text-center">
        <h1 className="text-xl font-bold text-heading">
          Course Not Found
        </h1>

        <p className="mt-2 text-sm text-muted">
          The course curriculum you're looking for does not exist.
        </p>

        <Link
          to="/instructor/courses"
          className="mt-5 inline-flex rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white"
        >
          Back to My Courses
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-10">
      {/* Page Header */}
      <div>
        <Link
          to="/instructor/courses"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-brand-600"
        >
          <ArrowLeft size={17} />
          Back to My Courses
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-brand-600">
              Course Curriculum
            </p>

            <h1 className="mt-1 text-2xl font-bold text-heading sm:text-3xl">
              {course.title}
            </h1>

            <p className="mt-2 text-sm text-muted">
              Organize your course content into sections and lessons.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to={`/instructor/courses/${slug}/quizzes`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-brand-600 transition hover:bg-brand-50"
            >
              <FileQuestion size={18} />
              Manage Quizzes
            </Link>

            <button
              type="button"
              onClick={addSection}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <Plus size={18} />
              Add Section
            </button>
          </div>
        </div>
      </div>

      {/* Curriculum Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center gap-3 text-brand-600">
            <BookOpen size={20} />

            <span className="text-sm font-medium text-muted">
              Total Sections
            </span>
          </div>

          <p className="mt-3 text-2xl font-bold text-heading">
            {sections.length.toString().padStart(2, '0')}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center gap-3 text-brand-600">
            <Video size={20} />

            <span className="text-sm font-medium text-muted">
              Total Lessons
            </span>
          </div>

          <p className="mt-3 text-2xl font-bold text-heading">
            {totalLessons.toString().padStart(2, '0')}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center gap-3 text-brand-600">
            <Clock3 size={20} />

            <span className="text-sm font-medium text-muted">
              Total Duration
            </span>
          </div>

          <p className="mt-3 text-2xl font-bold text-heading">
            {totalDuration}
          </p>
        </div>
      </div>

      {/* Course Content */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-heading">
            Course Content
          </h2>

          <p className="mt-1 text-sm text-muted">
            Manage the order and content of your course lessons.
          </p>
        </div>

        {sections.length > 0 ? (
          sections.map((section, index) => (
            <CurriculumSection
              key={section.id}
              section={section}
              index={index}
              total={sections.length}
              onRename={(title) =>
                renameSection(section.id, title)
              }
              onDelete={() => deleteSection(section.id)}
              onMoveUp={() => moveSection(index, -1)}
              onMoveDown={() => moveSection(index, 1)}
              onAddLesson={() => openAddLesson(section.id)}
              onEditLesson={(lesson) =>
                openEditLesson(section.id, lesson)
              }
              onDeleteLesson={(lessonId) =>
                deleteLesson(section.id, lessonId)
              }
              onMoveLesson={(lessonIndex, direction) =>
                moveLesson(section.id, lessonIndex, direction)
              }
            />
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
            <BookOpen size={36} className="mx-auto text-muted" />

            <h3 className="mt-4 font-semibold text-heading">
              No sections created yet
            </h3>

            <p className="mt-2 text-sm text-muted">
              Start building your course by adding your first section.
            </p>

            <button
              type="button"
              onClick={addSection}
              className="mt-5 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white"
            >
              Add First Section
            </button>
          </div>
        )}
      </section>

      {/* Lesson Form Modal */}
      {isLessonFormOpen && (
        <LessonForm
          lesson={editingLesson}
          onSave={saveLesson}
          onClose={() => {
            setIsLessonFormOpen(false)
            setEditingLesson(null)
            setActiveSectionId(null)
          }}
        />
      )}
    </div>
  )
}

export default InstructorCurriculumPage
