
import { Navigate } from 'react-router-dom'
import ComingSoon from '../../components/common/ComingSoon'

export const publicRoutes = [
  {
    path: '/',
    element: <ComingSoon title="Welcome to Learnify" />,
  },
  {
    path: '/courses',
    element: <ComingSoon title="Explore Courses" />,
  },
  {
    path: '/courses/:slug',
    element: <ComingSoon title="Course Details" />,
  },
  {
    path: '/login',
    element: <ComingSoon title="Login to Learnify" />,
  },
  {
    path: '/register',
    element: <ComingSoon title="Create Your Account" />,
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]
