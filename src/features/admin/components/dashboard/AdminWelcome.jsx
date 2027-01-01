
import { CalendarDays } from 'lucide-react'

function AdminWelcome() {
  const today = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-heading sm:text-3xl">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-body">
          Monitor your platform and manage Learnify activities.
        </p>
      </div>

      <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-body">
        <CalendarDays size={17} className="text-brand-600" />
        {today}
      </div>
    </div>
  )
}

export default AdminWelcome
