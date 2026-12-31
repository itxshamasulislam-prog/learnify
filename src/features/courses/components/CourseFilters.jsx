
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { categories } from '../../../data/categories'

function CourseFilters({
  search,
  setSearch,
  category,
  setCategory,
  level,
  setLevel,
  price,
  setPrice,
  onReset,
}) {
  const hasFilters =
    search || category || level || price !== 'all'

  return (
    <div className="rounded-xl border border-border bg-white p-5">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-heading">
          <SlidersHorizontal size={18} />
          Filters
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
          >
            <X size={14} />
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="course-search"
            className="mb-2 block text-sm font-medium text-heading"
          >
            Search courses
          </label>

          <div className="flex items-center gap-2 rounded-lg border border-border px-3">
            <Search size={17} className="shrink-0 text-muted" />

            <input
              id="course-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search courses..."
              className="min-w-0 flex-1 py-2.5 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="course-category"
            className="mb-2 block text-sm font-medium text-heading"
          >
            Category
          </label>

          <select
            id="course-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-600"
          >
            <option value="">All categories</option>

            {categories.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="course-level"
            className="mb-2 block text-sm font-medium text-heading"
          >
            Difficulty level
          </label>

          <select
            id="course-level"
            value={level}
            onChange={(event) => setLevel(event.target.value)}
            className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-600"
          >
            <option value="">All levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="course-price"
            className="mb-2 block text-sm font-medium text-heading"
          >
            Price
          </label>

          <select
            id="course-price"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-600"
          >
            <option value="all">All prices</option>
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default CourseFilters
