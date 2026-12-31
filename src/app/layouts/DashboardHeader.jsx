
import { Menu } from 'lucide-react'
import { useUiStore } from '../../stores/ui.store'

function DashboardHeader({ title = 'Dashboard' }) {
  const toggleMobileMenu = useUiStore(
    (state) => state.toggleMobileMenu
  )

  return (
    <header className="flex h-16 items-center gap-4 border-b border-border bg-white px-4 sm:px-6">
      <button
        type="button"
        onClick={toggleMobileMenu}
        aria-label="Open navigation menu"
        className="rounded-lg p-2 text-body hover:bg-slate-100 lg:hidden"
      >
        <Menu size={22} />
      </button>

      <h1 className="text-lg font-semibold text-heading">
        {title}
      </h1>
    </header>
  )
}

export default DashboardHeader
