import supabase from '../../../lib/supabase'

export async function getAdminDashboard() {
  const [coursesResult, enrollmentsResult, transactionsResult, pendingResult, studentResult, instructorResult, notificationsResult] = await Promise.all([
    supabase
      .from('courses')
      .select('id,status', { count: 'exact' }),
    supabase
      .from('enrollments')
      .select('id', { count: 'exact' }),
    supabase
      .from('transactions')
      .select('amount,status,created_at')
      .eq('status', 'completed'),
    supabase
      .from('courses')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'pending'),
    supabase
      .from('profiles')
      .select('id', { count: 'exact', head: true })
      .eq('role', 'student'),
    supabase
      .from('profiles')
      .select('id', { count: 'exact', head: true })
      .eq('role', 'instructor'),
    supabase
      .from('notifications')
      .select('id,title,message,created_at')
      .order('created_at', { ascending: false })
      .limit(6),
  ])

  const errors = [
    coursesResult.error,
    enrollmentsResult.error,
    transactionsResult.error,
    pendingResult.error,
    studentResult.error,
    instructorResult.error,
    notificationsResult.error,
  ].filter(Boolean)

  if (errors.length) throw errors[0]

  const courses = coursesResult.data || []
  const revenue = (transactionsResult.data || []).reduce(
    (total, transaction) => total + Number(transaction.amount || 0),
    0,
  )

  const statusCounts = {
    published: courses.filter((course) => course.status === 'published').length,
    pending: courses.filter((course) => course.status === 'pending').length,
    draft: courses.filter((course) => course.status === 'draft').length,
    rejected: courses.filter((course) => course.status === 'rejected').length,
    suspended: courses.filter((course) => course.status === 'suspended').length,
  }

  const stats = [
    {
      id: 1,
      label: 'Total Courses',
      value: String(coursesResult.count || courses.length),
      description: 'Courses on the platform',
      icon: 'book',
      color: 'blue',
    },
    {
      id: 2,
      label: 'Registered Students',
      value: String(studentResult.count || 0),
      description: 'Student accounts',
      icon: 'students',
      color: 'purple',
    },
    {
      id: 5,
      label: 'Registered Instructors',
      value: String(instructorResult.count || 0),
      description: 'Instructor accounts',
      icon: 'students',
      color: 'orange',
    },
    {
      id: 6,
      label: 'Total Enrollments',
      value: String(enrollmentsResult.count || 0),
      description: 'Student enrollments',
      icon: 'students',
      color: 'purple',
    },
    {
      id: 3,
      label: 'Pending Approvals',
      value: String(pendingResult.count || statusCounts.pending),
      description: 'Courses awaiting review',
      icon: 'clock',
      color: 'orange',
    },
    {
      id: 4,
      label: 'Platform Revenue',
      value: `$${revenue.toFixed(2)}`,
      description: 'Completed transactions',
      icon: 'earnings',
      color: 'green',
    },
  ]

  const courseStatusData = [
    { name: 'Published', value: statusCounts.published, color: '#16a34a' },
    { name: 'Pending', value: statusCounts.pending, color: '#d97706' },
    { name: 'Draft', value: statusCounts.draft, color: '#64748b' },
    { name: 'Rejected', value: statusCounts.rejected, color: '#dc2626' },
    { name: 'Suspended', value: statusCounts.suspended, color: '#7c3aed' },
  ].filter((item) => item.value > 0)

  const revenueData = (transactionsResult.data || [])
    .slice()
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
    .reduce((groups, transaction) => {
      const month = new Date(transaction.created_at).toLocaleString('en-US', {
        month: 'short',
      })
      const existing = groups.find((item) => item.month === month)

      if (existing) {
        existing.revenue += Number(transaction.amount || 0)
      } else {
        groups.push({
          month,
          revenue: Number(transaction.amount || 0),
        })
      }

      return groups
    }, [])

  const recentActivities = (notificationsResult.data || []).map((notification) => ({
    id: notification.id,
    type: 'announcement',
    title: notification.title,
    description: notification.message,
    time: notification.created_at
      ? new Date(notification.created_at).toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        })
      : 'Recently',
  }))

  return {
    stats,
    revenueData,
    courseStatusData,
    recentActivities,
  }
}

const adminDashboardService = {
  getDashboard: getAdminDashboard,
}

export default adminDashboardService
