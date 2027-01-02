
import { useState } from 'react'
import {
  BookOpen,
  ChartNoAxesCombined,
  GraduationCap,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Settings,
  Users,
  Wallet,
  Bell,
  X,
  LogOut,
} from 'lucide-react'

import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import useAuth from '../../auth/hooks/useAuth'

const navigationItems = [
  {
    label: 'Dashboard',
    path: '/instructor/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'My Courses',
    path: '/instructor/courses',
    icon: BookOpen,
  },
  {
    label: 'Enrollments',
    path: '/instructor/enrollments',
    icon: Users,
  },
  {
    label: 'Reviews & Ratings',
    path: '/instructor/reviews',
    icon: MessageSquare,
  },
  {
    label: 'Earnings',
    path: '/instructor/earnings',
    icon: Wallet,
  },
  {
    label: 'Analytics',
    path: '/instructor/analytics',
    icon: ChartNoAxesCombined,
  },
  {
    label: 'Notifications',
    path: '/instructor/notifications',
    icon: Bell,
  },
]

const comingSoonItems = [
  {
    label: 'Settings',
    icon: Settings,
  },
]

function InstructorLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  const handleLogout = async () => {
    await logout()
    closeMobileMenu()
    navigate('/login', { replace: true })
  }

  const renderNavigation = () => (
    <nav className="space-y-2">
      {navigationItems.map((item) => {
        const Icon = item.icon

        return (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-heading'
              }`
            }
          >
            <Icon size={19} />
            {item.label}
          </NavLink>
        )
      })}

      <div className="my-4 border-t border-border" />

      <p className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-muted">
        More Features
      </p>

      {comingSoonItems.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.label}
            aria-disabled="true"
            title={`${item.label} - Coming Soon`}
            className="flex cursor-not-allowed items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-400"
          >
            <span className="flex items-center gap-3">
              <Icon size={19} />
              {item.label}
            </span>

            <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-500">
              Soon
            </span>
          </div>
        )
      })}
    </nav>
  )

  const renderBrand = () => (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
        <GraduationCap size={23} />
      </div>

      <div>
        <h1 className="text-xl font-bold text-heading">Learnify</h1>
        <p className="text-xs text-muted">Instructor Portal</p>
      </div>
    </div>
  )

  const initials = (user?.name || 'Instructor')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const renderAccount = () => (
    <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
        {initials}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-heading">
          {user?.name || 'Instructor Account'}
        </p>
        <p className="truncate text-xs text-muted">
          {user?.email || 'Instructor'}
        </p>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        aria-label="Logout"
        title="Logout"
        className="rounded-lg p-2 text-muted transition hover:bg-white hover:text-red-600"
      >
        <LogOut size={18} />
      </button>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-border bg-white lg:flex lg:flex-col">
        <div className="flex h-20 items-center border-b border-border px-6">
          {renderBrand()}
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Instructor Menu
          </p>

          {renderNavigation()}
        </div>

        <div className="mt-auto border-t border-border p-5">
          {renderAccount()}
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={closeMobileMenu}
            className="absolute inset-0 bg-slate-950/40"
          />

          <aside className="relative flex h-full w-72 flex-col bg-white shadow-xl">
            <div className="flex h-20 items-center justify-between border-b border-border px-5">
              {renderBrand()}

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="rounded-lg p-2 text-muted hover:bg-slate-100"
              >
                <X size={21} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted">
                Instructor Menu
              </p>

              {renderNavigation()}
            </div>

            <div className="border-t border-border p-5">
              {renderAccount()}
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-border bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg p-2 text-heading hover:bg-slate-100 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-sm font-bold text-heading sm:text-base">
                Instructor Workspace
              </h2>

              <p className="hidden text-xs text-muted sm:block">
                Manage your teaching activities
              </p>
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
            {initials}
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default InstructorLayout
