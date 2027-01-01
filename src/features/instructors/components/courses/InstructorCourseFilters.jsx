
import { Search } from 'lucide-react'

const filters = ['All', 'Published', 'Draft', 'Pending']

function InstructorCourseFilters({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="space-y-5">
      <div className="relative max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search your courses..."
          className="w-full rounded-xl border border-border bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange(filter)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              activeFilter === filter
                ? 'bg-brand-600 text-white'
                : 'border border-border bg-white text-muted hover:bg-slate-50'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  )
}

export default InstructorCourseFilters
