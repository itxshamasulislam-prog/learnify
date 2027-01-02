import { Search, SlidersHorizontal } from 'lucide-react'

function EarningsFilters({
  searchQuery,
  onSearchChange,
  activeStatus,
  onStatusChange,
}) {
  const statuses = ['All', 'Completed', 'Pending', 'Failed']

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search transactions..."
          className="w-full rounded-xl border border-border bg-white py-3 pl-10 pr-4 text-sm text-heading outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="flex items-center gap-2">
        <SlidersHorizontal size={18} className="shrink-0 text-muted" />

        <select
          value={activeStatus}
          onChange={(event) => onStatusChange(event.target.value)}
          className="min-w-36 rounded-xl border border-border bg-white px-3 py-3 text-sm text-heading outline-none focus:border-brand-500"
          aria-label="Filter transactions by status"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status === 'All' ? 'All Statuses' : status}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default EarningsFilters