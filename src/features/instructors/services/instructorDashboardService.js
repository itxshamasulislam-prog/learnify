import supabase from '../../../lib/supabase'

const formatRelativeTime = (dateString) => {
  if (!dateString) return 'Recently'

  const date = new Date(dateString)
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)

  if (seconds < 60) return 'Just now'

  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`

  const days = Math.floor(hours / 24)
  if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`

  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export async function getInstructorDashboard(user) {
  if (!user?.id) {
    throw new Error('Instructor session is not available')
  }

  const [overviewResult, earningsResult, courseAnalyticsResult, courseResult, enrollmentResult, reviewResult, notificationResult] =
    await Promise.all([
      supabase.rpc('get_instructor_overview'),
      supabase.rpc('get_instructor_earnings'),
      supabase.rpc('get_instructor_course_analytics'),
      supabase
        .from('courses')
        .select('id,title,status')
        .eq('instructor_id', user.id),
      supabase
        .from('enrollments')
        .select('id, enrolled_at, status, course:courses(title, instructor_id)', { count: 'exact' })
        .order('enrolled_at', { ascending: false }),
      supabase
        .from('reviews')
        .select('id, rating, comment, created_at, course:courses(title, instructor_id)')
        .order('created_at', { ascending: false }),
      supabase
        .from('notifications')
        .select('id, type, title, message, created_at')
        .eq('recipient_id', user.id)
        .order('created_at', { ascending: false })
        .limit(6),
    ])

  const errors = [
    overviewResult.error,
    earningsResult.error,
    courseAnalyticsResult.error,
    courseResult.error,
    enrollmentResult.error,
    reviewResult.error,
    notificationResult.error,
  ].filter(Boolean)

  if (errors.length) throw errors[0]

  const overview = overviewResult.data?.[0] || {}
  const earnings = earningsResult.data?.[0] || {}
  const totalCourses = (courseResult.data || []).length
  const totalStudents = Number(overview.total_students || 0)
  const totalEarnings = Number(earnings.total_earnings || 0)
  const averageRating = Number(overview.average_rating || 0)

  const stats = [
    {
      id: 1,
      label: 'Total Courses',
      value: String(totalCourses),
      description: 'Courses created',
      icon: 'book',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      id: 2,
      label: 'Total Students',
      value: totalStudents.toLocaleString(),
      description: 'Enrolled students',
      icon: 'students',
      color: 'bg-violet-50 text-violet-600',
    },
    {
      id: 3,
      label: 'Total Earnings',
      value: `$${totalEarnings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      description: 'Completed revenue',
      icon: 'earnings',
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      id: 4,
      label: 'Average Rating',
      value: averageRating.toFixed(1),
      description: 'Student feedback',
      icon: 'rating',
      color: 'bg-amber-50 text-amber-600',
    },
  ]

  const ownedEnrollments = (enrollmentResult.data || []).filter(
    (enrollment) => enrollment.course?.instructor_id === user.id,
  )

  const ownedReviews = (reviewResult.data || []).filter(
    (review) => review.course?.instructor_id === user.id,
  )

  const recentActivities = []

  ownedEnrollments.slice(0, 3).forEach((enrollment) => {
    recentActivities.push({
      id: `enrollment-${enrollment.id}`,
      type: 'enrollment',
      title: 'New student enrollment',
      description: `A student enrolled in ${enrollment.course?.title || 'your course'}.`,
      time: formatRelativeTime(enrollment.enrolled_at),
      createdAt: enrollment.enrolled_at,
    })
  })

  ownedReviews.slice(0, 3).forEach((review) => {
    recentActivities.push({
      id: `review-${review.id}`,
      type: 'review',
      title: 'New course review',
      description: `A student reviewed ${review.course?.title || 'your course'} with ${review.rating} stars.`,
      time: formatRelativeTime(review.created_at),
      createdAt: review.created_at,
    })
  })

  ;(notificationResult.data || []).forEach((notification) => {
    recentActivities.push({
      id: `notification-${notification.id}`,
      type: 'enrollment',
      title: notification.title,
      description: notification.message,
      time: formatRelativeTime(notification.created_at),
      createdAt: notification.created_at,
    })
  })

  recentActivities.sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
  )

  const courseStatusById = Object.fromEntries(
    (courseResult.data || []).map((course) => [course.id, course.status]),
  )

  const coursePerformance = (courseAnalyticsResult.data || []).map(
    (course, index) => ({
      id: course.course_id || index + 1,
      title: course.title,
      category: 'Course',
      status:
        courseStatusById[course.course_id]
          ? courseStatusById[course.course_id].charAt(0).toUpperCase() +
            courseStatusById[course.course_id].slice(1)
          : 'Draft',
      students: Number(course.students || 0),
      rating: Number(course.rating || 0).toFixed(1),
      earnings: `$${Number(course.earnings || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      completionRate: Math.round(Number(course.completion || 0)),
      color: 'bg-indigo-50 text-indigo-600',
    }),
  )

  return {
    profile: {
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
    },
    stats,
    coursePerformance,
    recentActivities: recentActivities.slice(0, 6),
  }
}

const instructorDashboardService = {
  getDashboard: getInstructorDashboard,
}

export default instructorDashboardService
