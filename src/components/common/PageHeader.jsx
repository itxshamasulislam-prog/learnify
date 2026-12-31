
function PageHeader({
  title,
  description,
  actions,
  breadcrumbs,
  className = '',
}) {
  return (
    <div
      className={`mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div>
        {breadcrumbs && (
          <div className="mb-2 text-sm text-muted">
            {breadcrumbs}
          </div>
        )}

        <h1 className="text-2xl font-bold tracking-tight text-heading">
          {title}
        </h1>

        {description && (
          <p className="mt-1 text-sm text-body">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  )
}

export default PageHeader
