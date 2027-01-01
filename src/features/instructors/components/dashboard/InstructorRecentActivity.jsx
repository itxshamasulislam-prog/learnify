
import {
  BookOpen,
  CheckCircle2,
  MessageSquare,
  UserPlus,
} from 'lucide-react'

const activityIcons = {
  enrollment: {
    icon: UserPlus,
    color: 'bg-indigo-50 text-indigo-600',
  },
  review: {
    icon: MessageSquare,
    color: 'bg-amber-50 text-amber-600',
  },
  completion: {
    icon: CheckCircle2,
    color: 'bg-emerald-50 text-emerald-600',
  },
}

function InstructorRecentActivity({ activities }) {
  return (
    <section className="rounded-xl border border-border bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-heading">
          Recent Activity
        </h2>

        <p className="mt-1 text-sm text-muted">
          Stay updated with your latest course activities.
        </p>
      </div>

      {activities.length === 0 ? (
        <div className="py-8 text-center">
          <BookOpen className="mx-auto text-slate-300" size={30} />
          <p className="mt-3 text-sm text-muted">
            No recent activity available.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {activities.map((activity) => {
            const activityStyle =
              activityIcons[activity.type] || activityIcons.enrollment

            const Icon = activityStyle.icon

            return (
              <div key={activity.id} className="flex gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${activityStyle.color}`}
                >
                  <Icon size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-heading">
                    {activity.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted">
                    {activity.description}
                  </p>

                  <p className="mt-2 text-xs font-medium text-brand-600">
                    {activity.time}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default InstructorRecentActivity
