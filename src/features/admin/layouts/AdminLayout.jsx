
import { useState } from 'react'
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  Menu,
  X,
  ShieldCheck,
  LogOut,
  Settings,
  Clock3,
  Bell,
  Plus,
} from 'lucide-react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import useAuth from '../../auth/hooks/useAuth'

const navigationItems = [
  {
    label: 'Dashboard',
    path: '/admin/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'All Courses',
    path: '/admin/courses',
    icon: BookOpen,
  },
  {
    label: 'Create Course',
    path: '/admin/courses/create',
    icon: Plus,
  },
  {
    label: 'Pending Approvals',
    path: '/admin/courses/pending',
    icon: Clock3,
  },
  {
    label: 'Notifications',
    path: '/admin/notifications',
    icon: Bell,
  },
]

const comingSoonItems = [
  {
    label: 'User Management',
    icon: GraduationCap,
  },
  {
    label: 'Settings',
    icon: Settings,
  },
]

function AdminLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  const handleLogout = async () => {
    await logout()
    toast.success('You have been logged out')
    navigate('/login', { replace: true })
  }

  const renderBrand = () => (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
        <GraduationCap size={23} />
      </div>

      <div>
        <h1 className="text-xl font-bold text-heading">Learnify</h1>
        <p className="text-xs text-muted">Administration</p>
      </div>
    </div>
  )

  const renderNavigation = () => (
    <nav className="space-y-2">
      {navigationItems.map((item) => {
        const Icon = item.icon

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/admin/courses'}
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
        Management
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

  const renderAccount = () => (
    <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
        <ShieldCheck size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-heading">
          {user?.name || 'Admin User'}
        </p>
        <p className="truncate text-xs text-muted">
          {user?.email || 'Administrator'}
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
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-border bg-white lg:flex lg:flex-col">
        <div className="flex h-20 items-center border-b border-border px-6">
          {renderBrand()}
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Admin Menu
          </p>

          {renderNavigation()}
        </div>

        <div className="mt-auto border-t border-border p-5">
          {renderAccount()}
        </div>
      </aside>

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
                Admin Menu
              </p>

              {renderNavigation()}
            </div>

            <div className="border-t border-border p-5">
              {renderAccount()}
            </div>
          </aside>
        </div>
      )}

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
                Administration Workspace
              </h2>

              <p className="hidden text-xs text-muted sm:block">
                Manage your Learnify platform
              </p>
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
            {(user?.name || 'Admin User')
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()}
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
