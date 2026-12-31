
import { BookOpen } from 'lucide-react'

function EmptyState({
  title = 'Nothing here yet',
  description = 'There is no data to display.',
  icon: Icon = BookOpen,
  action,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-white px-6 py-12 text-center ${className}`}
    >
      <div className="mb-4 rounded-full bg-brand-50 p-4">
        <Icon
          size={28}
          className="text-brand-600"
          aria-hidden="true"
        />
      </div>

      <h3 className="text-lg font-semibold text-heading">
        {title}
      </h3>

      <p className="mt-2 max-w-md text-sm text-body">
        {description}
      </p>

      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export default EmptyState
