
import {
  BookOpen,
  CheckCircle2,
  Code2,
  Clock3,
  Palette,
  PlayCircle,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const courseIcons = {
  code: Code2,
  design: Palette,
  data: BookOpen,
}

function EnrolledCourseCard({ course }) {
  const Icon = courseIcons[course.icon] || BookOpen
  const isCompleted = course.progress === 100

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      {/* Course visual */}
      <div className="flex h-40 items-center justify-center bg-slate-50">
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-2xl ${course.color}`}
        >
          <Icon size={38} strokeWidth={1.8} />
        </div>
      </div>

      <div className="p-5">
        {/* Category and status */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-brand-600">
            {course.category}
          </span>

          {isCompleted ? (
            <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
              <CheckCircle2 size={13} />
              Completed
            </span>
          ) : (
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
              In Progress
            </span>
          )}
        </div>

        {/* Course information */}
        <h3 className="mt-3 min-h-12 text-base font-bold leading-6 text-heading">
          {course.title}
        </h3>

        <p className="mt-1 text-xs text-muted">
          Instructor: {course.instructor}
        </p>

        <div className="mt-4 flex items-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1">
            <BookOpen size={14} />
            {course.level}
          </span>

          <span className="flex items-center gap-1">
            <Clock3 size={14} />
            {course.duration}
          </span>
        </div>

        {/* Progress */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-body">
              Learning Progress
            </span>

            <span className="font-bold text-brand-600">
              {course.progress}%
            </span>
          </div>

          <div
            className="h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label={`${course.title} progress`}
            aria-valuenow={course.progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={`h-full rounded-full ${
                isCompleted ? 'bg-emerald-500' : 'bg-brand-600'
              }`}
              style={{ width: `${course.progress}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-muted">
            {course.completedLessons} of {course.totalLessons} lessons completed
          </p>
        </div>

        {/* Next lesson */}
        {!isCompleted && (
          <div className="mt-4 rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-muted">Continue with</p>
            <p className="mt-1 line-clamp-1 text-sm font-medium text-heading">
              {course.nextLesson}
            </p>
          </div>
        )}

        {/* Action */}
        <Link
  to={`/student/learn/${course.slug}`}
  className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${
    isCompleted
      ? 'border border-border bg-white text-heading hover:bg-slate-50'
      : 'bg-brand-600 text-white hover:bg-brand-700'
  }`}
>
  {isCompleted ? (
    <>
      <CheckCircle2 size={17} />
      Review Course
    </>
  ) : (
    <>
      <PlayCircle size={17} />
      Continue Learning
    </>
  )}
</Link>
      </div>
    </article>
  )
}

export default EnrolledCourseCard
