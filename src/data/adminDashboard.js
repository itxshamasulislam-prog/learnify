
export const adminDashboardStats = [
  {
    id: 1,
    label: 'Total Students',
    value: '12,845',
    change: '+12.5%',
    description: 'Compared to last month',
    icon: 'students',
    trend: 'up',
  },
  {
    id: 2,
    label: 'Total Instructors',
    value: '486',
    change: '+8.2%',
    description: 'Compared to last month',
    icon: 'instructors',
    trend: 'up',
  },
  {
    id: 3,
    label: 'Published Courses',
    value: '1,284',
    change: '+6.4%',
    description: 'Compared to last month',
    icon: 'courses',
    trend: 'up',
  },
  {
    id: 4,
    label: 'Total Revenue',
    value: '$48,290',
    change: '+18.7%',
    description: 'Compared to last month',
    icon: 'revenue',
    trend: 'up',
  },
]

export const adminRevenueData = [
  { month: 'Jul', revenue: 12500, enrollments: 420 },
  { month: 'Aug', revenue: 15800, enrollments: 510 },
  { month: 'Sep', revenue: 14200, enrollments: 480 },
  { month: 'Oct', revenue: 18900, enrollments: 620 },
  { month: 'Nov', revenue: 22400, enrollments: 710 },
  { month: 'Dec', revenue: 26800, enrollments: 850 },
]

export const adminCourseStatusData = [
  { name: 'Published', value: 1284 },
  { name: 'Pending', value: 86 },
  { name: 'Draft', value: 142 },
  { name: 'Rejected', value: 28 },
]

export const adminRecentActivities = [
  {
    id: 1,
    title: 'New course submitted for approval',
    description: 'Advanced React and Next.js',
    user: 'Sarah Johnson',
    time: '10 minutes ago',
    type: 'course',
  },
  {
    id: 2,
    title: 'New instructor registered',
    description: 'Instructor account created',
    user: 'Michael Smith',
    time: '35 minutes ago',
    type: 'instructor',
  },
  {
    id: 3,
    title: 'New student registered',
    description: 'Student account created',
    user: 'Ayesha Malik',
    time: '1 hour ago',
    type: 'student',
  },
  {
    id: 4,
    title: 'Course published successfully',
    description: 'Complete JavaScript Masterclass',
    user: 'David Wilson',
    time: '3 hours ago',
    type: 'course',
  },
  {
    id: 5,
    title: 'New payment received',
    description: 'Course enrollment payment',
    user: 'Ahmed Khan',
    time: '5 hours ago',
    type: 'payment',
  },
]
