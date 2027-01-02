import supabase from '../../../lib/supabase'

export async function getInstructorAnalyticsOverview() {
  const { data, error } = await supabase.rpc('get_instructor_overview')

  if (error) throw error

  const overview = data?.[0] || {}

  return [
    {
      id: 1,
      label: 'Total Students',
      value: String(Number(overview.total_students || 0).toLocaleString()),
      change: 'Live',
      description: 'Across your courses',
      icon: 'students',
    },
    {
      id: 2,
      label: 'Total Enrollments',
      value: String(Number(overview.total_enrollments || 0).toLocaleString()),
      change: 'Live',
      description: 'Active course enrollments',
      icon: 'enrollments',
    },
    {
      id: 3,
      label: 'Average Completion',
      value: `${Number(overview.average_completion || 0).toFixed(1)}%`,
      change: 'Live',
      description: 'Across course lessons',
      icon: 'completion',
    },
    {
      id: 4,
      label: 'Average Rating',
      value: Number(overview.average_rating || 0).toFixed(1),
      change: 'Live',
      description: 'Student course reviews',
      icon: 'rating',
    },
  ]
}

export async function getInstructorEnrollmentTrends() {
  const { data, error } = await supabase.rpc(
    'get_instructor_enrollment_trends',
  )

  if (error) throw error

  return (data || []).map((item) => ({
    month: new Date(item.month).toLocaleString('en-US', { month: 'short' }),
    enrollments: Number(item.enrollments || 0),
  }))
}

export async function getInstructorRevenueAnalytics() {
  const monthly = await getInstructorMonthlyEarnings()
  return monthly
}

export async function getInstructorMonthlyEarnings() {
  const { data, error } = await supabase.rpc(
    'get_instructor_monthly_earnings',
  )

  if (error) throw error

  return (data || []).map((item) => ({
    month: new Date(item.month).toLocaleString('en-US', { month: 'short' }),
    revenue: Number(item.revenue || 0),
  }))
}

export async function getInstructorCourseAnalytics() {
  const { data, error } = await supabase.rpc(
    'get_instructor_course_analytics',
  )

  if (error) throw error

  return (data || []).map((item, index) => ({
    id: item.course_id || index + 1,
    title: item.title,
    students: Number(item.students || 0),
    completion: Number(item.completion || 0),
    rating: Number(item.rating || 0),
    earnings: Number(item.earnings || 0),
  }))
}

export function getInstructorEngagementMetrics() {
  return [
    { id: 1, label: 'Course Completion Rate', value: 0 },
    { id: 2, label: 'Average Lesson Progress', value: 0 },
    { id: 3, label: 'Student Engagement', value: 0 },
  ]
}

const instructorAnalyticsService = {
  getOverview: getInstructorAnalyticsOverview,
  getEnrollmentTrends: getInstructorEnrollmentTrends,
  getRevenueAnalytics: getInstructorRevenueAnalytics,
  getCourseAnalytics: getInstructorCourseAnalytics,
  getEngagementMetrics: getInstructorEngagementMetrics,
}

export default instructorAnalyticsService