import { useEffect, useState } from 'react'
import { ArrowLeft, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import adminCourseService from '../services/adminCourseService'
import CourseDecisionModal from '../components/courses/CourseDecisionModal'
import CourseReviewDetails from '../components/courses/CourseReviewDetails'
import AdminCourseStatusBadge from '../components/courses/AdminCourseStatusBadge'

function AdminCourseReviewPage() {
  const { courseId } = useParams()

  const [course, setCourse] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    adminCourseService
      .getCourseById(courseId)
      .then((row) => {
        if (isMounted) setCourse(row)
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [courseId])
  const [modalType, setModalType] = useState(null)

  const refreshCourse = async () => {
    setCourse(await adminCourseService.getCourseById(courseId))
  }

  const handleApprove = async () => {
    try {
      await adminCourseService.approveCourse(courseId)
      refreshCourse()
      toast.success('Course approved and published.')
    } catch (error) {
      toast.error(error.message)
    }
  }

  const handleDecision = async (reason) => {
    try {
      if (modalType === 'reject') {
        await adminCourseService.rejectCourse(courseId, reason)
        toast.success('Course rejected successfully.')
      }

      if (modalType === 'suspend') {
        await adminCourseService.suspendCourse(courseId, reason)
        toast.success('Course suspended successfully.')
      }

      setModalType(null)
      refreshCourse()
    } catch (error) {
      toast.error(error.message)
    }
  }

  const handleRestore = async () => {
    try {
      await adminCourseService.restoreCourse(courseId)
      refreshCourse()
      toast.success('Course restored and published.')
    } catch (error) {
      toast.error(error.message)
    }
  }

  if (isLoading) {
    return (
      <div className="h-64 animate-pulse rounded-2xl border border-border bg-slate-100" />
    )
  }

  if (!course) {
    return (
      <div className="rounded-2xl border border-border bg-white p-10 text-center">
        <h1 className="text-xl font-bold text-heading">
          Course not found
        </h1>

        <p className="mt-2 text-sm text-muted">
          This course may have been removed or the URL is incorrect.
        </p>

        <Link
          to="/admin/courses"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft size={16} />
          Back to courses
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/admin/courses"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-brand-600"
        >
          <ArrowLeft size={16} />
          Back to all courses
        </Link>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-medium text-brand-600">
              Course Moderation
            </p>

            <h1 className="mt-1 text-2xl font-bold text-heading">
              Review Course
            </h1>

            <p className="mt-2 text-sm text-muted">
              Inspect the course information and manage its publication status.
            </p>
          </div>

          <AdminCourseStatusBadge status={course.status} />
        </div>
      </div>

      {course.status === 'Rejected' && course.rejectionReason && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
          <p className="text-sm font-bold text-red-700">
            Previous rejection reason
          </p>

          <p className="mt-2 text-sm text-red-700">
            {course.rejectionReason}
          </p>
        </div>
      )}

      {course.status === 'Suspended' && course.suspensionReason && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="text-sm font-bold text-amber-700">
            Suspension reason
          </p>

          <p className="mt-2 text-sm text-amber-700">
            {course.suspensionReason}
          </p>
        </div>
      )}

      <CourseReviewDetails course={course} />

      <section className="rounded-2xl border border-border bg-white p-6">
        <h2 className="text-lg font-bold text-heading">
          Moderation actions
        </h2>

        <p className="mt-2 text-sm text-muted">
          Available actions depend on the current course status.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          {course.status === 'Pending' && (
            <>
              <button
                type="button"
                onClick={handleApprove}
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                <CheckCircle2 size={17} />
                Approve Course
              </button>

              <button
                type="button"
                onClick={() => setModalType('reject')}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                <XCircle size={17} />
                Reject Course
              </button>
            </>
          )}

          {course.status === 'Published' && (
            <button
              type="button"
              onClick={() => setModalType('suspend')}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              <XCircle size={17} />
              Suspend Course
            </button>
          )}

          {course.status === 'Suspended' && (
            <button
              type="button"
              onClick={handleRestore}
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              <RotateCcw size={17} />
              Restore Course
            </button>
          )}

          {(course.status === 'Rejected' || course.status === 'Draft') && (
            <p className="text-sm text-muted">
              No moderation action is available for this status.
            </p>
          )}
        </div>
      </section>

      <CourseDecisionModal
        isOpen={modalType === 'reject'}
        title="Reject this course?"
        description="The instructor's course will be marked as rejected. Provide a clear reason so the instructor knows what needs improvement."
        confirmLabel="Reject Course"
        onClose={() => setModalType(null)}
        onConfirm={handleDecision}
      />

      <CourseDecisionModal
        isOpen={modalType === 'suspend'}
        title="Suspend this course?"
        description="This will change the course status from Published to Suspended. Provide a reason for the action."
        confirmLabel="Suspend Course"
        onClose={() => setModalType(null)}
        onConfirm={handleDecision}
      />
    </div>
  )
}

export default AdminCourseReviewPage