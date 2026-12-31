
import { Link, NavLink, Outlet } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'Explore Courses', to: '/courses' },
]

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <GraduationCap className="text-brand-600" size={30} />

            <span className="text-xl font-bold text-heading">
              Learnify
            </span>
          </Link>

          <nav className="hidden items-center gap-7 sm:flex">
            {navigationLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-brand-600'
                      : 'text-body hover:text-brand-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-semibold text-heading hover:text-brand-600"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-body sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Learnify. All rights reserved.</p>
          <p>Learn something new every day.</p>
        </div>
      </footer>
    </div>
  )
}

export default PublicLayout
