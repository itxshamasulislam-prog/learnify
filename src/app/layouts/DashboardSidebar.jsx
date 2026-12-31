
import { NavLink } from 'react-router-dom'
import { GraduationCap, X } from 'lucide-react'

function DashboardSidebar({
  navItems = [],
  onNavigate,
  mobile = false,
}) {
  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-border bg-white">
      <div className="flex h-16 items-center justify-between border-b border-border px-5">
        <div className="flex items-center gap-2">
          <GraduationCap size={28} className="text-brand-600" />
          <span className="text-xl font-bold text-heading">
            Learnify
          </span>
        </div>

        {mobile && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        {navItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end ?? false}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-body hover:bg-slate-50 hover:text-heading'
                }`
              }
            >
              {Icon && <Icon size={19} aria-hidden="true" />}
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-border p-4">
        <p className="text-xs text-muted">
          Learnify Learning Platform
        </p>
      </div>
    </aside>
  )
}

export default DashboardSidebar
