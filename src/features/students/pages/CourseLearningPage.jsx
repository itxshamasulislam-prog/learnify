
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, GraduationCap } from 'lucide-react'

import studentService from '../services/studentService'

import LessonVideoPlayer from '../components/learning/LessonVideoPlayer'
import CourseCurriculum from '../components/learning/CourseCurriculum'
import LessonNavigation from '../components/learning/LessonNavigation'

function CourseLearningPage() {
  const { slug } = useParams()

  const [course, setCourse] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    studentService
      .getLearningCourse(slug)
      .then((courseData) => {
        if (isMounted) setCourse(courseData)
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [slug])

  const lessons = useMemo(
    () => course?.sections?.flatMap((section) => section.lessons) ?? [],
    [course],
  )

  const [selectedLessonId, setSelectedLessonId] = useState(null)
  const [completedLessonIds, setCompletedLessonIds] = useState([])

  useEffect(() => {
    if (!course) return

    setSelectedLessonId(lessons[0]?.id ?? null)
    setCompletedLessonIds(course.progressLessonIds || [])
  }, [course, lessons])

  if (isLoading) {
    return (
      <div className="h-64 animate-pulse rounded-2xl border border-border bg-slate-100" />
    )
  }

  if (!course || lessons.length === 0) {
    return (
      <div className="mx-auto max-w-3xl rounded-xl border border-border bg-white p-10 text-center">
        <BookOpen size={40} className="mx-auto text-muted" />
        <h1 className="mt-4 text-xl font-bold text-heading">
          Course not found
        </h1>
        <p className="mt-2 text-sm text-muted">
          We couldn't find the learning content for this course.
        </p>
        <Link
          to="/student/courses"
          className="mt-5 inline-flex rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Back to My Learning
        </Link>
      </div>
    )
  }

  const currentIndex = lessons.findIndex(
    (lesson) => lesson.id === selectedLessonId,
  )

  const currentLesson = lessons[currentIndex] ?? lessons[0]
  const isCompleted = completedLessonIds.includes(currentLesson.id)

  const progress = Math.round(
    (completedLessonIds.length / lessons.length) * 100,
  )

  const selectLesson = (lesson) => {
    setSelectedLessonId(lesson.id)
  }

  const markLessonComplete = () => {
    studentService
      .markLessonComplete(course.id, currentLesson.id)
      .then(() => {
        setCompletedLessonIds((current) =>
          current.includes(currentLesson.id)
            ? current
            : [...current, currentLesson.id],
        )
      })
  }

  const goToPreviousLesson = () => {
    if (currentIndex > 0) {
      setSelectedLessonId(lessons[currentIndex - 1].id)
    }
  }

  const goToNextLesson = () => {
    if (currentIndex < lessons.length - 1) {
      setSelectedLessonId(lessons[currentIndex + 1].id)
    }
  }

  return (
    <div className="mx-auto max-w-[1600px]">
      {/* Course header */}
      <div className="mb-6">
        <Link
          to="/student/courses"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-brand-600"
        >
          <ArrowLeft size={17} />
          Back to My Learning
        </Link>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-brand-600">
              <GraduationCap size={18} />
              {course.category}
            </div>

            <h1 className="mt-2 text-2xl font-bold text-heading sm:text-3xl">
              {course.title}
            </h1>

            <p className="mt-2 text-sm text-muted">
              Instructor: {course.instructor}
            </p>
          </div>

          <div className="min-w-52 rounded-xl border border-border bg-white p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-body">Course Progress</span>
              <span className="font-bold text-brand-600">{progress}%</span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-brand-600 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-2 text-xs text-muted">
              {completedLessonIds.length} of {lessons.length} lessons completed
            </p>
          </div>
        </div>
      </div>

      {/* Main learning area */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-5">
          <LessonVideoPlayer lesson={currentLesson} />

          <LessonNavigation
            currentIndex={currentIndex}
            totalLessons={lessons.length}
            isCompleted={isCompleted}
            onPrevious={goToPreviousLesson}
            onNext={goToNextLesson}
            onMarkComplete={markLessonComplete}
          />

          {/* Lesson information */}
          <section className="rounded-xl border border-border bg-white p-5">
            <h2 className="text-base font-bold text-heading">
              About this lesson
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              In this lesson, you will learn about {currentLesson.title}.
              Follow the video and practice the concepts as you progress
              through the course.
            </p>
          </section>
        </div>

        <div className="xl:sticky xl:top-24">
          <CourseCurriculum
            sections={course.sections}
            selectedLessonId={currentLesson.id}
            completedLessonIds={completedLessonIds}
            onSelectLesson={selectLesson}
          />
        </div>
      </div>
    </div>
  )
}

export default CourseLearningPage
