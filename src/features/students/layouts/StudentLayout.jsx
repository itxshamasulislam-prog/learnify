
import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import useAuth from '../../auth/hooks/useAuth'
import {
  Award,
  Bell,
  BookOpen,
  GraduationCap,
  Heart,
  LayoutDashboard,
  Menu,
  Settings,
  UserRound,
  X,
  LogOut,
} from 'lucide-react'

const navigationItems = [
  {
    label: 'Dashboard',
    path: '/student/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'My Learning',
    path: '/student/courses',
    icon: BookOpen,
  },
  {
    label: 'Wishlist',
    path: '/student/wishlist',
    icon: Heart,
  },
  {
    label: 'Certificates',
    path: '/student/certificates',
    icon: Award,
  },
  {
    label: 'Notifications',
    path: '/student/notifications',
    icon: Bell,
  },
  {
    label: 'My Profile',
    path: '/student/profile',
    icon: UserRound,
  },
  {
    label: 'Settings',
    path: '/student/settings',
    icon: Settings,
  },
]

function StudentLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const closeSidebar = () => setIsSidebarOpen(false)

  const handleLogout = async () => {
    await logout()
    closeSidebar()
    navigate('/login', { replace: true })
  }

  const initials = (user?.name || 'Student')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-white transition-transform duration-300 lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-border px-6">
          <Link
            to="/"
            onClick={closeSidebar}
            className="flex items-center gap-2 text-xl font-bold text-heading"
          >
            <GraduationCap
              size={29}
              className="text-brand-600"
            />
            Learnify
          </Link>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close menu"
            className="rounded-lg p-2 text-body hover:bg-slate-100 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Learning Menu
          </p>

          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-brand-50 text-brand-600'
                        : 'text-body hover:bg-slate-50 hover:text-heading'
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-border p-5">
          <div className="rounded-xl bg-brand-50 p-4">
            <div className="flex items-center gap-2 text-brand-600">
              <GraduationCap size={20} />

              <span className="text-sm font-semibold">
                Keep Learning!
              </span>
            </div>

            <p className="mt-2 text-xs leading-5 text-body">
              Every lesson brings you closer to your goals.
            </p>

            <Link
              to="/courses"
              onClick={closeSidebar}
              className="mt-3 inline-block text-xs font-semibold text-brand-600 hover:underline"
            >
              Explore courses →
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="min-h-screen lg:pl-64">
        {/* Dashboard Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open menu"
              className="rounded-lg p-2 text-heading hover:bg-slate-100 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <h1 className="text-lg font-bold text-heading">
                Student Dashboard
              </h1>

              <p className="hidden text-xs text-muted sm:block">
                Manage your learning journey
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            {/* Notification Navigation */}
            <Link
              to="/student/notifications"
              aria-label="View notifications"
              title="Notifications"
              className="relative rounded-full p-2 text-body transition hover:bg-slate-100 hover:text-brand-600"
            >
              <Bell size={21} />

              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </Link>

            {/* Student Profile */}
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-600">
                {initials}
              </div>

              <div className="hidden sm:block">
                <p className="max-w-32 truncate text-sm font-semibold text-heading">
                  {user?.name || 'Student'}
                </p>

                <p className="max-w-40 truncate text-xs text-muted">
                  {user?.email || 'Learner Account'}
                </p>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                aria-label="Logout"
                title="Logout"
                className="rounded-lg p-2 text-muted transition hover:bg-red-50 hover:text-red-600"
              >
                <LogOut size={19} />
              </button>
            </div>
          </div>
        </header>

        {/* Nested Student Pages */}
        <div className="px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default StudentLayout
