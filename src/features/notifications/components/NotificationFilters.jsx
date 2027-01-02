function NotificationFilters({
  activeFilter,
  onFilterChange,
  counts,
}) {
  const filters = [
    {
      label: 'All Notifications',
      value: 'all',
      count: counts.all,
    },
    {
      label: 'Unread',
      value: 'unread',
      count: counts.unread,
    },
    {
      label: 'Read',
      value: 'read',
      count: counts.read,
    },
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          onClick={() => onFilterChange(filter.value)}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
            activeFilter === filter.value
              ? 'bg-brand-600 text-white'
              : 'bg-white text-body hover:bg-slate-100'
          }`}
        >
          {filter.label}

          <span
            className={`rounded-full px-2 py-0.5 text-xs ${
              activeFilter === filter.value
                ? 'bg-white/20 text-white'
                : 'bg-slate-100 text-muted'
            }`}
          >
            {filter.count}
          </span>
        </button>
      ))}
    </div>
  )
}

export default NotificationFilters