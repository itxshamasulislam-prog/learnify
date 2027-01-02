import {
  BookOpen,
  GraduationCap,
  Star,
  TrendingUp,
} from 'lucide-react'

const iconMap = {
  students: GraduationCap,
  enrollments: BookOpen,
  completion: TrendingUp,
  rating: Star,
}

function AnalyticsOverview({ data }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {data.map((item) => {
        const Icon = iconMap[item.icon] || TrendingUp

        return (
          <div
            key={item.id}
            className="rounded-2xl border border-border bg-white p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted">
                  {item.label}
                </p>

                <h3 className="mt-3 text-2xl font-bold text-heading">
                  {item.value}
                </h3>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon size={21} />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-green-600">
                {item.change}
              </span>

              <span className="text-xs text-muted">
                {item.description}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AnalyticsOverview