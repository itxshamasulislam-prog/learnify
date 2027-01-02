
const statusOptions = ['All', 'Pending', 'Published', 'Draft', 'Rejected', 'Suspended']

function AdminCourseFilters({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  selectedCategory,
  onCategoryChange,
  categories,
}) {
  return (
    <div className="grid gap-3 rounded-2xl border border-border bg-white p-4 md:grid-cols-2 xl:grid-cols-3">
      <div>
        <label htmlFor="course-search" className="mb-2 block text-sm font-medium text-heading">
          Search courses
        </label>
        <input
          id="course-search"
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by course or instructor..."
          className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div>
        <label htmlFor="course-status" className="mb-2 block text-sm font-medium text-heading">
          Course status
        </label>
        <select
          id="course-status"
          value={selectedStatus}
          onChange={(event) => onStatusChange(event.target.value)}
          className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status === 'All' ? 'All statuses' : status}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="course-category" className="mb-2 block text-sm font-medium text-heading">
          Category
        </label>
        <select
          id="course-category"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-brand-500"
        >
          <option value="All">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default AdminCourseFilters
