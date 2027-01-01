
import { Search } from 'lucide-react'

function NotificationFilters({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
}) {
  const filters = [
    { label: 'All Notifications', value: 'all' },
    { label: 'Unread', value: 'unread' },
    { label: 'Read', value: 'read' },
  ]

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => onFilterChange(filter.value)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter.value
                ? 'bg-brand-600 text-white'
                : 'bg-slate-50 text-body hover:bg-slate-100'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="relative w-full sm:max-w-xs">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search notifications..."
          className="w-full rounded-lg border border-border py-2.5 pl-10 pr-3 text-sm outline-none focus:border-brand-500"
        />
      </div>
    </div>
  )
}

export default NotificationFilters
