
import { Outlet } from 'react-router-dom'
import { useUiStore } from '../../stores/ui.store'
import DashboardHeader from './DashboardHeader'
import DashboardSidebar from './DashboardSidebar'

function DashboardLayout({
  title = 'Dashboard',
  navItems = [],
}) {
  const isSidebarOpen = useUiStore(
    (state) => state.isSidebarOpen
  )

  const isMobileMenuOpen = useUiStore(
    (state) => state.isMobileMenuOpen
  )

  const closeMobileMenu = useUiStore(
    (state) => state.closeMobileMenu
  )

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop sidebar */}
      <div
        className={`hidden shrink-0 transition-all duration-200 lg:block ${
          isSidebarOpen ? 'w-64' : 'w-0 overflow-hidden'
        }`}
      >
        {isSidebarOpen && (
          <DashboardSidebar navItems={navItems} />
        )}
      </div>

      {/* Mobile sidebar */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={closeMobileMenu}
            className="absolute inset-0 bg-slate-950/50"
          />

          <div className="relative h-full w-64">
            <DashboardSidebar
              navItems={navItems}
              mobile
              onNavigate={closeMobileMenu}
            />
          </div>
        </div>
      )}

      {/* Main dashboard content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader title={title} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
