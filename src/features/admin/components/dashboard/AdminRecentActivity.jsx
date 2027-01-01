
import {
  BookOpen,
  GraduationCap,
  CreditCard,
  UserPlus,
} from 'lucide-react'

const activityIcons = {
  course: BookOpen,
  instructor: GraduationCap,
  student: UserPlus,
  payment: CreditCard,
}

function AdminRecentActivity({ activities }) {
  return (
    <section className="rounded-2xl border border-border bg-white p-5">
      <div className="mb-5">
        <h2 className="text-base font-bold text-heading">
          Recent Activities
        </h2>
        <p className="mt-1 text-xs text-muted">
          Latest activity across your platform
        </p>
      </div>

      <div className="space-y-5">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type] || BookOpen

          return (
            <div key={activity.id} className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-heading">
                  {activity.title}
                </p>

                <p className="mt-0.5 text-xs text-body">
                  {activity.description}
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span>{activity.user}</span>
                  <span>•</span>
                  <span>{activity.time}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default AdminRecentActivity
