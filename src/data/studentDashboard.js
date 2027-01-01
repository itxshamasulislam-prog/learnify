
export const studentDashboardStats = [
  {
    id: 1,
    label: 'Enrolled Courses',
    value: '08',
    description: 'Courses you\'re learning',
    icon: 'book',
  },
  {
    id: 2,
    label: 'Completed Courses',
    value: '03',
    description: 'Courses completed',
    icon: 'completed',
  },
  {
    id: 3,
    label: 'Learning Hours',
    value: '42',
    description: 'Total learning time',
    icon: 'clock',
  },
  {
    id: 4,
    label: 'Certificates',
    value: '03',
    description: 'Certificates earned',
    icon: 'certificate',
  },
]

export const continueLearningCourses = [
  {
    id: 1,
    slug: 'complete-react-developer',
    title: 'Complete React Developer Course',
    instructor: 'John Smith',
    category: 'Web Development',
    progress: 65,
    completedLessons: 27,
    totalLessons: 42,
    nextLesson: 'Working with React Hooks',
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    id: 2,
    slug: 'ui-ux-design-masterclass',
    title: 'UI/UX Design Masterclass',
    instructor: 'Sarah Johnson',
    category: 'UI/UX Design',
    progress: 35,
    completedLessons: 12,
    totalLessons: 35,
    nextLesson: 'Understanding User Research',
    color: 'bg-pink-100 text-pink-600',
  },
  {
    id: 3,
    slug: 'python-for-data-science',
    title: 'Python for Data Science',
    instructor: 'Michael Brown',
    category: 'Data Science',
    progress: 80,
    completedLessons: 38,
    totalLessons: 48,
    nextLesson: 'Data Visualization',
    color: 'bg-emerald-100 text-emerald-600',
  },
]

export const recentLearningActivity = [
  {
    id: 1,
    title: 'React Hooks Explained',
    course: 'Complete React Developer Course',
    date: 'Today',
    duration: '35 minutes',
  },
  {
    id: 2,
    title: 'Introduction to User Research',
    course: 'UI/UX Design Masterclass',
    date: 'Yesterday',
    duration: '25 minutes',
  },
  {
    id: 3,
    title: 'Python Data Structures',
    course: 'Python for Data Science',
    date: '2 days ago',
    duration: '40 minutes',
  },
]
