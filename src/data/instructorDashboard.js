
export const instructorProfile = {
  name: 'John Smith',
  email: 'john.smith@example.com',
  role: 'Course Instructor',
  avatar: '',
}

export const instructorDashboardStats = [
  {
    id: 1,
    label: 'Total Courses',
    value: '12',
    description: 'Courses created',
    icon: 'book',
    color: 'blue',
  },
  {
    id: 2,
    label: 'Total Students',
    value: '2,845',
    description: 'Enrolled students',
    icon: 'students',
    color: 'purple',
  },
  {
    id: 3,
    label: 'Total Earnings',
    value: '$8,450',
    description: 'Total revenue',
    icon: 'earnings',
    color: 'green',
  },
  {
    id: 4,
    label: 'Average Rating',
    value: '4.8',
    description: 'Student feedback',
    icon: 'rating',
    color: 'orange',
  },
]

export const instructorCoursePerformance = [
  {
    id: 1,
    title: 'Complete React Developer Course',
    students: 1250,
    rating: 4.9,
    completion: 78,
    earnings: '$3,250',
    category: 'Web Development',
    status: 'Published',
  },
  {
    id: 2,
    title: 'JavaScript for Beginners',
    students: 850,
    rating: 4.8,
    completion: 65,
    earnings: '$2,100',
    category: 'Programming',
    status: 'Published',
  },
  {
    id: 3,
    title: 'Advanced Frontend Development',
    students: 520,
    rating: 4.7,
    completion: 82,
    earnings: '$1,850',
    category: 'Web Development',
    status: 'Published',
  },
  {
    id: 4,
    title: 'Modern CSS and Tailwind CSS',
    students: 225,
    rating: 4.6,
    completion: 54,
    earnings: '$1,250',
    category: 'Design',
    status: 'Published',
  },
]

export const instructorRecentActivity = [
  {
    id: 1,
    type: 'enrollment',
    title: 'New student enrollment',
    description: 'A student enrolled in Complete React Developer Course.',
    time: '10 minutes ago',
  },
  {
    id: 2,
    type: 'review',
    title: 'New course review',
    description: 'A student gave your JavaScript course a 5-star rating.',
    time: '2 hours ago',
  },
  {
    id: 3,
    type: 'completion',
    title: 'Course completed',
    description: 'A student completed your React Developer Course.',
    time: '5 hours ago',
  },
  {
    id: 4,
    type: 'enrollment',
    title: 'New student enrollment',
    description: 'A student enrolled in Advanced Frontend Development.',
    time: 'Yesterday',
  },
]

export const instructorCourses = [
  {
    id: 1,
    title: 'Complete React Developer Course',
    slug: 'complete-react-developer',
    description:
      'Master React development from fundamentals to advanced concepts.',
    category: 'Web Development',
    thumbnail:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    price: 49.99,
    students: 1250,
    rating: 4.9,
    lessons: 42,
    duration: '18h 30m',
    status: 'Published',
    lastUpdated: 'Dec 20, 2026',
  },
  {
    id: 2,
    title: 'JavaScript for Beginners',
    slug: 'javascript-for-beginners',
    description:
      'Learn JavaScript fundamentals and build your programming foundation.',
    category: 'Programming',
    thumbnail:
      'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800',
    price: 29.99,
    students: 850,
    rating: 4.8,
    lessons: 35,
    duration: '14h 20m',
    status: 'Published',
    lastUpdated: 'Dec 15, 2026',
  },
  {
    id: 3,
    title: 'Advanced Frontend Development',
    slug: 'advanced-frontend-development',
    description:
      'Explore advanced frontend architecture and modern development practices.',
    category: 'Web Development',
    thumbnail:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    price: 59.99,
    students: 520,
    rating: 4.7,
    lessons: 48,
    duration: '22h 10m',
    status: 'Pending',
    lastUpdated: 'Dec 25, 2026',
  },
  {
    id: 4,
    title: 'Modern CSS and Tailwind CSS',
    slug: 'modern-css-tailwind',
    description:
      'Build beautiful responsive interfaces using CSS and Tailwind CSS.',
    category: 'Design',
    thumbnail:
      'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800',
    price: 0,
    students: 225,
    rating: 4.6,
    lessons: 28,
    duration: '10h 45m',
    status: 'Draft',
    lastUpdated: 'Dec 28, 2026',
  },
  {
    id: 5,
    title: 'Node.js Backend Development',
    slug: 'nodejs-backend-development',
    description:
      'Learn backend development, REST APIs, and server-side JavaScript.',
    category: 'Backend Development',
    thumbnail:
      'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800',
    price: 39.99,
    students: 0,
    rating: 0,
    lessons: 30,
    duration: '16h 00m',
    status: 'Draft',
    lastUpdated: 'Dec 29, 2026',
  },
  {
    id: 6,
    title: 'Full Stack Web Development',
    slug: 'full-stack-web-development',
    description:
      'Learn how to build complete web applications from frontend to backend.',
    category: 'Web Development',
    thumbnail:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    price: 69.99,
    students: 0,
    rating: 0,
    lessons: 55,
    duration: '28h 30m',
    status: 'Pending',
    lastUpdated: 'Dec 30, 2026',
  },
]
