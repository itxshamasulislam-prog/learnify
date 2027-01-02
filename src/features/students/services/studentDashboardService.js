import supabase from '../../../lib/supabase'

export async function getStudentDashboard(user) {
  if (!user?.id) throw new Error('Student session is not available')

  const [enrollmentResult, certificateResult, notificationResult, progressResult] =
    await Promise.all([
      supabase
        .from('enrollments')
        .select(`
          id,status,enrolled_at,completed_at,
          course:courses(id,title,slug,description,level,duration_text,thumbnail_url)
        `)
        .eq('student_id', user.id)
        .order('enrolled_at', { ascending: false }),
      supabase
        .from('certificates')
        .select('id', { count: 'exact', head: true })
        .eq('student_id', user.id),
      supabase
        .from('notifications')
        .select('id,title,message,created_at')
        .eq('recipient_id', user.id)
        .order('created_at', { ascending: false })
        .limit(5),
      supabase
        .from('lesson_progress')
        .select('lesson_id,course_id,completed,completed_at,updated_at')
        .eq('student_id', user.id),
    ])

  const errors = [
    enrollmentResult.error,
    certificateResult.error,
    notificationResult.error,
    progressResult.error,
  ].filter(Boolean)

  if (errors.length) throw errors[0]

  const enrollments = enrollmentResult.data || []
  const progressRows = progressResult.data || []

  const courseIds = [...new Set(enrollments.map((item) => item.course?.id).filter(Boolean))]

  const lessonCounts = await Promise.all(
    courseIds.map(async (courseId) => {
      const { count, error } = await supabase
        .from('lessons')
        .select('id', { count: 'exact', head: true })
        .eq('course_id', courseId)

      if (error) throw error
      return [courseId, count || 0]
    }),
  )

  const lessonCountByCourse = Object.fromEntries(lessonCounts)

  const continueLearningCourses = enrollments
    .filter((item) => item.status !== 'completed')
    .slice(0, 6)
    .map((item) => {
      const courseId = item.course?.id
      const totalLessons = lessonCountByCourse[courseId] || 0
      const completedLessons = progressRows.filter(
        (progress) => progress.course_id === courseId && progress.completed,
      ).length
      const progress = totalLessons
        ? Math.round((completedLessons / totalLessons) * 100)
        : 0

      return {
        id: item.id,
        slug: item.course?.slug,
        title: item.course?.title || 'Unknown Course',
        category: 'Course',
        instructor: 'Instructor',
        progress,
        completedLessons,
        totalLessons,
        nextLesson: 'Continue learning',
        color: 'bg-indigo-100 text-indigo-600',
      }
    })

  const completedCourses = enrollments.filter(
    (item) => item.status === 'completed',
  ).length

  const inProgressCourses = enrollments.length - completedCourses

  const stats = [
    {
      id: 1,
      label: 'Enrolled Courses',
      value: String(enrollments.length),
      description: 'Courses in your learning journey',
      icon: 'book',
    },
    {
      id: 2,
      label: 'In Progress',
      value: String(inProgressCourses),
      description: 'Active course enrollments',
      icon: 'clock',
    },
    {
      id: 3,
      label: 'Completed',
      value: String(completedCourses),
      description: 'Finished courses',
      icon: 'completed',
    },
    {
      id: 4,
      label: 'Certificates',
      value: String(certificateResult.count || 0),
      description: 'Certificates earned',
      icon: 'certificate',
    },
  ]

  const recentLearningActivity = (progressResult.data || [])
    .filter((item) => item.completed)
    .sort((a, b) => new Date(b.completed_at || b.updated_at) - new Date(a.completed_at || a.updated_at))
    .slice(0, 5)
    .map((item) => {
      const enrollment = enrollments.find(
        (record) => record.course?.id === item.course_id,
      )

      return {
        id: `${item.course_id}-${item.lesson_id}`,
        title: 'Lesson completed',
        course: enrollment?.course?.title || 'Course lesson',
        date: (item.completed_at || item.updated_at)?.slice(0, 10) || '',
        duration: 'Recorded',
      }
    })

  if (recentLearningActivity.length === 0) {
    ;(notificationResult.data || []).forEach((notification) => {
      recentLearningActivity.push({
        id: notification.id,
        title: notification.title,
        course: notification.message,
        date: notification.created_at?.slice(0, 10) || '',
        duration: 'New',
      })
    })
  }

  return {
    profile: {
      name: user.name,
      email: user.email,
    },
    stats,
    continueLearningCourses,
    recentLearningActivity,
  }
}

const studentDashboardService = {
  getDashboard: getStudentDashboard,
}

export default studentDashboardService
