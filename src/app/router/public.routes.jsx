
import { Navigate } from 'react-router-dom'

import PublicLayout from '../layouts/PublicLayout'

import HomePage from '../../features/home/pages/HomePage'
import CoursesPage from '../../features/courses/pages/CoursesPage'
import CourseDetailsPage from '../../features/courses/pages/CourseDetailsPage'
import InstructorProfilePage from '../../features/instructors/pages/InstructorProfilePage'
import ComingSoon from '../../components/common/ComingSoon'

export const publicRoutes = [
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
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]
