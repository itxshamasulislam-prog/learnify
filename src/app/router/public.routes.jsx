
import { Navigate } from 'react-router-dom'

const ComingSoon = ({ title }) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          {title}
        </h1>

        <p className="mt-3 text-slate-500">
          This page is under development.
        </p>
      </div>
    </main>
  )
}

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
