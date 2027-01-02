
import { BookOpen, Clock3, GraduationCap, UserRound } from 'lucide-react'

function CourseReviewDetails({ course }) {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-brand-50 p-3 text-brand-600">
            <GraduationCap size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
              {course.category}
            </p>
            <h2 className="text-xl font-bold text-heading">{course.title}</h2>
          </div>
        </div>

        <p className="mt-5 text-sm leading-7 text-muted">{course.description}</p>

        <div className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <UserRound className="text-muted" size={19} />
            <div>
              <p className="text-xs text-muted">Instructor</p>
              <p className="text-sm font-semibold text-heading">{course.instructor.name}</p>
              <p className="text-xs text-muted">{course.instructor.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <BookOpen className="text-muted" size={19} />
            <div>
              <p className="text-xs text-muted">Lessons</p>
              <p className="text-sm font-semibold text-heading">{course.totalLessons} lessons</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock3 className="text-muted" size={19} />
            <div>
              <p className="text-xs text-muted">Duration</p>
              <p className="text-sm font-semibold text-heading">{course.duration}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted">Price</p>
            <p className="text-sm font-semibold text-heading">
              {course.price === 0 ? 'Free' : `$${course.price.toFixed(2)}`}
            </p>
          </div>

          <div>
            <p className="text-xs text-muted">Level</p>
            <p className="text-sm font-semibold text-heading">{course.level}</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
        <h3 className="text-lg font-bold text-heading">Learning objectives</h3>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
          {course.learningObjectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>

        <h3 className="mt-6 text-lg font-bold text-heading">Requirements</h3>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
          {course.requirements.map((requirement) => (
            <li key={requirement}>{requirement}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
        <h3 className="text-lg font-bold text-heading">Course curriculum</h3>

        <div className="mt-5 space-y-4">
          {course.curriculum.map((section, index) => (
            <div key={section.id} className="rounded-xl border border-border p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-semibold text-heading">
                  {index + 1}. {section.title}
                </h4>
                <span className="text-xs text-muted">
                  {section.lessons.length} lessons
                </span>
              </div>

              <div className="mt-3 divide-y divide-border">
                {section.lessons.map((lesson, lessonIndex) => (
                  <div
                    key={lesson.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                  >
                    <span className="text-muted">
                      {lessonIndex + 1}. {lesson.title}
                    </span>
                    <span className="text-xs text-muted">
                      {lesson.type} · {lesson.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default CourseReviewDetails
