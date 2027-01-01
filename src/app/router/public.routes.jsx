
import { Navigate } from 'react-router-dom'

// Layouts
import PublicLayout from '../layouts/PublicLayout'
import StudentLayout from '../../features/students/layouts/StudentLayout'

// Public Pages
import HomePage from '../../features/home/pages/HomePage'
import CoursesPage from '../../features/courses/pages/CoursesPage'
import CourseDetailsPage from '../../features/courses/pages/CourseDetailsPage'
import InstructorProfilePage from '../../features/instructors/pages/InstructorProfilePage'

// Student Pages
import StudentDashboardPage from '../../features/students/pages/StudentDashboardPage'
import MyLearningPage from '../../features/students/pages/MyLearningPage'
import CourseLearningPage from '../../features/students/pages/CourseLearningPage'
import StudentWishlistPage from '../../features/students/pages/StudentWishlistPage'
import StudentCertificatesPage from '../../features/students/pages/StudentCertificatesPage'
import StudentProfilePage from '../../features/students/pages/StudentProfilePage'
import StudentSettingsPage from '../../features/students/pages/StudentSettingsPage'
import StudentQuizResultsPage from '../../features/students/pages/StudentQuizResultsPage'
import QuizResultDetailsPage from '../../features/students/pages/QuizResultDetailsPage'
import StudentNotificationsPage from '../../features/students/pages/StudentNotificationsPage'
// Shared Components
import ComingSoon from '../../components/common/ComingSoon'

export const publicRoutes = [
  // Public Website Routes
  {
    element: <PublicLayout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/courses',
        element: <CoursesPage />,
      },
      {
        path: '/courses/:slug',
        element: <CourseDetailsPage />,
      },
      {
        path: '/instructors/:slug',
        element: <InstructorProfilePage />,
      },
      {
        path: '/login',
        element: <ComingSoon title="Login to Learnify" />,
      },
      {
        path: '/register',
        element: <ComingSoon title="Create Your Account" />,
      },
    ],
  },

  // Student Dashboard Routes
  {
    path: '/student',
    element: <StudentLayout />,
    children: [
      {
        path: 'dashboard',
        element: <StudentDashboardPage />,
      },
      {
        path: 'courses',
        element: <MyLearningPage />,
      },
      {
        path: 'learn/:slug',
        element: <CourseLearningPage />,
      },
      {
        path: 'wishlist',
        element: <StudentWishlistPage />,
      },
      {
        path: 'certificates',
        element: <StudentCertificatesPage />,
      },
      {
        path: 'quiz-results',
        element: <StudentQuizResultsPage />,
      },
      {
        path: 'quiz-results/:resultId',
        element: <QuizResultDetailsPage />,
      },
      {
        path: 'profile',
        element: <StudentProfilePage />,
      },
      {
        path: 'settings',
        element: <StudentSettingsPage />,
      },
      {
      path: 'notifications',
       element: <StudentNotificationsPage />,
      },
    ],
  },

  // Unknown Routes
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]
