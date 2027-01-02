
import { CheckCircle2, ClipboardCheck } from 'lucide-react'

function CourseReviewChecklist({ course }) {
  const checks = [
    {
      label: 'Course title provided',
      complete: Boolean(course.title?.trim()),
    },
    {
      label: 'Course description provided',
      complete: Boolean(course.description?.trim()),
    },
    {
      label: 'Instructor information available',
      complete: Boolean(course.instructor?.name && course.instructor?.email),
    },
    {
      label: 'Learning objectives provided',
      complete: course.learningObjectives?.length > 0,
    },
    {
      label: 'Course requirements provided',
      complete: course.requirements?.length > 0,
    },
    {
      label: 'Curriculum and lessons available',
      complete:
        course.curriculum?.length > 0 &&
        course.curriculum.some((section) => section.lessons?.length > 0),
    },
  ]

  return (
    <section className="rounded-2xl border border-border bg-white p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-brand-50 p-2.5 text-brand-600">
          <ClipboardCheck size={20} />
        </div>
        <div>
          <h3 className="font-bold text-heading">Review checklist</h3>
          <p className="text-xs text-muted">Basic course information checks</p>
        </div>
      </div>

      <div className="space-y-3">
        {checks.map((check) => (
          <div key={check.label} className="flex items-center gap-3 text-sm">
            <CheckCircle2
              size={18}
              className={check.complete ? 'text-emerald-600' : 'text-slate-300'}
            />
            <span className={check.complete ? 'text-heading' : 'text-muted'}>
              {check.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
        These are basic completeness checks, not an automatic quality or policy approval.
        The administrator must review the actual course content before making a decision.
      </p>
    </section>
  )
}

export default CourseReviewChecklist
