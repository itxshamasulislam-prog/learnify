
import { Navigate } from 'react-router-dom'

// Layouts
import PublicLayout from '../layouts/PublicLayout'
import StudentLayout from '../../features/students/layouts/StudentLayout'
import InstructorLayout from '../../features/instructors/layouts/InstructorLayout'
import AdminLayout from '../../features/admin/layouts/AdminLayout'

// Authentication
import RequireRole from '../../features/auth/components/RequireRole'
import LoginPage from '../../features/auth/pages/LoginPage'
import RegisterPage from '../../features/auth/pages/RegisterPage'
import ForgotPasswordPage from '../../features/auth/pages/ForgotPasswordPage'
import ResetPasswordPage from '../../features/auth/pages/ResetPasswordPage'
import VerifyEmailPage from '../../features/auth/pages/VerifyEmailPage'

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

// Instructor Pages
import InstructorDashboardPage from '../../features/instructors/pages/InstructorDashboardPage'
import InstructorCoursesPage from '../../features/instructors/pages/InstructorCoursesPage'
import InstructorCreateCoursePage from '../../features/instructors/pages/InstructorCreateCoursePage'
import InstructorEditCoursePage from '../../features/instructors/pages/InstructorEditCoursePage'
import InstructorCurriculumPage from '../../features/instructors/pages/InstructorCurriculumPage'
import InstructorQuizBuilderPage from '../../features/instructors/pages/InstructorQuizBuilderPage'
import InstructorEnrollmentsPage from '../../features/instructors/pages/InstructorEnrollmentsPage'
import InstructorReviewsPage from '../../features/instructors/pages/InstructorReviewsPage'
import InstructorEarningsPage from '../../features/instructors/pages/InstructorEarningsPage'
import InstructorAnalyticsPage from '../../features/instructors/pages/InstructorAnalyticsPage'
// Admin Pages
import AdminDashboardPage from '../../features/admin/pages/AdminDashboardPage'
import AdminCoursesPage from '../../features/admin/pages/AdminCoursesPage'
import AdminPendingCoursesPage from '../../features/admin/pages/AdminPendingCoursesPage'
import AdminCourseReviewPage from '../../features/admin/pages/AdminCourseReviewPage'
import AdminEditCoursePage from '../../features/admin/pages/AdminEditCoursePage'
import AdminCreateCoursePage from '../../features/admin/pages/AdminCreateCoursePage'
import NotificationsPage from '../../features/notifications/pages/NotificationsPage'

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
    ],
  },

  // Authentication Routes
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPasswordPage />,
  },
  {
    path: '/reset-password',
    element: <ResetPasswordPage />,
  },
  {
    path: '/verify-email',
    element: <VerifyEmailPage />,
  },

  // Student Dashboard Routes
  {
    path: '/student',
    element: (
      <RequireRole allowedRoles={['student']}>
        <StudentLayout />
      </RequireRole>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/student/dashboard" replace />,
      },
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

  // Instructor Dashboard Routes
  {
    path: '/instructor',
    element: (
      <RequireRole allowedRoles={['instructor']}>
        <InstructorLayout />
      </RequireRole>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/instructor/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <InstructorDashboardPage />,
      },
      {
        path: 'courses',
        element: <InstructorCoursesPage />,
      },
      {
        path: 'courses/create',
        element: <InstructorCreateCoursePage />,
      },
      {
        path: 'courses/:slug/edit',
        element: <InstructorEditCoursePage />,
      },
      {
        path: 'courses/:slug/curriculum',
        element: <InstructorCurriculumPage />,
      },
      {
        path: 'courses/:slug/quizzes',
        element: <InstructorQuizBuilderPage />,
      },
      {
        path: 'enrollments',
        element: <InstructorEnrollmentsPage />,
      },
      {
        path: 'reviews',
        element: <InstructorReviewsPage />,
      },
      {
  path: 'earnings',
  element: <InstructorEarningsPage />,
},
{
  path: 'analytics',
  element: <InstructorAnalyticsPage />,
},
{
  path: 'notifications',
  element: <NotificationsPage />,
},
    ],
  },

  // Admin Dashboard Routes
  {
    path: '/admin',
    element: (
      <RequireRole allowedRoles={['admin']}>
        <AdminLayout />
      </RequireRole>
    ),
    
      children: [
  {
    index: true,
    element: <Navigate to="/admin/dashboard" replace />,
  },
  {
    path: 'dashboard',
    element: <AdminDashboardPage />,
  },
  {
    path: 'courses',
    element: <AdminCoursesPage />,
  },
  {
    path: 'courses/pending',
    element: <AdminPendingCoursesPage />,
  },
  {
    path: 'courses/create',
    element: <AdminCreateCoursePage />,
  },
  {
    path: 'courses/:courseId/edit',
    element: <AdminEditCoursePage />,
  },
  {
    path: 'courses/:courseId/review',
    element: <AdminCourseReviewPage />,
  },
  {
    path: 'notifications',
    element: <NotificationsPage />,
  },
],
  
  },

  // Unknown Routes
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]
